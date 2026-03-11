# 🔪 Autopsy — AI PR Reviewer

> Find what's killing your codebase. Automatically reviews every pull request with GPT-4o.

---

## Stack
- **Next.js 14** (App Router)
- **Supabase** — auth (GitHub OAuth) + database
- **OpenAI GPT-4o** — the review engine
- **Stripe** — freemium billing ($19/mo Pro)
- **GitHub App** — webhook triggers on PR open/sync

---

## Setup in 60 Minutes

### 1. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/autopsy
cd autopsy
npm install
cp .env.example .env.local
```

### 2. Supabase
1. Create project at https://supabase.com/dashboard
2. Go to SQL Editor → paste contents of `supabase/schema.sql` → Run
3. Go to Authentication → Providers → GitHub → Enable
4. Copy your project URL and anon/service keys into `.env.local`

### 3. GitHub OAuth App
1. Go to https://github.com/settings/developers → New OAuth App
2. Homepage URL: `http://localhost:3000`
3. Callback URL: `http://localhost:3000/api/auth/callback`
4. Copy Client ID and Secret into `.env.local`

### 4. GitHub App (for webhooks)
1. Go to https://github.com/settings/apps/new
2. Name: `Autopsy`
3. Webhook URL: `https://YOUR_DOMAIN/api/webhook` (use ngrok for local dev)
4. Webhook secret: generate with `openssl rand -hex 32`
5. Permissions needed:
   - **Pull requests**: Read & Write (to post review comments)
   - **Contents**: Read (to fetch diffs)
6. Subscribe to events: `Pull request`
7. Generate a private key → download and paste into `.env.local`

### 5. OpenAI
1. Get API key at https://platform.openai.com/api-keys
2. Add to `.env.local`

### 6. Stripe
1. Create account at https://dashboard.stripe.com
2. Create a product: "Autopsy Pro" → $19/month recurring
3. Copy the Price ID into `.env.local`
4. For webhooks: Dashboard → Webhooks → Add endpoint
   - URL: `https://YOUR_DOMAIN/api/stripe?action=webhook`
   - Events: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

### 7. Run locally
```bash
# In one terminal — expose local server for GitHub webhooks
npx ngrok http 3000

# In another terminal
npm run dev
```

Update your GitHub App webhook URL to the ngrok HTTPS URL.

---

## Deployment (Vercel — free)
```bash
npm install -g vercel
vercel
# Follow prompts, add all env vars
```

Update GitHub App webhook URL and Stripe webhook URL to your Vercel domain.

---

## Freemium Model
| Plan | Price | Limit |
|------|-------|-------|
| Free | $0 | 5 PR reviews/month |
| Pro  | $19/mo | Unlimited + Slack notifications |

The upgrade wall triggers automatically when a user hits 5 reviews. Autopsy posts a comment on their next PR with an upgrade link.

---

## Cost Structure (per review)
- GPT-4o input: ~8K tokens × $2.50/1M = **$0.02**
- GPT-4o output: ~600 tokens × $10/1M = **$0.006**
- **Total: ~$0.026/review**

At $19/mo Pro, you break even at **1 paying user per ~730 reviews**. Margins are absurd.

---

## File Structure
```
autopsy/
├── app/
│   ├── api/
│   │   ├── webhook/route.js    ← GitHub App webhook handler
│   │   ├── stripe/route.js     ← Checkout + billing portal + Stripe webhooks
│   │   └── auth/route.js       ← GitHub OAuth callback
│   ├── dashboard/page.js       ← User dashboard
│   ├── page.js                 ← Landing page
│   └── layout.js
├── lib/
│   ├── github.js               ← GitHub API helpers + diff utils
│   ├── openai.js               ← GPT-4o review prompt engine
│   ├── supabase.js             ← DB helpers + freemium logic
│   └── stripe.js               ← Checkout + webhook handlers
└── supabase/
    └── schema.sql              ← Full DB schema
```

---

## Launch Checklist
- [ ] Schema deployed to Supabase
- [ ] GitHub App created and installed on test repo
- [ ] Stripe product created ($19/mo)
- [ ] All env vars set
- [ ] Local webhook tunnel working (ngrok)
- [ ] Open a test PR → verify review posts as comment
- [ ] Deploy to Vercel
- [ ] Update webhook URLs to production
- [ ] Post on r/programming, Hacker News, dev Twitter
- [ ] List on GitHub Marketplace

---

*Built with Autopsy · https://autopsy.dev*
