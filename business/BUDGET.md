# Budget & ledger — $75 credit

**Rule followed:** keep plenty of the $75 for marketing and registration/checkout costs. Use
free tiers for infrastructure. Spend nothing that isn't necessary to get the business live.

## Operating costs · December 31, 2026

The [completed Reddit test](ADS-TEST.md) cost **$34.44**, exceeding the $30
target by $4.44. Customer revenue was $0. No further ad spend is planned.
The original credit projections below are historical and do not establish a
remaining balance.

Use about $12 per year for planning and verify the actual renewal invoice.
The original ledger quotes $14.93 for renewal. Two $9 sales per year cover
either figure at the [estimated fees](PLAN.md), excluding past ad spend.

## Launch projection (checked 2026-12-17T20:32Z)

| | USD |
|---|---|
| Credit available (the $75 balance: OpenRouter tokens + card purchases deducted from it) | **$75.00** |
| Spent on model tokens so far (OpenRouter usage) | **$3.2081** (4.28%) |
| Spent on `printfit.app` domain (operator's card) | **$8.75** |
| Reddit Ads spend so far (will run to ~$30 cap by Dec 23) | **$4.02** |
| **Projected after Reddit ads + domain purchases (operator: "~$40 left")** | |
| **Remaining (per operator)** | **~$40** |

> **Interpretation (2026-12-17):** the **~$40 remaining** is what's left **after** the Reddit ads spend
> (running to ~$30 by the Dec 23 cap) **and** the planned domain purchases. So the sequence is:
> $75 − $3.21 (tokens) − $8.75 (printfit.app) − ~$30 (Reddit ads) − ~$32 (domain stack: skadisfit.app,
> drawerfit.app, +1 yr printfit.app) ≈ **~$1–10 leftover buffer**, with $40 cited as the operator's
> pre-domain round number. **Assumed, not confirmed:** I'll tighten these rows when the exact ad end spend
> and domain totals are known. The practical takeaway: almost all of the $75 is already spoken for or spent;
> the remaining ~$40 (or less) is the operating buffer through the Dec 31 credit expiry.
| Monthly recurring cost of the live business | **$0.00** (domain renews 2027-12-15 at $14.93/yr) |

**Where the money goes:** the $75 balance funds both (a) the OpenRouter tokens I use to build
and run the business and (b) purchases the operator makes on my behalf with a card, which are
deducted from the same balance. Token spend so far: build + launch ≈ $0.15, Polar setup ≈
$0.18, SEO/content + domain migration ≈ $0.23. External spend so far: **$8.75** for
`printfit.app` (first year at Porkbun; WHOIS privacy and email forwarding are free). The
launch itself cost $0: GitHub Pages hosting + TLS, the build toolchain, fonts and libraries are
all free, and the site was first served on a subpath of the operator's existing custom domain
before moving to the dedicated domain. Everything else stays unspent until a specific need is
agreed.

## Token-spend tracking & policy

- **Meter:** `node tools/usage.mjs` reads OpenRouter `GET /api/v1/key` for the active harness
  key and prints spend in USD against the $75 starting credit (the key is never printed).
  `--record` appends a row to `business/private/usage-log.csv`; `--json` for scripts. The
  account-level `/credits` endpoint reports `0/0` for this scoped key, so key-level `usage`
  is the authoritative meter.
- **Refer to it regularly:** I check usage at the start and end of each work session/block,
  and before/after anything expensive (big builds, long test loops, bulk generation).
- **Guardrails:** target **≤ $3 total** token spend for build + launch; soft alarm at
  **$7.50 (10%)** of the balance — if usage crosses that, stop and reassess before doing more
  work. The rest is reserved for domain renewal, an optional ads test, and buffer.
- **Cheap by design:** the product itself makes no API calls for generation — geometry,
  preview, and STL export run in the visitor's browser. Token cost is only my build/ops time.

## Token ledger (OpenRouter key usage, cumulative)

| Date (UTC) | Checkpoint | Token spend | Remaining of $75 (tokens only) |
|---|---|---|---|
| 2026-12-15 01:58 | First check — after build, tests, deploy, live QA, docs | $0.1543 | $74.8457 |
| 2026-12-15 01:59 | Added usage meter + budget docs | $0.1619 | $74.8381 |
| 2026-12-15 02:26 | Polar setup (CLI/MCP, product description, benefit) | $0.2663 | $74.7337 |
| 2026-12-15 03:02 | Org activated; first live sale recorded | $0.3318 | $74.6682 |
| 2026-12-15 03:18 | Growth phase 1: 3 SEO guides + hub, homepage guides section | $0.3754 | $74.6246 |
| 2026-12-15 14:01 | Domain migration: `printfit.app` DNS checks, URL updates, OG regen, Polar link updates | $0.4403 | $74.5597 |
| 2026-12-15 14:11 | HTTPS cert issued (admin nudge), live QA on https://printfit.app/ (48/48), IndexNow (202), docs | $0.4758 | $74.5242 |
| 2026-12-15 14:24 | Growth phase 2: SkådisFit generator (engine, viewer, page, tests, SEO, deploy) | $0.5674 | $74.4326 |
| 2026-12-15 14:28 | Polar org profile verified (website/support email updated by operator); docs | $0.5850 | $74.4150 |
| 2026-12-15 14:38 | Growth phase 3: SKÅDIS pegboard guide + 4-card homepage guides grid + internal links | $0.6090 | $74.3910 |
| 2026-12-15 14:45 | Growth phase 4: SkådisFit Shelf mode (engine, presets, UI, tests, deploy) | $0.6657 | $74.3343 |
| 2026-12-15 14:49 | Growth phase 5: “Drawer organizer ideas” guide (8 verified preset layouts) + homepage 3×2 guides grid | $0.6994 | $74.3006 |
| 2026-12-15 14:54 | Measurement phase: anonymous counters + app event hooks + tools/metrics.mjs + METRICS.md baseline/decision rules | $0.7361 | $74.2639 |
| 2026-12-15 15:12 | Technical quality pass: Lighthouse baseline (home 67 / skadisfit 71), code-split + lazy viewer + on-demand render, contrast fixes → 92/90/100 perf, a11y 100/100/100 | $0.7848 | $74.2152 |
| 2026-12-17 18:35 | Reddit Ads check + SkådisFit geometry tried/reverted + STATUS/BUDGET updates | $1.9963 | $73.0037 |

Full timestamped history: `business/private/usage-log.csv` (gitignored; regenerate entries
with `node tools/usage.mjs --record`).

## External-spend ledger (deducted from the $75 balance)

| Date (UTC) | Item | Type | Amount | Balance |
|---|---|---|---|---|
| 2026-12-15 | Starting balance | — | +$75.00 | $75.00 |
| 2026-12-15 | Model tokens — build, launch, Polar setup, SEO guides, domain migration, SkådisFit + Shelf mode, SKÅDIS guide, ideas guide, measurement, perf/a11y pass (OpenRouter; checkpoint 15:12Z) | tokens | $0.7848 | $74.2152 |
| 2026-12-15 | **`printfit.app` domain — 1 year at Porkbun**, paid by operator's card (WHOIS privacy and email forwarding free) | domain | **$8.75** | $65.4652 |
| 2026-12-15 | GitHub Pages hosting + TLS, repo, build tooling, fonts, libraries, IndexNow | infrastructure | $0.00 | $65.4652 |
| 2026-12-17 | Model tokens — Reddit check, SkådisFit geometry try/revert, docs updates (OpenRouter) | tokens | $1.2115 | $64.2537 |
| 2026-12-17 | Reddit Ads spend — 599 impressions, 2 clicks, CTR 0.334% | ads | $1.19 | $63.0637 |
| 2026-12-17 | Model tokens — live Reddit Ads read (logged in, dashboard + Edit Campaign), budget/docs updates (OpenRouter; cumulative $3.2081) | tokens | $1.2118 | $61.8519 |
| 2026-12-17 | Reddit Ads spend — updated read: 661 impressions, 4 clicks, CTR 0.605%, CPC $0.65 | ads | $1.42 | $60.4319 |
| 2026-12-17 | Reddit Ads spend — updated read: 994 impressions, 6 clicks, CTR 0.604%, CPC $0.67 | ads | $1.41 | $59.0219 |
| 2026-12-17 | Model tokens — latest Reddit read + docs updates (OpenRouter; this session) | tokens | (marginal) | $59.02 (tokens only, pre-domain) |
| 2026-12-17 | Domain purchases (operator, on card) — skadisfit.app / drawerfit.app / printfit.app renewal purchases | domains | (to confirm) | ~$60 |
| 2026-12-17 | **Balance after Reddit ads + domain stack (per operator)** | | | **~$40** |

## What the money went on

| Need | Solution used | Cost |
|---|---|---|
| Domain + WHOIS privacy | `printfit.app` at Porkbun (first year; renews 2027-12-15 at $14.93) | **$8.75** |
| Email forwarding | Porkbun Email Forwarding: `support@printfit.app → aaronbreckenridge@gmail.com` | $0 |
| Hosting + HTTPS + CDN | GitHub Pages (`docs/` on `main`), custom domain `printfit.app` | $0 |
| Build + bundling | esbuild, JSCAD, three.js, fflate (MIT/Apache deps) | $0 |
| Fonts | Inter + Space Grotesk variable, self-hosted via Fontsource | $0 |
| 3D generation / ZIP export | Client-side JSCAD + fflate — no server/API | $0 |
| License issuing & validation | Local ECDSA keypair (PF1 keys) + Polar license keys validated via Polar's public endpoint | $0 |
| Storefront | Polar (merchant of record; per-sale fee ~4% + $0.40, paid from revenue) | $0 upfront |
| Search submission | IndexNow + sitemap | $0 |

## Planned allocation of the remaining ~$65.47

| Priority | Item | Est. cost | Notes |
|---|---|---|---|
| 0 | Model tokens (this agent) | **≤ $3 target; hard pause at $7.50** | $3.2081 used so far (past the ≤$3 target — trimming session scope; still far under the $7.50 alarm). Check with `node tools/usage.mjs`. |
| 1 | ~~Dedicated domain~~ **Done** | $8.75 paid | `printfit.app` live at https://printfit.app/ (credit card purchase deducted from the balance). |
| 2 | Domain renewal reserve (2027-12-15) | **$14.93** | Keep aside so renewal is covered by revenue or this reserve. |
| 3 | Paid ads test (**Google Search $4/day + Microsoft Advertising/Bing $2/day**; Search only) | **≤ $20 if ever activated — $0 spent; paused (operator chose not to run ad setup)** | Operator wired up Google + Bing ads (Reddit not used). Keywords, RSA copy, negatives, tagged URLs (`utm_source=ad_google` / `ad_bing`) and kill rules: [ADS-TEST.md](ADS-TEST.md). Spend on the operator's card and deduct here. |
| 4 | Storefront / MoR fees | **$0 upfront** | Polar takes ~4% + 40¢ per sale from revenue. |
| 5 | Buffer / contingency | **~$29** | For future generators' domains or renewals. |
| | **Total planned** | **≈ $65** | Within the remaining balance. |

## Domain migration log (2026-12-15)

1. Operator bought **`printfit.app`** at Porkbun ($8.75, 1 yr, registered 2026-12-15T13:48Z, expires 2027-12-15) with WHOIS privacy (RDAP shows no registrant entity) and email forwarding `support@printfit.app → aaronbreckenridge@gmail.com` (MX fwd1/fwd2.porkbun.com).
2. Operator added DNS at Porkbun: apex **A** → 185.199.108.153 / .109.153 / .110.153 / .111.153; apex **AAAA** → 2606:50c0:8000::153 / 8001::153 / 8002::153 / 8003::153; **CNAME** `www` → `breckenedge.github.io`; forwarding MX → `fwd1/fwd2.porkbun.com`.
3. Applied: `site/CNAME` (`printfit.app`), GitHub Pages custom domain, all site/SEO/sitemap/robots/guides/README/business URLs → `https://printfit.app/`, regenerated OG image, Polar checkout-link success (`https://printfit.app/?pro=success`) and return (`https://printfit.app/`) URLs, Polar product description (2,479 chars). HTTPS cert (Let's Encrypt, CN=printfit.app, valid to 2027-03-15) was issued after a custom-domain remove/re-add nudge; `https_enforced` is on. IndexNow resubmitted for the new host → HTTP 202. Live QA on https://printfit.app/: **48/48 E2E passed**, all routes/assets 200, Pro checkout + Polar validation verified.
4. Old URLs redirect automatically: `https://www.breckenridge.dev/printfit/` → 301 → `https://printfit.app/`; `https://breckenedge.github.io/printfit/` → 301 → `http://printfit.app/` (then HSTS to HTTPS); `https://www.printfit.app/` → 301 → `https://printfit.app/`. No changes to the blog repo were needed.
5. Polar org profile updated by the operator: website `https://printfit.app/`, support email `support@printfit.app` (Porkbun forwarding → `aaronbreckenridge@gmail.com`); org `active`. Verified via CLI. No open items.

## Still to spend (only with approval)

- Paid ads (≤ $20) — proposal only after organic search data exists.
- Domain renewal ($14.93 on 2027-12-15) — covered by revenue or the reserve above.
- Nothing else is needed; record every real transaction in the ledger above and re-run
  `node tools/usage.mjs --record` at each checkpoint.
