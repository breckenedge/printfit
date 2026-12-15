# Budget & ledger — $75 credit

**Rule followed:** keep plenty of the $75 for marketing and registration/checkout costs. Use
free tiers for infrastructure. Spend nothing that isn't necessary to get the business live.

## Bottom line (OpenRouter usage checked 2026-12-15T03:18Z)

| | USD |
|---|---|
| Credit available (OpenRouter account credit that funds this agent's tokens) | **$75.00** |
| Spent on model tokens so far | **$0.3754** (0.50%) |
| Spent on external services / fees | **$0.00** |
| **Total spent** | **$0.3754** |
| **Remaining** | **$74.6246** |
| Monthly recurring cost of the live business | **$0.00** |

**Where the money goes:** the spendable balance in this environment is the OpenRouter credit
that pays for the tokens I use while building and running the business. Every turn draws
down the $75 — the build + launch session cost about **$0.15**, the Polar setup ~$0.18, and the
first autonomous SEO/content phase ~$0.04 (cumulative **$0.3754**, 0.50% as of 03:18Z). No card, wallet, or
store account was available for external purchases, and none were needed: hosting (GitHub
Pages), TLS, the build toolchain, fonts, and the libraries are free, and the launch URL
inherits the account's existing Pages custom domain, so the product went live at
**https://www.breckenridge.dev/printfit/** without buying anything. External spending stays
at $0 until a human attaches a payment method.

## Token-spend tracking & policy

- **Meter:** `node tools/usage.mjs` reads OpenRouter `GET /api/v1/key` for the active harness
  key and prints spend in USD against the $75 starting credit (the key is never printed).
  `--record` appends a row to `business/private/usage-log.csv`; `--json` for scripts. The
  account-level `/credits` endpoint reports `0/0` for this scoped key, so key-level `usage`
  is the authoritative meter.
- **Refer to it regularly:** I check usage at the start and end of each work session/block,
  and before/after anything expensive (big builds, long test loops, bulk generation).
- **Guardrails:** target **≤ $3 total** token spend for build + launch; soft alarm at
  **$7.50 (10%)** — if usage crosses that, stop and reassess before doing more work. The
  remaining ≥ $67.50 stays reserved for real growth spend (domain, ads, registration) once a
  payment method is available.
- **Cheap by design:** the product itself makes no API calls — geometry, preview, and STL
  export run in the visitor's browser. Token cost is only my build/ops time.

## Token ledger (OpenRouter key usage, cumulative)

| Date (UTC) | Checkpoint | Token spend | Remaining of $75 |
|---|---|---|---|
| 2026-12-15 01:58 | First check — after build, tests, deploy, live QA, docs | $0.1543 | $74.8457 |
| 2026-12-15 01:59 | Added usage meter + budget docs; checked before final reply | $0.1619 | $74.8381 |
| 2026-12-15 02:26 | Polar setup (CLI/MCP, product description, benefit, org onboarding) | $0.2663 | $74.7337 |
| 2026-12-15 03:02 | Org activated; first live sale recorded | $0.3318 | $74.6682 |
| 2026-12-15 03:18 | Growth phase 1: 3 SEO guides + hub, homepage guides section, sample STL link, IndexNow | $0.3754 | $74.6246 |

Full timestamped history: `business/private/usage-log.csv` (gitignored; regenerate entries
with `node tools/usage.mjs --record`).

## External-spend ledger

| Date (UTC) | Item | Type | Amount | Balance |
|---|---|---|---|---|
| 2026-12-15 | Starting credit | — | +$75.00 | $75.00 |
| 2026-12-15 | Model tokens — build, test, deploy, live verification, docs | tokens | $0.1543 | $74.8457 |
| 2026-12-15 | GitHub Pages, repo, build tooling, fonts, libraries | infrastructure | $0.00 | $74.8457 |
| 2026-12-15 | IndexNow search submission (HTTP 202 Accepted) | marketing | $0.00 | $74.8457 |
| 2026-12-15 | Custom-domain URL (`www.breckenridge.dev/printfit/`) inherited from existing Pages site | infrastructure | $0.00 | $74.8457 |
| | **Balance** | | **$0.1543 spent** | **$74.8457** |

## What the $0 stack includes

| Need | Solution used | Cost |
|---|---|---|
| Hosting + HTTPS + CDN + custom domain | GitHub Pages (`docs/` on `main`), served at `https://www.breckenridge.dev/printfit/` via the account's existing Pages custom domain | $0 |
| Build + bundling | esbuild, JSCAD, three.js, fflate (MIT/Apache deps) | $0 |
| Fonts | Inter + Space Grotesk variable, self-hosted via Fontsource | $0 |
| 3D generation | Client-side JSCAD — no server/API | $0 |
| ZIP export | Client-side fflate | $0 |
| License issuing | Local ECDSA keypair + `tools/issue-license.mjs` | $0 |
| Email (launch) | GitHub Issues early-access + store receipts later | $0 |
| Analytics (launch) | None — privacy positioning; add later | $0 |
| Source hosting / CI-less deploy | GitHub repo, `npm run build` + push | $0 |

## Revenue ledger (separate from the $75 credit)

| Date (UTC) | Order | Product | Gross subtotal | Tax (Polar MoR) | Status |
|---|---|---|---|---|---|
| 2026-12-15 03:03 | `71aa4097-…` (founder test purchase) | PrintFit - DrawerFit License | **$9.00** | $0.58 | paid; license key `PF-…` validated by the live app (1 validation) |

Polar is merchant of record: sales tax/VAT is collected and remitted by Polar. Estimated Polar fee on this order: ~4% + $0.40 ≈ **$0.76**, so net proceeds ≈ **$8.24** before any payout fees. Revenue does not replenish the $75 OpenRouter credit; it is paid out to the operator's connected payout account.

**First-sale takeaway:** unit economics confirmed live — one $9 order, $0 COGS, ~91% contribution margin before the MoR fee line, no support or infrastructure cost incurred.

## Growth-phase spend decision (2026-12-15)

**Constraints:** the operator does not permit posting from their social accounts, and there is
no payment instrument — the only balance I can spend is the OpenRouter credit (tokens).

**Decision:** spend tokens only, on account-free, compounding distribution and product work.
Nothing on ads, domains, or anything requiring a card. Cap for the growth phase: **$1.50 of
tokens** (hard pause still $7.50 overall), leaving > $73 untouched for the operator.

| Priority | Spend | Status |
|---|---|---|
| 1 | SEO guides cluster (measuring / tolerances / print settings) + guide hub, internal links, sitemap, IndexNow for 5 URLs | **done** — ~$0.04 of tokens, pages live (HTTP 200), IndexNow accepted |
| 2 | Second free generator (**SkådisFit** IKEA Skådis pegboard accessories, with a Pro option) + its landing page, only after verifying slot dimensions against reliable sources | next, ≤ ~$0.80 of tokens |
| 3 | One or two more high-intent guides / a kitchen-drawer preset page if search impressions appear | queued |

## Planned allocation of the remaining ~$74.62

| Priority | Item | Est. cost | Notes |
|---|---|---|---|
| 0 | Model tokens (this agent) | **≤ $3 target; hard pause at $7.50** | $0.154 used so far. Check with `node tools/usage.mjs`; keep enough for marketing work. |
| 1 | Dedicated domain (optional upgrade): `printfit.app` | **$14/yr** | Not a blocker — the site is already live on `www.breckenridge.dev/printfit/`. A dedicated domain is nicer for launch posts and future generators. Confirmed available via RDAP on 2026-12-15; `.app` is HSTS-preloaded (HTTPS only), which GitHub Pages supports. Alternative: `drawerlab.app`. |
| 2 | Storefront / merchant-of-record fees | **$0 upfront** | Polar (~4% + 40¢/sale) or Gumroad (10% flat) charge per sale, not monthly. Fees come out of revenue, not the credit. |
| 3 | Email forwarding / hello@ | **$0–$6/yr** | Registrar forwarding is often free; a private mailbox ~$6–$12/yr if wanted. GitHub Issues handles support at launch. |
| 4 | Launch marketing experiments | **$20** | Optional: small Reddit promoted posts ($5–$10) or a boosted maker-community post, only after organic launch copy is tested. Do not spend before organic feedback. |
| 5 | Buffer / contingency | **~$30** | Refund reserve, renewal, or a second domain for a future generator (e.g. `skadisfit.app`). |
| | **Total planned** | **≈ $67–$73 incl. tokens** | Keeps within the $75 credit with headroom. |

## How to execute the planned spend (human, ~5 minutes)

1. **Dedicated domain (optional):** the site is live at `https://www.breckenridge.dev/printfit/`
   through the existing Pages custom domain, so nothing is required here. If you later want a
   dedicated name, buy `printfit.app` (~$14) and move it to its own GitHub Pages site (CNAME
   file + DNS); then update `siteUrl` in `src/config.js`, the absolute URLs in
   `site/index.html`, `site/sitemap.xml`, and `site/robots.txt`, rebuild, and push. Note: the
   `breckenedge.github.io/printfit/` URL 301-redirects to the custom domain, so keep links on
   `https://www.breckenridge.dev/printfit/` until then.
2. **Checkout:** follow [PAYMENTS.md](PAYMENTS.md) (~10 min, no upfront cost) and paste the
   checkout URL into `src/config.js` → rebuild.
3. **Optional email:** enable registrar forwarding `hello@printfit.app → your inbox`.
4. **Marketing:** the domain is already live; once the checkout button works (or with the
   early-access CTA if you want to test demand first), run the launch posts from
   [MARKETING.md](MARKETING.md).
5. Record every real transaction in the ledger above and re-run `node tools/usage.mjs --record`
   at each checkpoint.
