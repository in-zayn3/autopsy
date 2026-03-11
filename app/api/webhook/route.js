import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { getInstallationOctokit, getPRDiff, getPRMetadata, postReviewComment, truncateDiff, countDiffLines } from "@/lib/github";
import { reviewPR } from "@/lib/openai";
import { getUserByGitHub, isAtFreeLimit, recordReview, upsertInstallation } from "@/lib/supabase";

// ── Verify the webhook signature from GitHub ──────────────────────
function verifySignature(body, signature) {
  if (!signature) return false;
  const hmac = createHmac("sha256", process.env.GITHUB_WEBHOOK_SECRET);
  hmac.update(body);
  const digest = `sha256=${hmac.digest("hex")}`;
  try {
    return timingSafeEqual(Buffer.from(digest), Buffer.from(signature));
  } catch {
    return false;
  }
}

export async function POST(req) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-hub-signature-256");
  const event = req.headers.get("x-github-event");

  // 1. Verify this is genuinely from GitHub
  if (!verifySignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);

  // 2. Handle installation events (user installs/uninstalls the GitHub App)
  if (event === "installation") {
    if (payload.action === "created") {
      const githubUsername = payload.installation.account.login;
      const user = await getUserByGitHub(githubUsername);
      await upsertInstallation({
        installationId: payload.installation.id,
        userId: user?.id,
        accountLogin: payload.installation.account.login,
        accountType: payload.installation.account.type,
      });
    }
    return NextResponse.json({ ok: true });
  }

  // 3. Only process pull_request events (opened or synchronized = new commits pushed)
  if (event !== "pull_request") return NextResponse.json({ ok: true });
  if (!["opened", "synchronize"].includes(payload.action)) return NextResponse.json({ ok: true });

  const { installation, repository, pull_request: pr } = payload;
  const [owner, repo] = repository.full_name.split("/");
  const installationId = installation.id;

  try {
    // 4. Find the repo owner in our DB
    const repoOwnerLogin = repository.owner.login;
    const user = await getUserByGitHub(repoOwnerLogin);

    if (!user) {
      // Repo owner hasn't signed up — skip silently
      return NextResponse.json({ ok: true, skipped: "user_not_found" });
    }

    // 5. Enforce freemium gate
    if (isAtFreeLimit(user)) {
      // Post a friendly upgrade nudge on the PR
      const octokit = await getInstallationOctokit(installationId);
      await postReviewComment(
        octokit, owner, repo, pr.number,
        `## 🔪 Autopsy — Upgrade Required\n\nYou've used all **5 free PR reviews** this month.\n\nUnlock unlimited reviews with [Autopsy Pro →](${process.env.NEXTAUTH_URL}/upgrade) for $19/mo.`
      );
      return NextResponse.json({ ok: true, skipped: "free_limit_reached" });
    }

    // 6. Fetch the diff and metadata
    const octokit = await getInstallationOctokit(installationId);
    const rawDiff = await getPRDiff(octokit, owner, repo, pr.number);
    const metadata = await getPRMetadata(octokit, owner, repo, pr.number);
    const { diff, truncated } = truncateDiff(rawDiff);
    const diffSizeLines = countDiffLines(rawDiff);

    // 7. Run the AI review
    const { review, tokensUsed, costUsd, severity, issuesFound } = await reviewPR({
      diff,
      prTitle: metadata.title,
      prBody: metadata.body,
      author: metadata.author,
      baseBranch: metadata.baseBranch,
      truncated,
    });

    // 8. Post the review as a PR comment
    await postReviewComment(octokit, owner, repo, pr.number, review);

    // 9. Record in DB
    await recordReview({
      userId: user.id,
      repoFullName: repository.full_name,
      prNumber: pr.number,
      prTitle: metadata.title,
      prAuthor: metadata.author,
      diffSizeLines,
      reviewMarkdown: review,
      severity,
      issuesFound,
      tokensUsed,
      costUsd,
      postedToGitHub: true,
    });

    return NextResponse.json({ ok: true, severity, issuesFound });

  } catch (err) {
    console.error("[autopsy/webhook] Error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
