import { createClient } from "@supabase/supabase-js";

// ── Public client (uses anon key, respects RLS) ────────────────────
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// ── Freemium config ────────────────────────────────────────────────
export const FREE_TIER_LIMIT = 5; // PRs per month on free plan

// ── Get user by GitHub username ────────────────────────────────────
export async function getUserByGitHub(githubUsername) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("github_username", githubUsername)
    .single();
  if (error) return null;
  return data;
}

// ── Get user by Supabase UUID ──────────────────────────────────────
export async function getUserById(userId) {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();
  if (error) return null;
  return data;
}

// ── Check if user has hit their free limit ─────────────────────────
export function isAtFreeLimit(user) {
  return user.plan === "free" && user.pr_reviews_this_month >= FREE_TIER_LIMIT;
}

// ── Increment review count and save the review record ─────────────
export async function recordReview({
  userId,
  repoFullName,
  prNumber,
  prTitle,
  prAuthor,
  diffSizeLines,
  reviewMarkdown,
  severity,
  issuesFound,
  tokensUsed,
  costUsd,
  postedToGitHub,
}) {
  // Increment usage counter
  await supabaseAdmin.rpc("increment_review_count", { uid: userId });

  // Store full review record
  const { data, error } = await supabaseAdmin.from("reviews").insert({
    user_id: userId,
    repo_full_name: repoFullName,
    pr_number: prNumber,
    pr_title: prTitle,
    pr_author: prAuthor,
    diff_size_lines: diffSizeLines,
    review_markdown: reviewMarkdown,
    severity,
    issues_found: issuesFound,
    tokens_used: tokensUsed,
    cost_usd: costUsd,
    posted_to_github: postedToGitHub,
  }).select().single();

  return { data, error };
}

// ── Get recent reviews for a user (dashboard) ─────────────────────
export async function getRecentReviews(userId, limit = 20) {
  const { data } = await supabaseAdmin
    .from("reviews")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  return data || [];
}

// ── Upsert a GitHub App installation ──────────────────────────────
export async function upsertInstallation({ installationId, userId, accountLogin, accountType }) {
  await supabaseAdmin.from("installations").upsert({
    id: installationId,
    user_id: userId,
    account_login: accountLogin,
    account_type: accountType,
  });
}
