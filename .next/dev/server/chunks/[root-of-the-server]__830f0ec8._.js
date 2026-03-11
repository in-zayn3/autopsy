module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/lib/supabase.js [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://sfvyrcamautfebsrltmv.supabase.co"), ("TURBOPACK compile-time value", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmdnlyY2FtYXV0ZmVic3JsdG12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMzA5MjksImV4cCI6MjA4ODcwNjkyOX0.RI1l0ZaHU0p0L8FDlVd1WQMY3al-1worGK7Qmj0-md8"));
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
}),
"[project]/lib/stripe.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createBillingPortalSession",
    ()=>createBillingPortalSession,
    "createCheckoutSession",
    ()=>createCheckoutSession,
    "handleStripeWebhook",
    ()=>handleStripeWebhook,
    "stripe",
    ()=>stripe
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/stripe/esm/stripe.esm.node.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabase.js [app-route] (ecmascript)");
;
;
const stripe = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$stripe$2f$esm$2f$stripe$2e$esm$2e$node$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](process.env.STRIPE_SECRET_KEY);
async function createCheckoutSession({ userId, githubUsername, email }) {
    // Get or create a Stripe customer
    let customerId;
    const { data: user } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("users").select("stripe_customer_id").eq("id", userId).single();
    if (user?.stripe_customer_id) {
        customerId = user.stripe_customer_id;
    } else {
        const customer = await stripe.customers.create({
            email,
            metadata: {
                userId,
                githubUsername
            }
        });
        customerId = customer.id;
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("users").update({
            stripe_customer_id: customerId
        }).eq("id", userId);
    }
    const session = await stripe.checkout.sessions.create({
        customer: customerId,
        mode: "subscription",
        line_items: [
            {
                price: process.env.STRIPE_PRO_PRICE_ID,
                quantity: 1
            }
        ],
        success_url: `${process.env.NEXTAUTH_URL}/dashboard?upgraded=true`,
        cancel_url: `${process.env.NEXTAUTH_URL}/upgrade?cancelled=true`,
        metadata: {
            userId
        },
        subscription_data: {
            metadata: {
                userId
            },
            trial_period_days: 7
        }
    });
    return session;
}
async function createBillingPortalSession({ stripeCustomerId }) {
    const session = await stripe.billingPortal.sessions.create({
        customer: stripeCustomerId,
        return_url: `${process.env.NEXTAUTH_URL}/dashboard`
    });
    return session;
}
async function handleStripeWebhook(event) {
    switch(event.type){
        case "customer.subscription.created":
        case "customer.subscription.updated":
            {
                const sub = event.data.object;
                const userId = sub.metadata?.userId;
                if (!userId) break;
                const isActive = [
                    "active",
                    "trialing"
                ].includes(sub.status);
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("users").update({
                    plan: isActive ? "pro" : "free",
                    stripe_subscription_id: sub.id
                }).eq("id", userId);
                break;
            }
        case "customer.subscription.deleted":
            {
                const sub = event.data.object;
                const userId = sub.metadata?.userId;
                if (!userId) break;
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabase$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("users").update({
                    plan: "free",
                    stripe_subscription_id: null
                }).eq("id", userId);
                break;
            }
    }
}
}),
"[project]/lib/supabaseAdmin.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabaseAdmin",
    ()=>supabaseAdmin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
;
const supabaseAdmin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(("TURBOPACK compile-time value", "https://sfvyrcamautfebsrltmv.supabase.co"), process.env.SUPABASE_SERVICE_ROLE_KEY);
}),
"[project]/app/api/stripe/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stripe$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/stripe.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/supabaseAdmin.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
;
;
;
;
;
async function POST(req) {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");
    // ── Stripe webhook (called by Stripe, not the user) ─────────────
    if (action === "webhook") {
        const rawBody = await req.text();
        const sig = req.headers.get("stripe-signature");
        let event;
        try {
            event = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stripe$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["stripe"].webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
        } catch (err) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid signature"
            }, {
                status: 400
            });
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stripe$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleStripeWebhook"])(event);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            received: true
        });
    }
    // ── Auth-gated actions ───────────────────────────────────────────
    const token = req.headers.get("authorization")?.replace("Bearer ", "");
    if (!token) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Unauthorized"
    }, {
        status: 401
    });
    const { data: { user }, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].auth.getUser(token);
    if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Unauthorized"
    }, {
        status: 401
    });
    if (!user) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Unauthorized"
    }, {
        status: 401
    });
    const { data: dbUser } = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$supabaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from("users").select("*").eq("id", user.id).single();
    if (action === "checkout") {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stripe$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createCheckoutSession"])({
            userId: user.id,
            githubUsername: dbUser.github_username,
            email: dbUser.email
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            url: session.url
        });
    }
    if (action === "portal") {
        if (!dbUser.stripe_customer_id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "No subscription found"
            }, {
                status: 400
            });
        }
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$stripe$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createBillingPortalSession"])({
            stripeCustomerId: dbUser.stripe_customer_id
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            url: session.url
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Unknown action"
    }, {
        status: 400
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__830f0ec8._.js.map