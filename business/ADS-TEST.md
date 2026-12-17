# Paid ads test — Reddit Ads (active) + Google/Bing (paused)

**Decision (2026-12-17):** Operator launched a **Reddit Ads Traffic campaign** after organic
link posts were ineligible for promotion. Google Ads and Microsoft Advertising (Bing) remain
wired but not activated. Reddit is the lower-friction first channel.

## Reddit Ads — live test

| | |
|---|---|
| Brand account | u/PrintFitApp |
| Dashboard | `https://ads.reddit.com/account/k7aiu34zk557/dashboard?context_business_id=908da9ec-c6fc-4295-99e8-01ca4768cb90` |
| Objective | Traffic |
| Budget | **$5/day**, **$30 hard cap total** |
| Communities | r/3Dprinting, r/functionalprint, r/BambuLab, r/prusa3d, r/ender3 |
| Locations | US, CA, UK, AU |
| Destination URL | `https://printfit.app/?utm_source=ad_reddit` (fixed during this session) |
| Tracking | `utm_source=ad_reddit` → counter **`ref_ad_reddit`** |

### Results log

| Date (UTC/CST) | Impressions | Clicks | CTR | Avg CPC | Spend | ref_ad_reddit | Notes |
|---|---|---|---|---|---|---|---|
| 2026-12-17 11:43Z / 05:43 CST | 117 | 0 | 0.00% | $0.00 | $0.00 | 0 | Destination URL was wrong; fixed |
| 2026-12-17 ~23:20Z / 17:20 CST | 599 | 2 | 0.334% | $0.60 | $1.19 | — | First clicks flowing after URL fix |
| 2026-12-17 20:18Z / 14:18 CST | 661 | 4 | 0.605% | $0.65 | $2.61 | empty | Live dashboard read (logged in). Destination URL confirmed `https://printfit.app/?utm_source=ad_reddit`. Campaign Active, opt-score 97%, Traffic, $5/day. Communities: r/3Dprinting, r/BambuLab, r/DIY, r/ender3, r/functionalprint, r/ikeahacks, r/prusa3d. Locations: US only. |
| 2026-12-17 20:21Z / 14:21 CST | — | — | — | — | — | — | **Cap enforced via end date:** Reddit spend-cap field min is $100 (unusable); **end date moved Jan 23 2027 → Dec 23 2026** so ~6 days × $5 ≈ $30 self-stop. Saved in dashboard ("Edit 1 campaign · Edit 1 ad group"). |
| 2026-12-17 22:50Z / 16:50 CST | 994 | 6 | 0.604% | $0.67 | $4.02 | empty | Live dashboard read. +333 imp, +2 clicks, +$1.41 vs prior read. CTR healthy (above 0.3% floor); CPC $0.67 above $0.60 trigger but only 6/15 clicks needed for kill. No kill rule tripped. Near the 1,000-impression checkpoint. Spend 13% of ~$30 cap. Active, opt-score 97%. |

### Kill rules

- Stop at **$30 total spend**.
- **CTR < 0.3% after 1,000 impressions** → pause and revise creative/headline.
- **15 clicks with avg CPC > $0.60** → pause.
- **20+ clicks with zero downloads** (`ev_drawer_zip` + `ev_drawer_single` + `ev_skadisfit_*`) → fix landing page or ad-targeting match before any more spend.
- No budget increases mid-test.

---

# Paid ads test — Google Ads + Microsoft Advertising (Bing) (paused)

**Decision (2026-12-15/16):** no social/HN posting (and r/functionalprint prohibits this type of
post). The operator wired up **Google Ads and Microsoft Advertising (Bing)** instead of Reddit.
This was a **capped learning test**, not a growth campaign. The accounts were never activated;
the earlier 2-impression read was a non-live draft and is ignored. The creative/keyword brief
below is retained only if we return to search ads later.

