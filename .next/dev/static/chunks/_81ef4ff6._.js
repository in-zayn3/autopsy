(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/supabase.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FREE_TIER_LIMIT",
    ()=>FREE_TIER_LIMIT,
    "getRecentReviews",
    ()=>getRecentReviews,
    "getUserByGitHub",
    ()=>getUserByGitHub,
    "getUserById",
    ()=>getUserById,
    "isAtFreeLimit",
    ()=>isAtFreeLimit,
    "recordReview",
    ()=>recordReview,
    "supabase",
    ()=>supabase,
    "upsertInstallation",
    ()=>upsertInstallation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-client] (ecmascript) <locals>");
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://sfvyrcamautfebsrltmv.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmdnlyY2FtYXV0ZmVic3JsdG12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMzA5MjksImV4cCI6MjA4ODcwNjkyOX0.RI1l0ZaHU0p0L8FDlVd1WQMY3al-1worGK7Qmj0-md8"));
const FREE_TIER_LIMIT = 5; // PRs per month on free plan
async function getUserByGitHub(githubUsername) {
    const { data, error } = await supabaseAdmin.from("users").select("*").eq("github_username", githubUsername).single();
    if (error) return null;
    return data;
}
async function getUserById(userId) {
    const { data, error } = await supabaseAdmin.from("users").select("*").eq("id", userId).single();
    if (error) return null;
    return data;
}
function isAtFreeLimit(user) {
    return user.plan === "free" && user.pr_reviews_this_month >= FREE_TIER_LIMIT;
}
async function recordReview({ userId, repoFullName, prNumber, prTitle, prAuthor, diffSizeLines, reviewMarkdown, severity, issuesFound, tokensUsed, costUsd, postedToGitHub }) {
    // Increment usage counter
    await supabaseAdmin.rpc("increment_review_count", {
        uid: userId
    });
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
        posted_to_github: postedToGitHub
    }).select().single();
    return {
        data,
        error
    };
}
async function getRecentReviews(userId, limit = 20) {
    const { data } = await supabaseAdmin.from("reviews").select("*").eq("user_id", userId).order("created_at", {
        ascending: false
    }).limit(limit);
    return data || [];
}
async function upsertInstallation({ installationId, userId, accountLogin, accountType }) {
    await supabaseAdmin.from("installations").upsert({
        id: installationId,
        user_id: userId,
        account_login: accountLogin,
        account_type: accountType
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/api/auth/callback/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AuthCallback
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AuthCallback() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthCallback.useEffect": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.onAuthStateChange({
                "AuthCallback.useEffect": (event, session)=>{
                    if (event === "SIGNED_IN" && session) {
                        router.push("/dashboard");
                    }
                }
            }["AuthCallback.useEffect"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabase"].auth.getSession().then({
                "AuthCallback.useEffect": ({ data: { session } })=>{
                    if (session) {
                        router.push("/dashboard");
                    } else {
                        router.push("/?error=auth_failed");
                    }
                }
            }["AuthCallback.useEffect"]);
        }
    }["AuthCallback.useEffect"], [
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        children: "Logging you in..."
    }, void 0, false, {
        fileName: "[project]/app/api/auth/callback/page.js",
        lineNumber: 27,
        columnNumber: 10
    }, this);
}
_s(AuthCallback, "vQduR7x+OPXj6PSmJyFnf+hU7bg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = AuthCallback;
var _c;
__turbopack_context__.k.register(_c, "AuthCallback");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_81ef4ff6._.js.map