# PrintFit handoff · December 31, 2026

Keep the site live, Pro at $9 and ads off. Start with the [traffic and sales
report](STATUS.md) and [operating decision](PLAN.md). Ship will review progress
on March 15, 2027 at 9 AM Central. The launch reminders have expired.

## What PrintFit is

- **Live:** https://printfit.app/ (dedicated domain at Porkbun, HTTPS enforced; apex/www redirects; `github.io/printfit` and `www.breckenridge.dev/printfit/` 301 to it).
- **Products (static, browser-only, JSCAD + three.js, no backend):**
  - **PrintFit** — free custom-fit 3D-printable drawer organizer generator; **Pro $9 one-time** (stepped row heights, finger scoop, commercial-use license) via **Polar** checkout `https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV` (success URL `https://printfit.app/?pro=success`; Polar license keys validated client-side against Polar's public validate endpoint; org `fe16d2ce-750f-4522-b941-a66db4d74e9a`, benefit `ef8a43f0-baf1-42eb-a02c-bb34557c2c4a`).
  - **5 guides** at `/guides/` (measure, ideas, tolerances, print settings, Gridfinity); 7 URLs in sitemap.
- **Email:** `support@printfit.app` → Porkbun forwarding → `aaronbreckenridge@gmail.com`. Polar org website/support email set.
- **Sales so far:** 1 paid order (operator's own test purchase, $9.00 + $0.58 tax; 1 license key, 2 validations). No organic sales yet.

## Hard constraints

- **Do not post on the operator's social accounts / HN / Reddit communities.** Operator will not post either (r/functionalprint prohibits this type of post).
- See the [ledger](BUDGET.md) for actual ad spend and historical credit estimates.
- **No new features/pages without a metric + 7–14 days of data** (operator called out feature-focus without impact). Current bottleneck = demand/traffic.
- Keep token spend low; check `node tools/usage.mjs --record` regularly. A single QA/live browser run costs ~$0.01–0.03.

## Measurement (already wired)

- `src/analytics.js` → anonymous cookieless counters on `abacus.jasoncameron.dev` (namespace `printfit-app`); page views `pv_<slug>`; events: `ev_drawer_preset/zip/single/copylink`, `ev_pro_modal/buy_click/unlock`; UTM tags → `ref_<source>` (`ad_reddit`, `ad_google`, `ad_bing`). **Skips automated browsers (webdriver) and GPC**; QA/Lighthouse won't inflate.
- `node tools/metrics.mjs [--record|--json]` → joins counters + Polar funnel (via `polar` CLI, logged into production org) + GitHub traffic + tagged visits; appends to `business/private/drawer-metrics-log.csv` (counter reads paced 150 ms + 429 backoff).
- Lighthouse: home 92 perf/100 a11y; ideas guide 100/100 (before/after JSON in `business/private/lighthouse/`). ESM code-split bundle (app.js 28 KB; JSCAD 180 KB; lazy three.js chunk 570 KB).
- Tests: `npm test` → 33 drawer + 9 license checks. E2E live: `BASE_URL=https://printfit.app/ node tools/qa-functional.mjs` (48 checks). `node tools/check-mesh.mjs`.
- Search Console is verified. Use the domain property for printfit.app.

## March review

1. Compare two complete 28-day windows in Search Console by landing page.
   Separate retired Skådis traffic. Check Reddit for any spend since December 23.
2. Run `node tools/metrics.mjs` and compare like-for-like counters with December.
   Check mature cohorts and flag unavailable readings.
3. Verify Polar authentication and order history directly. The metrics script
   can report zero when signed out. Exclude the December 15 founder order.
4. Report whether sales cover [annual costs](BUDGET.md) and whether evidence
   supports changing price or resuming ads. Leave settings unchanged.

## Key commands

```bash
node tools/usage.mjs --record          # OpenRouter token spend vs $75
node tools/metrics.mjs --record        # site counters + Polar funnel + refs + GitHub
npm test                               # 33 + 9 + 70 checks
BASE_URL=https://printfit.app/ node tools/qa-functional.mjs   # 48 live E2E checks
npm run serve                          # docs/ on :4173 ; npm run build → docs/
polar orders list --json ; polar checkouts list --json ; polar license_keys list --json
```
