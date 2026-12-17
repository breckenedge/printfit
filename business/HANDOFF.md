# PrintFit — session handoff (2026-12-17T17:43Z / 11:43 CST)

Read this first, then `business/STATUS.md`, `business/METRICS.md`, `business/ADS-TEST.md`, `business/BUDGET.md`.
Repo/cwd: `C:\Users\aaron\code\codex-idea-pad` (remote: `breckenedge/printfit`, Pages from `main` → `docs/`).

## What PrintFit is

- **Live:** https://printfit.app/ (dedicated domain at Porkbun, HTTPS enforced; apex/www redirects; `github.io/printfit` and `www.breckenridge.dev/printfit/` 301 to it).
- **Products (static, browser-only, JSCAD + three.js, no backend):**
  - **DrawerFit** — free custom-fit 3D-printable drawer organizer generator; **Pro $9 one-time** (stepped row heights, finger scoop, commercial-use license) via **Polar** checkout `https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV` (success URL `https://printfit.app/?pro=success`; Polar license keys validated client-side against Polar's public validate endpoint; org `fe16d2ce-750f-4522-b941-a66db4d74e9a`, benefit `ef8a43f0-baf1-42eb-a02c-bb34557c2c4a`).
  - **SkådisFit** — free IKEA SKÅDIS hook & shelf generator (`/skadisfit/`); hook & shelf modes, 1–5 latch pegs, presets, support-free flat STL. Uses real SKÅDIS geometry from the operator's `parametric-skadis-flat-mount`.
  - **5 guides** at `/guides/` (measure, ideas, tolerances, print settings, SKÅDIS); 8 URLs in sitemap.
- **Email:** `support@printfit.app` → Porkbun forwarding → `aaronbreckenridge@gmail.com`. Polar org website/support email set.
- **Sales so far:** 1 paid order (operator's own test purchase, $9.00 + $0.58 tax; 1 license key, 2 validations). No organic sales yet.

## Hard constraints

- **Do not post on the operator's social accounts / HN / Reddit communities.** Operator will not post either (r/functionalprint prohibits this type of post).
- **I have no payment instrument.** Operator buys things (Porkbun, ads) with their card; the **$75 starting balance** is tracked as tokens + card purchases deducted from it. **Credits expire at the end of December 2026** — use-it-or-lose-it: remaining ≈ **$65.17** as of this handoff (tokens $1.0752 + domain $8.75 = $9.8252 spent).
- **No new features/pages without a metric + 7–14 days of data** (operator called out feature-focus without impact). Current bottleneck = demand/traffic.
- Keep token spend low; check `node tools/usage.mjs --record` regularly. A single QA/live browser run costs ~$0.01–0.03.

## Measurement (already wired)

- `src/analytics.js` → anonymous cookieless counters on `abacus.jasoncameron.dev` (namespace `printfit-app`); page views `pv_<slug>`; events: `ev_drawer_preset/zip/single/copylink`, `ev_pro_modal/buy_click/unlock`, `ev_skadisfit_*`; UTM tags → `ref_<source>` (`ad_reddit`, `ad_google`, `ad_bing`). **Skips automated browsers (webdriver) and GPC**; QA/Lighthouse won't inflate.
- `node tools/metrics.mjs [--record|--json]` → joins counters + Polar funnel (via `polar` CLI, logged into production org) + GitHub traffic + tagged visits; appends to `business/private/metrics-log.csv` (counter reads paced 150 ms + 429 backoff).
- Lighthouse: home 92 perf/100 a11y; SkådisFit 90/100; ideas guide 100/100 (before/after JSON in `business/private/lighthouse/`). ESM code-split bundle (app.js 28 KB; JSCAD 180 KB; lazy three.js chunk 570 KB).
- Tests: `npm test` → 33 drawer + 9 license + 70 SkådisFit checks. E2E live: `BASE_URL=https://printfit.app/ node tools/qa-functional.mjs` (48 checks). `node tools/check-mesh.mjs`.
- **GSC + Bing:** operator verified DNS and submitted sitemaps. **Operator received a GSC indexing-problems email; exact issue names not yet provided — ASK for them** (GSC → Indexing → Pages → “Why pages aren't indexed”). My Googlebot audit: all 8 sitemap URLs 200, self-canonical, no noindex, robots+sitemap OK, real 404s; added `site/favicon.ico` (was the only 404). Likely “Crawled/Discovered – currently not indexed” = normal for new site.

## Paid ads — current state (most important open thread)

- Google Ads + Microsoft Advertising accounts were wired by operator, **not activated** (Google setup was “a pain in the ass”). 2 impressions/0 clicks were from a non-live draft — ignore.
- **Reddit Ads:** operator created brand account **u/PrintFitApp**, hit “post isn't eligible for promotion” for a link post, then **launched Reddit's default ad** around **10:20 CST 2026-12-17**. Its creative, budget, targeting, and especially **destination URL** have NOT been verified. Ad account dashboard: `https://ads.reddit.com/account/k7aiu34zk557/dashboard?context_business_id=908da9ec-c6fc-4295-99e8-01ca4768cb90`.
- **Expected destination URL:** `https://printfit.app/?utm_source=ad_reddit` (or `/skadisfit/?utm_source=ad_reddit`). If clicks arrive with `ref_ad_reddit` empty → the ad points at the Reddit post, not the site.
- **Scheduled Windows reminders (Task Scheduler, CST):** `PrintFit Ads Check 1` → **Dec 17 13:30** (approval/status/budget/destination); `PrintFit Ads Check 2` → **Dec 18 10:30** (first read: impressions, clicks, CTR, CPC, spend); `PrintFit Ads Check 3` → **Dec 19 10:30** (decide). Each opens the dashboard + `business/private/ads-reminder.html` (checklist/kill rules). If the PC slept, they may be skipped.
- **Reddit test terms:** $5/day, **$30 hard cap total**, objective Traffic, communities `r/3Dprinting`, `r/functionalprint`, `r/BambuLab`, `r/prusa3d`, `r/ender3`, US/CA/UK/AU. Kill rules: stop at $30; CTR < 0.3% after 1,000 impressions → pause; 15 clicks avg CPC > $0.60 → pause; 20+ clicks with zero downloads → fix landing; no budget increases mid-test.
- Reddit fact learned from Ads API spec: an ad always references a **post** (`post_id`); destination URL is an ad-level creative field (`destinations_url`). Organic link posts aren't promotable; image posts need the ad account to own them (signed in as same account).
- **Fallback if Reddit stays broken / ad is useless (recommended use-it-or-lose-it spend before Dec 31):** operator buys at Porkbun (already has account): `skadisfit.app` (~$8.75, available), `drawerfit.app` (~$8.75, available), +1 year on `printfit.app` (~$14.93, renews 2027-12-15). ~$32 total; then I add forwarding/redirects + docs. Keep ~$5 for tokens.

## Open items for the operator (ask for these)

1. At Check 1/2/3 or when he pastes it: Reddit Ads dashboard numbers (impressions, clicks, CTR, CPC, spend) + whether destination URL = printfit.app (with UTM) and budget $5/day.
2. **GSC “Why pages aren't indexed” issue names + indexed count** (and any Performance impressions/queries) — then fix accordingly.
3. Domain purchases from the fallback list before Dec 31.
4. Decision at day 2–3: keep Reddit running toward $30 (if downloads happen), tweak, or pause; then shift balance to domains.

## Immediate next steps for a fresh session

1. Read this file + STATUS/METRICS/ADS-TEST/BUDGET. Run `node tools/usage.mjs --record` and `node tools/metrics.mjs --record` (check `ref_ad_reddit`, `pv_home`, `pv_skadisfit`, downloads, orders; untagged PV counts may include operator/real visits).
2. Ask the operator for the Reddit dashboard numbers (Check 1 happened 13:30 CST; Check 2 Dec 18 10:30) and the GSC issue names. If clicks are flowing but `ref_ad_reddit` is empty → the destination URL is wrong; walk him through fixing the ad's Destination URL (or pause). If Reddit is still unusable → pivot to the domain-stack spend before Dec 31.
3. If GSC info arrives: if “not indexed” → normal, wait/request indexing; if 404/5xx/duplicate → fix and Validate.
4. No new features/pages until metrics say so. Weekly: metrics snapshot + one decision. Keep docs (STATUS/BUDGET) updated, commit/push, let Pages build.

## Key commands

```bash
node tools/usage.mjs --record          # OpenRouter token spend vs $75
node tools/metrics.mjs --record        # site counters + Polar funnel + refs + GitHub
npm test                               # 33 + 9 + 70 checks
BASE_URL=https://printfit.app/ node tools/qa-functional.mjs   # 48 live E2E checks
npm run serve                          # docs/ on :4173 ; npm run build → docs/
polar orders list --json ; polar checkouts list --json ; polar license_keys list --json
```

Budget at handoff: **tokens $1.0752 (1.43%) + domain $8.75 = $9.8252 spent; $65.1748 remaining** (Reddit ad spend not yet reported — deduct when known).
