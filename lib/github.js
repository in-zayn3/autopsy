import { App } from "octokit";

// ── GitHub App instance ────────────────────────────────────────────
let _app;
export function getGitHubApp() {
  if (!_app) {
    _app = new App({
      appId: process.env.GITHUB_APP_ID,
      privateKey: process.env.GITHUB_APP_PRIVATE_KEY.replace(/\\n/g, "\n"),
      webhooks: { secret: process.env.GITHUB_WEBHOOK_SECRET },
    });
  }
  return _app;
}

// ── Get an Octokit instance authenticated as the installation ──────
export async function getInstallationOctokit(installationId) {
  const app = getGitHubApp();
  return app.getInstallationOctokit(installationId);
}

// ── Fetch the full diff for a pull request ─────────────────────────
export async function getPRDiff(octokit, owner, repo, pullNumber) {
  const { data } = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: pullNumber,
    mediaType: { format: "diff" },
  });
  return data; // raw unified diff string
}

// ── Fetch PR metadata ──────────────────────────────────────────────
export async function getPRMetadata(octokit, owner, repo, pullNumber) {
  const { data } = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: pullNumber,
  });
  return {
    title: data.title,
    body: data.body,
    author: data.user.login,
    baseBranch: data.base.ref,
    headBranch: data.head.ref,
    changedFiles: data.changed_files,
    additions: data.additions,
    deletions: data.deletions,
  };
}

// ── Post a review comment back to the PR ──────────────────────────
export async function postReviewComment(octokit, owner, repo, pullNumber, body) {
  await octokit.rest.pulls.createReview({
    owner,
    repo,
    pull_number: pullNumber,
    body,
    event: "COMMENT", // doesn't block the merge
  });
}

// ── Truncate diff to stay within token limits ─────────────────────
// GPT-4o has 128k context. At ~4 chars/token, 80k chars ≈ 20k tokens.
// We leave room for system prompt + response.
export function truncateDiff(diff, maxChars = 80_000) {
  if (diff.length <= maxChars) return { diff, truncated: false };
  return {
    diff: diff.slice(0, maxChars) + "\n\n[... diff truncated for length ...]",
    truncated: true,
  };
}

// ── Count lines changed in a diff ─────────────────────────────────
export function countDiffLines(diff) {
  return diff.split("\n").filter((l) => l.startsWith("+") || l.startsWith("-")).length;
}