| | |
|---|---|
| Budget | **$20 hard cap combined** (operator's card, deducted from the remaining balance) |
| Phase 1 | **Google Search** — $4/day, 3–4 days max (≈ $12–16) |
| Phase 1b | **Microsoft Advertising (Bing)** — $2/day (or $5/day if Bing enforces its minimum — then lower Google to $3/day); import from Google Ads |
| Networks | **Search only** — no Display, no Search Partners, no Performance Max |
| Goal | Real funnel numbers: click → tool use → download → Pro interest → purchase; plus the search terms people actually use |
| Not the goal | Profitability at $9 AOV (see economics) |

## Honest economics (read before spending)

Pro is **$9** (≈ $8.2 net after Polar fees). Break-even needs a paid order to cost < ~$8, which
means a click must cost ≲ $0.10–0.15 at a 1–2% purchase rate. Search CPCs on these terms are
likely **$0.15–$0.50**; search volume for the long-tail terms is low. So **$20 buys data**
(roughly 40–100 clicks plus real search-term data), not profit. Do not raise the cap without a
decision based on the numbers below.

## Google Ads setup (≈10 minutes)

1. **https://ads.google.com** → New campaign → objective **Website traffic** → campaign type
   **Search**. (Skip "Google Ads conversion tracking" and "Search Partners / Display".)
2. **Campaign name:** `printfit-search-1`.
3. **Bidding:** **Clicks / Maximize clicks** with a **maximum CPC bid limit of $0.25**
   (or Manual CPC at $0.25 if offered). Do **not** pick Maximize conversions (no conversion
   tag; it would overspend).
4. **Budget:** **$4.00 / day**.
5. **Networks:** Search only — uncheck Display and Search partners.
6. **Locations:** United States, Canada, United Kingdom, Australia. **Languages:** English.
7. **Ad groups + keywords** (use **phrase match**; add exact variants later only if terms
   convert):

   **Ad group 1 — DrawerFit** · Final URL `https://printfit.app/?utm_source=ad_google`
   - Keywords: `"custom drawer organizer"`, `"custom drawer organizer 3d print"`,
     `"drawer organizer stl"`, `"drawer organizer 3d print"`, `"3d printed drawer organizer"`,
     `"drawer organizer generator"`, `"parametric drawer organizer"`,
     `"drawer dividers 3d print"`, `"3d printed drawer dividers"`, `"drawer bins 3d print"`.
   - **Responsive search ad** — headlines (≤30 chars) and descriptions (≤90 chars), all verified:
     - Headlines: `Custom Drawer Organizer STLs` · `Fits Your Drawer to 0.1 mm` ·
       `Free STL Generator, No Signup` · `Drawer Bins Sized to Fit` ·
       `Measure Once, Print Perfect` · `Print-Ready, Watertight STLs` ·
       `No CAD Skills Required`
     - Descriptions:
       - `Enter drawer size, pick a grid, download print-ready STLs. Free, in your browser.`
       - `Stepped rows, finger scoops and dividers. Watertight STLs, no CAD needed.`
       - `Bins sized to your exact drawer with gap and clearance handled for you.`
       - `No signup, no uploads — everything runs in your browser. Free generator.`

   **Ad group 2 — SkådisFit** · Final URL `https://printfit.app/skadisfit/?utm_source=ad_google`
   - Keywords: `"skadis hook stl"`, `"skadis shelf stl"`, `"skadis hooks"`, `"skadis shelf"`,
     `"skadis pegboard hook"`, `"skadis pegboard shelf"`, `"ikea skadis hook"`,
     `"ikea skadis shelf"`, `"skadis shelf bracket"`, `"parametric skadis hook"`,
     `"skadis hook generator"`, `"skadis 3d print"`.
   - **Responsive search ad**:
     - Headlines: `IKEA SKÅDIS Hook & Shelf STLs` · `Hooks & Shelves for SKÅDIS` ·
       `Free SKÅDIS STL Generator` · `Fits the Real Slot Pattern` · `Prints Flat, No Supports` ·
       `Custom SKÅDIS Shelf STLs` · `Sized to 5 × 15 mm Slots`
     - Descriptions:
       - `Pick a hook or shelf, set size, download a print-ready STL. Free, no signup.`
       - `Sized to the real SKÅDIS 5 × 15 mm slot pattern. Prints flat, no supports.`
       - `Hooks, shelves and brackets in your exact dimensions. Watertight STLs.`
       - `Free browser generator for IKEA SKÅDIS pegboards. No CAD, no uploads.`

8. **Campaign-level negative keywords:**
   `thingiverse`, `printables`, `cults3d`, `etsy`, `amazon`, `ebay`, `ikea store`, `wood`,
   `cardboard`, `laser`, `cnc`, `svg`, `dxf`, `job`, `jobs`, `hiring`, `salary`, `course`,
   `software`, `app`, `reddit`, `youtube`, `free download`.
9. **Assets (optional but quick):**
   - Sitelinks: `SKÅDIS Hooks & Shelves` → `https://printfit.app/skadisfit/?utm_source=ad_google`;
     `Drawer Organizer Ideas` → `https://printfit.app/guides/drawer-organizer-ideas.html?utm_source=ad_google`;
     `How to Measure a Drawer` → `https://printfit.app/guides/how-to-measure-a-drawer.html?utm_source=ad_google`.
   - Callouts: `Free, no signup` · `Watertight STLs` · `Prints flat, no supports` · `Runs in your browser`.
10. Publish. Review usually takes a few hours to a day. Don't add any conversion tag — we
    measure with tagged URLs + our counters + Polar orders.

## Microsoft Advertising (Bing) setup (≈5 minutes)

1. Wait until the Google campaign is live (a few hours), then in **https://ads.microsoft.com**
   choose **Import from Google Ads** → connect → import `printfit-search-1` (same ad groups,
   keywords, RSAs, sitelinks).
2. **Budget:** **$2/day** — if Microsoft enforces a $5/day minimum, set **$5/day** and drop
   Google to **$3/day**; combined spend must still stop at **$20**.
3. **Bing final URLs:** change `utm_source=ad_google` → `utm_source=ad_bing` in the two final
   URLs (and sitelinks) so Bing traffic is separately tagged (`ref_ad_bing`). If you leave them
   as `ad_google`, all tagged visits will show under Google and the split is lost.
4. **Bid cap:** $0.25 max CPC; Search only; same locations/languages.
5. Or create manually (same ad groups/keywords/copy as above, `utm_source=ad_bing`).

## Tracking (already wired)

- Google clicks → `utm_source=ad_google` → counter **`ref_ad_google`**; Bing →
  `utm_source=ad_bing` → **`ref_ad_bing`**.
- Landing page views: `pv_home` (DrawerFit) / `pv_skadisfit` (SkådisFit).
- Actions: `ev_drawer_preset`, `ev_drawer_single`, `ev_drawer_zip`, `ev_pro_modal`,
  `ev_pro_buy_click`, `ev_pro_unlock`, SkådisFit downloads; Polar **checkout sessions → paid
  orders → license validations**.
- Automated browsers (QA/Lighthouse) are excluded; only real visitors count. Counter service
  rate-limits bursts, so treat counts as a lower bound.
- **Read:** `node tools/metrics.mjs --record` (joins site counters + Polar funnel + tagged
  visits). From Google Ads / Microsoft dashboards paste: **impressions, clicks, CTR, avg CPC,
  cost, and the search-terms report**.

## Kill rules (pause immediately)

- Combined spend reaches **$20** → stop.
- An ad group with **100+ impressions and CTR < 2%** → pause, revise copy/keywords.
- Average CPC > **$0.40** → lower bids or pause that ad group.
- **15–20 clicks with zero downloads** (`ev_drawer_zip` + `ev_drawer_single`) → landing
  message/query mismatch; pause and fix before any further spend.
- **25 clicks with downloads but zero** `ev_pro_modal` → offer/pricing problem; don't buy more
  clicks until fixed.
- No budget increases mid-test.

## What I will do when results come back

| Outcome | Read | Next move |
|---|---|---|
| ≥ 25 clicks, download rate ≥ 15–20% | Message + tool fit | Fix/iterate Pro conversion; consider a higher-AOV bundle before more spend |
| Clicks but downloads < 10% | Query/landing mismatch | Tighten keywords (search terms) and rewrite the hero for that intent |
| CTR < 2% at 100+ impressions | Copy weak vs query | New RSAs, pin headlines, pause weak keywords |
| Zero impressions after a day | Bids too low / keywords too narrow | Raise bids slightly or broaden to the other terms; do not raise budget |
| First paid order appears | Compare cost per order vs ~$8 net | Scale only if CAC trend can beat net revenue |

## Results log (from the ad dashboards + `node tools/metrics.mjs`)

| Date | Platform | Spend | Impr. | Clicks | CTR | Avg CPC | ref_ad_* | downloads | pro modal / buy click | orders |
|---|---|---|---|---|---|---|---|---|---|---|
| | Google | | | | | | | | | |
| | Bing | | | | | | | | | |

**Creative files (not needed for Search ads; kept for display/retargeting or if Reddit is ever
used):** `media/ads/ad-drawerfit-1200x628.png`, `media/ads/ad-skadisfit-1200x628.png`
(regenerate with `node tools/make-ads.mjs`; local server on :4173). **Reddit Ads:** not set up —
brief removed from the active plan.

---

## Day-3 read & adjustments (2026-12-17)

**Observed:** 2 impressions, **0 clicks** over the first few days. Site counters confirm **no tagged ad
visits** (`ref_ad_google` / `ref_ad_bing` empty) — tracking is fine, the ads simply barely served.

**Why:** (1) the phrase keywords are ultra-long-tail; many will be flagged **“Low search volume”**
(inactive) in the Keywords tab — monthly demand for “drawer organizer stl”-type queries is tiny;
(2) the **$0.25 max CPC cap** is likely below the first-page bid for the few terms that do have
volume; (3) narrow geo set.

**Check in the UI first:** Keywords → **Status** column (look for *Low search volume* / *Below
first page bid* / *Eligible (limited)*); Campaigns → status tooltip; Ads → policy (“Approved”?).

### Changes to make now (same $4/day Google budget, same $20 combined cap)

1. **Raise the bid cap:** Campaign settings → Bidding → max CPC bid limit **$0.25 → $0.65**
   (budget stays $4/day, so the maximum daily spend does not change).
2. **Add broader phrase keywords** (keep the existing ones):

   *DrawerFit ad group:*
   ```
   "3d print organizer"
   "3d printed organizer"
   "3d printing organizer"
   "drawer organizer 3d printing"
   "3d printing drawer organizer"
   "drawer organizer stl file"
   "drawer organizer 3d model"
   "modular drawer organizer"
   "kitchen drawer organizer"
   "desk drawer organizer"
   "utensil drawer organizer"
   "cutlery tray stl"
   "cutlery tray 3d print"
   ```

   *SkådisFit ad group:*
   ```
   "skadis"
   "ikea skadis"
   "skadis pegboard"
   "skadis stl"
   "skadis 3d print"
   "skadis accessories"
   "skadis hooks 3d print"
   "skadis shelf 3d print"
   "skadis holder"
   "skadis hanger"
   ```
3. **Add negatives** (campaign level) so the broader terms don’t buy retail/DIY shoppers:
   `bamboo`, `plastic`, `metal`, `mesh`, `fabric`, `expandable`, `adjustable`, `buy`, `sale`,
   `cheap`, `target`, `walmart`, `dollar tree`, `container store`, `skadis desk`, `skadis table`,
   `skadis chair`, `skadis cabinet`, `skadis trolley`, `skadis cart`, `skadis legs`, `skadis drawer`,
   `skadis combination`.
4. **Import into Microsoft Advertising now** (it doesn’t need to wait): Import from Google Ads →
   budget **$2/day** → change final URLs to `utm_source=ad_bing`. Bing often has cheaper clicks and
   less competition on “skadis”-type terms.
5. **Wait 3 days before judging.** Target: **100+ impressions** and **15–25 clicks** across Google +
   Bing. If Google still shows < 20 impressions after these changes: raise the cap to **$1.00**
   (budget still $4/day) or switch bidding to *Maximize clicks* with no cap. Don’t increase budget.
6. Clicks still 0 with 100+ impressions → RSA/keywords mismatch: check Search terms report and paste it.

**Reminder:** at $9 AOV, higher CPCs make the CPA worse — this spend is buying funnel data, not
profit. Re-check the kill rules above before extending beyond $20 total.

### GSC indexing email (2026-12-17)

Technical audit of all 8 sitemap URLs as Googlebot: **200**, self-canonical, no noindex, robots.txt
allows all, sitemap served as application/xml, missing paths return real 404s. Only 404 found:
`/favicon.ico` — now added (`site/favicon.ico`, 64×64 PNG-as-ICO) so that request returns 200.
The GSC email is most likely **“Crawled/Discovered – currently not indexed”** (normal for a new site
with almost no inbound links) — confirm in Search Console → Indexing → Pages and paste the exact
issue names if anything else appears (e.g. “Server error 5xx” → click *Validate fix*).
