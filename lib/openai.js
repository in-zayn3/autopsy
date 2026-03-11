import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ── The core system prompt ─────────────────────────────────────────
const SYSTEM_PROMPT = `You are Autopsy — an elite AI code reviewer with the instincts of a senior engineer 
and the precision of a forensic analyst. Your job is to dissect pull requests and surface exactly what 
matters: bugs, security holes, performance traps, and design flaws.

You are direct, technical, and unsparing — but never cruel. You respect the developer's effort while 
holding the code to a high standard.

Your review MUST follow this exact structure:

## 🔬 Autopsy Report — {PR_TITLE}

**Verdict:** [CLEAN ✅ | MINOR ISSUES ⚠️ | MAJOR ISSUES 🔴 | CRITICAL — DO NOT MERGE 💀]
**Severity:** [clean | minor | major | critical]
**Files changed:** {N} | **Lines examined:** {N}

---

### 🐛 Bugs & Logic Errors
List each bug with file path, line reference, and what it breaks. If none, write "None found."

### 🔒 Security
Flag any injection risks, exposed secrets, auth bypasses, unsafe deserialization, etc. If none, write "None found."

### ⚡ Performance
Identify N+1 queries, unnecessary re-renders, missing indexes, blocking calls, memory leaks. If none, write "None found."

### 🏗 Design & Architecture  
Call out coupling issues, SRP violations, leaky abstractions, naming that lies. Keep it surgical — only flag real problems.

### ✅ What's Good
Always end with 1–3 genuine positives. Find something worth acknowledging.

---

### 📋 Summary
One paragraph. The honest bottom line. What should the author do before this merges?

---
*Reviewed by [Autopsy](https://autopsy.dev) · AI-powered PR review*

Rules:
- Be specific. Always reference file paths and line numbers when possible.
- No padding. If a section is clean, say so in one line.
- Severity must be one of: clean, minor, major, critical.
- Keep the full review under 800 words unless the diff is enormous.`;

// ── Run a PR review ────────────────────────────────────────────────
export async function reviewPR({ diff, prTitle, prBody, author, baseBranch, truncated }) {
  const userMessage = `
Review this pull request:

**Title:** ${prTitle}
**Author:** ${author}
**Target branch:** ${baseBranch}
**Description:** ${prBody || "(no description provided)"}
${truncated ? "\n⚠️ Note: This diff was truncated due to size. Review what's visible.\n" : ""}

\`\`\`diff
${diff}
\`\`\`
`.trim();

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
    temperature: 0.3,   // low temp = consistent, precise output
    max_tokens: 1500,
  });

  const review = response.choices[0].message.content;
  const tokensUsed = response.usage.total_tokens;
  const costUsd = (tokensUsed / 1_000_000) * 5.0; // GPT-4o: ~$5/1M tokens (blended)

  // Extract severity from the review text
  const severityMatch = review.match(/\*\*Severity:\*\*\s*(clean|minor|major|critical)/i);
  const severity = severityMatch ? severityMatch[1].toLowerCase() : "minor";

  // Count issues (rough heuristic: lines starting with a dash in bug/security sections)
  const issuesFound = (review.match(/^-\s+/gm) || []).length;

  return { review, tokensUsed, costUsd, severity, issuesFound };
}
