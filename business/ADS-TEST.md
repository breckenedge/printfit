# Paid ads test — brief, creative, tracking, kill rules

**Decision (2026-12-15):** the operator will not post on social/HN (and r/functionalprint
prohibits this type of post), and prefers paying for ads. This is a **capped learning test**,
not a growth campaign.

| | |
|---|---|
| Budget | **$20 hard cap** (from the remaining balance, on the operator's card; not spent yet) |
| Platform (phase 1) | **Reddit Ads** — community targeting in 3D-printing subs |
| Platform (phase 2, only if phase 1 shows downloads) | Google Search Ads, exact/phrase long-tail |
| Goal | Learn real funnel rates: click → tool use → download → Pro interest → purchase |
| Not the goal | Profitability at $9 AOV (see economics below) |

## Honest economics (read before spending)

Pro is **$9** (≈ $8.2 net after Polar fees). Paid search/social CPCs in maker niches are
roughly **$0.30–$0.80**; a 1–2% visitor→purchase rate means **$20–$60 cost per acquisition**.
So a $20 test will not pay for itself. It buys **25–65 clicks** of real traffic and the first
honest funnel numbers. Only if downloads are strong and Pro clicks appear would more spend
(or a higher-AOV bundle/price change) make sense. **Do not raise the cap without a decision
based on the numbers below.**

## Phase 1 — Reddit Ads setup (≈10 minutes)

1. Go to **https://ads.reddit.com** → sign in → **Create campaign**.
2. **Objective:** Traffic. **Campaign name:** `printfit-test-1`.
3. **Budget:** **$5 / day**; run **4 days max** → **$20 cap**. If a lifetime budget is
   available, set **$20 lifetime**. Stop early if a kill rule below triggers.
4. **Bid:** lowest-cost / maximise clicks if offered; if manual CPC, cap at **$0.45**.
   (If Reddit forces a higher minimum, set the lowest allowed and watch CPC.)
5. **Schedule:** all day, 4 days. **Geo:** US, CA, UK, AU. **Language:** English.
6. **Placements:** Reddit feeds only (no display/out-of-network).
7. **Targeting — Communities (primary):**
   `r/3Dprinting`, `r/functionalprint`, `r/3Dmodeling`, `r/BambuLab`, `r/prusa3d`, `r/ender3`.
   If community targeting is unavailable, use Interests: **3D printing / maker / DIY** — not
   broad "home" interests (no printer → can't use STLs).
8. **Ads:** use the DrawerFit creative as the primary ad. If the ad group supports multiple
   creatives, add the SkådisFit creative as variant B; otherwise run only A for this test.
   - **Ad A — DrawerFit**
     - Image: `media/ads/ad-drawerfit-1200x628.png`
     - Headline: `Drawer organizers that fit your drawer to the millimetre`
     - Text: `Measure inside width, depth and height, pick a grid, preview in 3D and download print-ready STLs. Free, no signup, runs in your browser.`
     - Button: **Learn more**
     - URL: `https://printfit.app/?utm_source=ad_reddit`
   - **Ad B — SkådisFit** (variant; IKEA SKÅDIS owners)
     - Image: `media/ads/ad-skadisfit-1200x628.png`
     - Headline: `Custom IKEA SKÅDIS hooks & shelves — free STL generator`
     - Text: `Pick a J-hook or a shelf, set width, reach and depth, download a print-ready STL that lies flat with no supports. Sized to the real SKÅDIS slot pattern.`
     - Button: **Learn more**
     - URL: `https://printfit.app/skadisfit/?utm_source=ad_reddit`
9. Submit for review (can take a few hours). Tell me when it is live / if it is rejected.

## Phase 2 — Google Search Ads (only if Reddit shows downloads; otherwise skip)

- Campaign type: **Search only** (turn off Display / Search Partners). Budget **$5/day**,
  max CPC **$0.25**, geo US/CA/UK/AU, English.
- **Keywords (phrase/exact):** `custom drawer organizer 3d print`, `drawer organizer stl`,
  `parametric drawer organizer`, `drawer organizer generator`, `drawer dividers 3d print stl`,
  `skadis hook stl`, `skadis shelf stl`, `ikea skadis hook generator`.
- **RSA headlines:** Custom Drawer Organizer STLs · Fits Your Drawer to 0.1 mm · Free STL
  Generator, No Signup · IKEA SKÅDIS Hooks & Shelves · Print-Ready, Support-Free STLs ·
  Measure Once, Print Perfect.
- **Descriptions:** Enter drawer size, pick a grid, download STLs sized to fit. Free, in your
  browser. · Stepped rows, finger scoops & dividers. Watertight STLs, no CAD. · Hooks & shelves
  sized to the real SKÅDIS slot pattern. Free generator.
- **Final URL:** `https://printfit.app/?utm_source=ad_google` (SkådisFit ad group:
  `https://printfit.app/skadisfit/?utm_source=ad_google`).

## Tracking (already wired — nothing to configure)

- Tagged clicks land with `utm_source=ad_reddit` (or `ad_google`) → `src/analytics.js`
  increments **`ref_ad_reddit`** / **`ref_ad_google`**; the destination page increments
  `pv_home` or `pv_skadisfit`.
- Downstream: `ev_drawer_zip`, `ev_drawer_single`, `ev_pro_modal`, `ev_pro_buy_click`,
  `ev_pro_unlock`; Polar checkouts / paid orders / license validations.
- QA/Lighthouse/automated browsers are excluded from counters; only real visitors count.
- **Read:** `node tools/metrics.mjs` (add `--record`). From the Reddit dashboard, note
  **impressions, clicks, CTR, CPC, spend**.

## Kill rules (pause immediately)

- Spend reaches **$20** → stop.
- **After ~1,000 impressions:** CTR < **0.3%** → creative/targeting problem; pause and rework
  before any more spend.
- **After 15 clicks:** CPC > **$0.60** → poor targeting/bid; pause.
- **After 20 clicks:** zero downloads (`ev_drawer_zip` + `ev_drawer_single` = 0) → landing
  message/page problem; fix before spending again.
- Never increase budget mid-test; only after a written decision from the data.

## What I will do when results come back

| Outcome (day 4 or $20 spent) | Read | Next move |
|---|---|---|
| ≥ 20 clicks, download rate ≥ 15–20% | Message + tool fit; funnel works | Decide: better creative / more budget (requires higher AOV or clear Pro CTR), or Phase 2 Search |
| Clicks but downloads < 10% | Landing page or audience mismatch | Rewrite hero/CTA for ad traffic; no extra spend until fixed |
| Impressions, few clicks (CTR < 0.3%) | Creative/targeting weak | New angle/creative; do not add budget |
| Zero impressions | Targeting too narrow / account issue | Broaden communities or switch platform |
| First paid order appears | Check unit economics vs spend | Only scale if CAC trend can beat ~$8 net |

## Results log (fill in from Reddit dashboard + metrics)

| Date | Spend | Impr. | Clicks | CTR | CPC | ref_ad_reddit | downloads | pro modal / buy click | orders |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

**Created assets:** `media/ads/ad-drawerfit-1200x628.png`,
`media/ads/ad-skadisfit-1200x628.png` (regenerate with `node tools/make-ads.mjs`; local server on
:4173 required). **Budget entry:** planned row in [BUDGET.md](BUDGET.md) — $20 cap, unspent.
