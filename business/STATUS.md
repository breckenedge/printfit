# PrintFit traffic and sales · December 31, 2026

**Keep PrintFit online at $9 for Pro and leave ads off.** Reddit beat both click
targets. Nobody has bought Pro outside the founder test. We cannot tell how many
ad visitors saw the offer or whether price stopped them. Free use requires no signup.

## Where visitors came from

| Source and reporting window | Impressions | Clicks | CTR | Spend |
|---|---:|---:|---:|---:|
| Reddit Ads, Dec 17–23 | 5,446 | 84 | 1.54% | $34.44 |
| Google organic, Dec 14–29 | 680 | 15 | 2.2% | — |
| Google organic, Dec 23–29 (included above) | 338 | 7 | 2.1% | — |

[Search Console](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aprintfit.app)
shows nine clicks to the homepage on 39 impressions and one to the drawer
tolerance guide on 29. The retired Skådis guide drew the other five clicks and
513 impressions, about 75% of the total. In the final seven days, four clicks
went to the homepage, one to the tolerance guide and two to the retired guide.

The [Reddit campaign](ADS-TEST.md) ended with no active ad groups. All reported
clicks came from the US. The site recorded 87 Reddit-tagged loads. Reloads and
tests can inflate this count. Untagged loads include direct visits and QA.

## What visitors did

Cumulative readings from the December 23 and 30 snapshots and the December 31
09:02 Central metrics check. The first row compares the homepage, guide hub,
measurement, print settings and ideas pages across all three dates.

| Site counter | Dec 23 | Dec 30 | Dec 31 |
|---|---:|---:|---:|
| Same five pages | 449 | 558 | 574 |
| Homepage alone | 347 | 455 | 471 |
| Reddit-tagged loads | 87 | 87 | 87 |
| Drawer ZIP exports | 7 | 7 | 7 |
| Single STL exports | 8 | 8 | 8 |
| Bambu 3MF exports | — | 8 | 9 |
| Pro dialog opens | 7 | 8 | 8 |
| Polar checkout sessions | 5 | 7 | 9 |
| Customer purchases | 0 | 0 | 0 |

The six measured pages totaled 575 loads including one tolerance guide load.
Known exports totaled **32 actions** including two split ZIPs and six laser ZIPs.
Vase, Prusa and Orca counts were unavailable. Actions can repeat and include QA.
The December 21 cohort recorded one first-export browser, one return and one
later export. Observation windows were incomplete and the December 28 cohort
was unavailable. There is no reliable retention rate yet.

## What visitors paid

**Customer revenue was $0.** Polar recorded three December 15 sessions during
setup, including the only completed order, the founder’s $9 test. Sessions on
December 20, 22 and 26 expired. Three from December 30 remained open. None of
those six later sessions had an email on file. They could include repeat or
automated visits. Buy-click counts were unavailable. No source links a specific
ad click to an export or checkout.

## Next review

Ship has a one-time review scheduled for March 15, 2027 at 9 AM Central.
Compare equal periods for current drawer pages, check completed retention
cohorts and reconcile customer orders against [annual costs](BUDGET.md).
See the [business plan](PLAN.md) for the spending decision.

---

# Ad instrumentation upgraded — per-variant & keyword attribution (2026-12-17)

- `src/analytics.js` now also reads `utm_campaign` → `ref_cmp_<variant>` and `utm_term` →
  `ref_term_<keyword>` in addition to the existing `utm_source` → `ref_<channel>`. So an ad click
  is tagged by network, by variant, and by keyword — the data that drives pause/keep/tweak calls.
- `tools/metrics.mjs` has a new `REF_TAGS` list (currently empty) for the campaign/keyword splits.
  Add each variant/keyword there as you create it; the counter service doesn't list keys, so they
  must be declared. Shows under a new “Ad splits (campaign / keyword)” section.
- Built (`npm run build`) and verified: syntax OK, 48/48 functional QA, live metrics run clean.

# Budget corrected — ~$40 remaining after ads + domain stack (2026-12-17)

- Operator: **after the Reddit ads spend and the domain purchases, ~$40 of the $75 is left**.
  The domain stack (skadisfit.app, drawerfit.app, +1 yr printfit.app) is being purchased now by the
  operator's card; Reddit ads run to ~$30 by the Dec 23 cap.
- Practical reading: almost all of the $75 is spent or spoken for. The ~$40 is the operating buffer
  through the Dec 31 credit expiry. This tightens the rules further — no new spend (ads, services)
  without a decision tied to the Reddit-test data. The Dec 24 ad-test decision is now the gate for any
  further marketing spend.
- Dec 28 routine updated from a domain-purchase prompt to a pre-expiry budget close-out (domains are
  already being bought, so a fresh purchase prompt would be wrong).

# Reddit Ads latest read (2026-12-17 22:50Z / 16:50 CST)

- Live dashboard (u/PrintFitApp) Traffic Campaign: **$4.02 spent · 994 impressions · 6 clicks ·
  0.604% CTR · $0.67 CPC · $4.05 eCPM**. Campaign **Active**, opt-score **97%**.
- vs prior read (14:18 CST): **+333 impressions, +2 clicks, +$1.41 spend**. `ref_ad_reddit` still empty.
- **Kill-rule check:** CTR 0.604% well above 0.3% floor. CPC $0.67 above the $0.60 trigger but only
  6 of the 15 clicks needed. Spend $4.02 ≈ 13% of the ~$30 cap (self-stops Dec 23). **No kill rule tripped;**
  effectively at the 1,000-impression checkpoint — next meaningful read at ~1,000 imp or 15 clicks.

# Reddit Ads live read — destination URL confirmed correct (2026-12-17 20:17Z)

- Signed into the live Reddit Ads dashboard (u/PrintFitApp) and read the active
  **Traffic Campaign 2026-12-17 10:17:44 CST**: **$1.86 spent · 655 impressions · 3 clicks ·
  0.458% CTR · $0.62 CPC · $2.84 eCPM**. Campaign **Active**, optimization score **97%**.
- **Destination URL confirmed correct:** `https://printfit.app/?utm_source=ad_reddit` (read directly
  from the Edit Campaign screen) — so any clicks will land with `ref_ad_reddit` tracking.
- **Bid/budget/config:** Objective Traffic, bid strategy **Lowest cost** (no cost cap), **$5/day**,
  start Dec 17 10:30 AM CST, **end date Jan 23 2027**, US-only location, communities r/3Dprinting,
  r/BambuLab, r/DIY, r/ender3, r/functionalprint, r/ikeahacks, r/prusa3d.
- **Heads-up (enforced):** Reddit's campaign spend-cap field has a **$100 minimum** (can't be used
  for a $30 test). Instead the campaign **end date was pulled from Jan 23 2027 to Dec 23 2026**,
  so at $5/day the campaign self-stops after ~6 days ≈ $30 max — the hard cap is now structural,
  not just manual. Watch still applies: stop early if CTR/CPC or zero-download kill rules hit.
- **ref_ad_reddit still empty in site counters** (only 3 clicks so far, reporting not real-time) —
  re-check at 20+ clicks or once more clicks land.
- **Kill-rule check:** CTR 0.458% > 0.3% (but only 655 of 1,000 impressions); CPC $0.62 slightly
  above the $0.60 / 15-click trigger, but only 3 clicks. No pause yet. Next real decision at
  1,000 impressions or 15 clicks.

# SkådisFit geometry reverted to original; copy kept honest (2026-12-17)

- Operator reported that SkådisFit hooks **floated on the bed** when sliced: the STL was
  side-printed but only the bottom edge of the back plate touched the bed; the arm was
  above the surface.
- Tried aligning the back plate with the arm/shelf floor bottom in `src/skadis/generator.js`
  so the side-profile would sit flat. Operator tested the new model and it was **worse than
  the original**, so the geometry change was reverted.
- **Old model restored** (`src/skadis/generator.js` + `tools/test-skadis.mjs` + rebuilt
  `docs/`). Updated site/guide copy and the in-app print note were kept: they now describe
  the orientation accurately as “full side face sits flat on the bed” rather than claiming
  the whole piece lies flat without qualification.
- Tests passing: 33 drawer + 9 license + 70 SkådisFit checks.

# Reddit Ads test launched — destination URL fixed (2026-12-17)

- Operator created brand account **u/PrintFitApp** and launched a Reddit Traffic campaign
  around **10:20 CST 2026-12-17** after earlier organic link posts were ineligible for
  promotion.
- Campaign: **Traffic** objective, **$5/day**, communities `r/3Dprinting`,
  `r/functionalprint`, `r/BambuLab`, `r/prusa3d`, `r/ender3`, US/CA/UK/AU, **$30 hard cap**.
- First dashboard check (this session): **117 impressions, 0 clicks, $0.00 spent, 0.00% CTR**.
- **Destination URL was wrong** — operator fixed it during this session to
  `https://printfit.app/?utm_source=ad_reddit` (or `/skadisfit/?utm_source=ad_reddit`).
- Second dashboard check (this session): **599 impressions, 2 clicks, $1.19 spent,
  0.334% CTR, $0.60 CPC**. Clicks started flowing after the destination-URL fix.
- Next read: **Dec 18 10:30 CST**; kill rules in `ADS-TEST.md`. No pause until 1,000
  impressions or 15+ clicks.
- Google Ads + Microsoft Advertising accounts remain **wired but not activated**; the earlier
  2-impression read is now understood to be a non-live draft and is ignored.

## GSC indexing check (2026-12-17)

- GSC shows 10 not-indexed / 0 indexed, with three reasons:
  - **Crawled – currently not indexed** (8 pages) — normal for a new site, wait.
  - **Blocked by robots.txt** (1 page) — URL is stale `http://www.printfit.app/`, last crawled
    Oct 1, 2026. Current `robots.txt` allows all; operator clicked **Validate fix**.
  - **Page with redirect** (1 page) — URL not yet confirmed.

# Session status log — 2026-12-15

What was actually built, verified, and shipped in this autonomous session, and what remains
blocked on a human.

## Shipped

| Item | Status | Where |
|---|---|---|
| Business idea + brand ("PrintFit") | done | this folder, `site/` |
| Working generator (JSCAD) with fit-first sizing | done | `src/generator.js` |
| Live 3D preview (three.js, orbit/top/reset, shadows) | done | `src/viewer.js` |
| Full UI: presets, steppers, inputs, stats, notes, toasts, responsive | done | `src/main.js`, `site/index.html`, `src/styles.css` |
| STL + ZIP export with README/print guide | done | `src/main.js` (fflate) |
| Watertight mesh repair (T-junction welding/splitting) | done | `src/generator.js` |
| Pro gating (stepped rows, finger scoop) | done | `src/main.js` |
| Offline ECDSA P-256 license verify + key issue tool | done | `src/license.js`, `tools/issue-license.mjs` |
| Early-access CTA (works now, no payment account needed) | done | GitHub issue pre-fill in `src/config.js` |
| Checkout-ready switch (`checkoutUrl`) | done | `src/config.js`, [PAYMENTS.md](PAYMENTS.md) |
| SEO: meta, canonical, OG/Twitter + 1200×630 OG image, JSON-LD, FAQ, sitemap, robots, 404 | done | `site/`, `docs/` |
| IndexNow key + submission | done — HTTP 202 Accepted from api.indexnow.org | `site/6831b8a1baf4dcc107df401065337068.txt` (live at `https://printfit.app/<key>.txt`) |
| Sample STL bins | done | `samples/` |
| Unit tests | 33 drawer + 9 license + 70 SkådisFit checks passing | `tools/test-generator.mjs`, `test-license.mjs`, `test-skadis.mjs` |
| Mesh integrity (fixed + 40 random cases) | all passing | `tools/check-mesh.mjs` |
| Headless-Chrome E2E QA | 48/48 passing | `tools/qa-functional.mjs` |
| Business plan / budget / payments / marketing / metrics | done | `business/` |
| GitHub repo + Pages deployment | live & verified over HTTPS | `breckenedge/printfit` → https://printfit.app/ |
| $75 budget | $0.7848 tokens + $8.75 domain = **$9.5348 spent (12.7%)**; **$65.4652 remaining** (15:12Z) | [BUDGET.md](BUDGET.md) |
| OpenRouter usage meter | done — `node tools/usage.mjs [--record|--json]` | `tools/usage.mjs`, log in `business/private/usage-log.csv` |

## Polar setup completed via setup-polar skill (2026-12-15)

- Installed Polar CLI v3.7.0, signed in to production org `printfit`; added Polar MCP server for pi and signed in (5 tools; `/reload` exposes them).
- Set the product description via API (2,513 chars — it had been empty on the product), trimmed the license-key benefit description to Polar's 42-char limit, and set the key prefix to `PF`.
- Verified product, price, benefit, checkout link, success URL and return URL through the Polar API.
- Skipped server Checkout/Customer-Portal/Webhook endpoints: static site, Polar-hosted checkout link + client-side license validation, nothing to sync (no backend, no secrets in the browser).
- **Organization activated:** human submitted Polar onboarding (including `_polar-challenge` TXT verification; the record had to be added where the domain's Google-authoritative DNS is managed, not Squarespace). `polar organizations get` now shows `status: active`, `details_submitted_at: 2026-12-15T03:02:04Z`; website `https://printfit.app/`, email `aaron@breckenridge.dev`. Public checkout client reports `org_status: active`, $9.00 USD, `?pro=success` — payments are unblocked. Remaining: the human's real $9 purchase test + pasting the emailed `PF…` key.

## End-to-end purchase verified (2026-12-15T03:04Z)

- **First live order:** `71aa4097-a59d-418e-b7c3-32948da276bb` — status `paid`, subtotal **$9.00**, tax $0.58 (Polar MoR), total $9.58, product `PrintFit - DrawerFit License`. (Founder test purchase from the live site.)
- **License key issued:** `6b28f777-5129-4b37-817c-19d732971258`, status `granted`, prefix `PF-`, `validations: 1`, `last_validated_at: 2026-12-15T03:04:08Z` — i.e. the buyer pasted the Polar-emailed key into the live site, our client validated it against Polar, and the UI unlocked Pro. The full loop (checkout → success URL → key email → validate → unlock) works in production.
- Next: keep building / organic growth; social posting is not permitted from the operator's accounts, so distribution is organic search/SEO. Dedicated domain `printfit.app` is live. SkådisFit shipped (below).

## Growth phase 1 — autonomous SEO/content (2026-12-15T03:18Z)

Constraint from the operator: no posting from their social accounts. With no card either, the only spendable budget is the OpenRouter credit → spent ~$0.04 of tokens on account-free distribution:

- New **guides hub** (`/guides/`) and three guides: how to measure a drawer, drawer-organizer tolerances (gap/clearance), and best print settings (PLA vs PETG). Each has its own title/description/canonical/OG, Article + Breadcrumb JSON-LD, an inline measuring diagram, cross-links, and a CTA into the generator.
- Homepage: new “Get the fit right the first time” guides section, Guides footer link, and a **“Try a sample STL”** download link (sample files copied to `docs/samples/`).
- `sitemap.xml` now lists 5 URLs; **IndexNow** POST for all 5 → HTTP 200; live checks: guides/hub/guide pages/sample STL all 200, no console errors, no horizontal overflow, shared `assets/guides.css` live.
- Verified with headless Chrome screenshots + a local link checker (only the intentionally root-absolute links in `404.html` were flagged).
- Token spend checkpoint: **$0.3754 of $75 (0.50%)**, $74.6246 remaining.

## Ads paused — not activated by operator (2026-12-17)

- Operator reports the Google Ads campaign was **never turned on** ("a pain in the ass to do that"); the earlier "2 impressions" were not from a live campaign. **Ad spend = $0**, the $20 cap is unspent, and the paid-acquisition plan is **paused**. At $9 AOV the ads were only ever a data-buying test, so skipping them costs little; brief and creatives remain in `ADS-TEST.md` / `media/ads/` if wanted later (Reddit Ads is the lower-friction path).
- Active channel remains **organic search**: GSC + Bing verified, sitemaps submitted, 8 URLs in sitemap, technical audit clean (all 200, self-canonical, no noindex; `favicon.ico` added). Awaiting the operator's paste of the GSC indexing-issue names from the email.

## Ads day-3 read: 2 impressions, 0 clicks → adjustments (2026-12-17)

- Google Ads served **2 impressions, 0 clicks** in the first days; counters confirm **no tagged ad visits** (ref_ad_google empty), Polar unchanged (3 sessions / 1 paid order / 1 key), so tracking is fine — the ads barely served.
- Diagnosis: ultra-long-tail phrase keywords (many "Low search volume"), $0.25 max CPC below first-page bid, narrow geo. Adjustments written in `ADS-TEST.md`: raise max CPC to $0.65 (budget stays $4/day), add broader phrase keywords to both ad groups ("skadis", "ikea skadis", "skadis pegboard", "3d print organizer", "kitchen drawer organizer", …), add retail/DIY negatives, import into Bing now ($2/day, utm_source=ad_bing), wait 3 days, target 100+ impressions / 15–25 clicks. Combined cap unchanged at $20 (not yet spent).
- GSC indexing email: audited all 8 sitemap URLs as Googlebot → 200, self-canonical, no noindex; robots/sitemap fine; missing paths real 404s. Only 404 found was `/favicon.ico` → added `site/favicon.ico` (build copies it). Asked operator for the exact GSC issue names (likely "Crawled/Discovered – currently not indexed" = normal for a new site).
- Untagged page views since last read: home 37→52, ideas 8→9, SKÅDIS 3→4, skadisfit 10→— (counter null = no change/value missing?); GitHub clones 157→269 (bots). No organic traction yet.

## Paid test prepped for Google Ads + Bing (2026-12-16)

- Operator wired up **Google Ads and Microsoft Advertising (Bing)**; Reddit Ads not set up. `business/ADS-TEST.md` rewritten for search: two ad groups (PrintFit, SkådisFit), 10–12 phrase keywords each, campaign negatives, char-verified RSA headlines/descriptions, sitelinks, tagged URLs (`utm_source=ad_google` → `ref_ad_google`, `utm_source=ad_bing` → `ref_ad_bing`), budgets ($4/day Google + $2/day Bing, or $3+$5 if Bing's minimum applies; **$20 hard cap combined**), kill rules and results log. Bing setup = import from Google Ads, then switch URLs to `utm_source=ad_bing`.
- `tools/metrics.mjs`: counter reads now paced (150 ms) with 429 back-off/retry (Abacus rate-limits bursts); REF_SOURCES includes ad_google, ad_bing, ad_microsoft, ad_reddit. No tagged visits yet; untagged page views since the webdriver filter: home 37, skadisfit 10, ideas 8, measure 5, SKÅDIS 3, print-settings 1 (mix of operator/real and one verification hit).
- GitHub repo traffic now shows 3 views (1 unique) and 157 clones (58 unique) — clones are almost certainly bots/mirrors; not a meaningful channel signal.

## Paid-test prep + SkådisFit canvas fix (2026-12-15T15:2xZ)

- Operator: no social/HN posting (r/functionalprint prohibits it); prefers paid ads. Wrote **business/ADS-TEST.md**: Reddit Ads phase 1 ($5/day × 4 days = $20 hard cap, objective Traffic, maker communities), Google Search phase 2 (only if phase 1 shows downloads), exact copy, tagged URLs (`utm_source=ad_reddit` / `ad_google`), kill rules, results log. $20 is planned, **not spent**.
- Created ad creatives (1200×628): `media/ads/ad-printfit-1200x628.png`, `media/ads/ad-skadisfit-1200x628.png` via `tools/make-ads.mjs`; preview capture `site/skadis-ad-preview.png`.
- **Bug found while making the ad:** the SkådisFit canvas (`#hookViewer`) had no CSS sizing rule (the drawer canvas uses `#viewer`), so the 3D scene was rendered at buffer size and clipped/shifted inside the frame. Added `#hookViewer { width:100%; height:100%; … }` in `src/skadis.css`; verified the shelf preview is now centred and complete in the ad and on the page.
- Counters are now automation-free (webdriver excluded) and utm-tagged; real organic PV today ≈ 0.

## Technical quality pass — measured with Lighthouse (2026-12-15T15:12Z)

GSC + Bing sitemaps verified/submitted by the operator; search data needs days–weeks. Used the wait to audit and fix what can be measured now.

**Lighthouse mobile baseline → after (live, simulated throttling; full JSON in `business/private/lighthouse/`):**

| Page | Perf | A11y | Best practices | SEO | TBT | LCP |
|---|---|---|---|---|---|---|
| Home | 67 → **92** | 96 → **100** | 100 → 100 | 100 → 100 | 3,990 ms → **360 ms** | 2.1 s → **1.0 s** |
| SkådisFit | 71 → **90** | 96 → **100** | 100 → 100 | 100 → 100 | 1,570 ms → **430 ms** | 2.1 s → **0.9 s** |
| Ideas guide | 100 → 100 | 95 → **100** | 100 → 100 | 100 → 100 | 0 ms | 0.9 s |

**Root causes found & fixed:**
- `viewer.js` rendered WebGL every animation frame even when idle → now **on-demand rendering** (only on controls change / resize / layout update), DPR capped at 1.5, shadow map 1024 (was 2048).
- One monolithic 800 KB IIFE bundle → **ESM code-splitting**: entry `app.js` 28 KB + JSCAD chunk 180 KB; three.js/viewer (570 KB) and the SkådisFit controller load as separate lazy chunks via dynamic import after the UI is ready. Script tags switched to `type="module"`.
- 29 color-contrast failures (light grays, orange link text) → darkened muted text to `#59637a`/`#5f697c` and accent-strong to `#b4470a`; 0 contrast failures now.

**Verified live:** PrintFit E2E 48/48 on the split build, SkådisFit shelf mode + preview loaded via lazy chunk, zero console/page errors. No user-visible regressions.

## Measurement gap closed — instrumentation + baseline (2026-12-15T14:54Z)

- Operator feedback: “focusing on features without measuring impact.” Correct — no analytics existed and no baseline had been taken. Paused feature work; built measurement.
- **Baseline audit:** GitHub repo traffic 0 views / 0 clones (14 d), 0 stars/forks/issues; Polar 3 checkout sessions (2 pre-activation opens + 1 succeeded), 1 paid order ($9.00 + $0.58 tax, founder test), 1 license key with 2 validations; site traffic previously unmeasured (≈ 0 known distribution; no social posting permitted).
- **Instrumentation deployed:** `src/analytics.js` (served as `assets/analytics.js`) increments anonymous, cookieless counters on abacus.jasoncameron.dev (namespace `printfit-app`) — page views per path on every page (app + guides) and key actions: drawer preset/ZIP/single/copy, Pro modal/buy-click/unlock, skådis preset/shelf-switch/hook-&-shelf downloads/copy. No cookies/IDs/referrer; skipped under Global Privacy Control. Privacy copy updated in homepage trust card, FAQ and README.
- **Reporting tool:** `tools/metrics.mjs` (site counters + Polar funnel via CLI + GitHub traffic; `--json`, `--record` → `business/private/metrics-log.csv`).
- **Verified live:** loading home/ideas/skadisfit and clicking single download, ZIP download, Pro modal, shelf mode, shelf download produced exactly the expected counter increments (1 each); zero errors. Those QA hits are the first entries in the counter log — noted as non-user traffic.
- **`business/METRICS.md` rewritten:** event dictionary, funnel definitions, baseline table, decision rules (no new feature/page without a metric + 7–14 days of data; gating threshold 20+ PV/day for 7 days), and the highest-value next measurement upgrade (Google Search Console / Bing Webmaster verification — needs a ~2-min operator step).
- Token cost of this step: ~$0.04 (cumulative $0.7361, 0.98% of $75).

## “Drawer organizer ideas” guide shipped (2026-12-15T14:49Z)

- New SEO guide: **https://printfit.app/guides/drawer-organizer-ideas.html** — 8 room-by-room layouts (Desk, Junk, Bathroom vanity, Nightstand, Kitchen utensils, Garage small parts, Cutlery tray, Charger & cable drawer). Every card shows the drawer size, grid, finished bin dimensions and a PLA filament estimate **computed directly from the generator** (e.g. Desk 520×420×75 3×2 → 172.3×209.2×73 mm bins, ≈1,105 g total; Garage 680×460×70 4×3 → ≈2,462 g).
- Each card has an **“Open this setup”** link with exact PrintFit query params (e.g. `/?w=680&d=460&h=70&c=4&r=3&wt=2&fl=1.6&dx=1&dy=1`) — verified: the Kitchen link opens PrintFit at 188.8×239.2×58.0 mm bins, 8 bins, ≈1,508 g.
- Advice sections: how to use a setup, how to choose a layout (grid, dividers, shorter bins, filament), links to the measuring/tolerance/print-settings guides; Article + BreadcrumbList + ItemList + FAQPage JSON-LD.
- Internal linking: guides hub now 5 items; homepage guides grid switched to **3 × 2** — 5 guides + an “All guides” card (6 cards, responsive 3/2/1); sitemap now 8 URLs; IndexNow HTTP 200 for ideas + hub + home; live pages 200, 8 idea cards shown.
- Verification: local headless Chrome — 8 cards, 8 setup links, Kitchen link opens correct preset, homepage 6 cards / 3 columns, hub 5 items, no overflow desktop/mobile, zero console errors.
- Token cost of this step: ~$0.03 (cumulative $0.6994, 0.93% of $75).

## SkådisFit Shelf mode shipped (2026-12-15T14:45Z)

- SkådisFit now generates **shelves as well as hooks**: a J-hook | Shelf type switch on https://printfit.app/skadisfit/.
- Shelf spec: width 24–200 mm, depth 30–160 mm, shelf top height 20–140 mm, floor 3–10 mm, front lip height 0–40 mm, lip thickness 3–8 mm, optional gusset brace up to 40 mm. Geometry: back plate + flat shelf + optional front lip + full-width gusset, with latch pegs placed near the top of the plate.
- Pegs are now computed by one helper for hooks and shelves: 1 peg under 47 mm, then one more every 40 mm — 2 pegs from 47 mm, 3 from 87 mm, 4 from 127 mm, 5 from 167 mm (max 5).
- Shelf presets: Small shelf (72 × 70 × 50), Wide shelf (152 × 100 × 60, 4 pegs), Display ledge (72 × 50 × 40, 28 mm lip). Mode-aware stats, print note, share URL (e.g. `?type=shelf&w=152&d=100&h=60&f=5&l=14&lt=5&b=16`), localStorage, filename `skadisfit-shelf-<w>x<d>x<h>mm-<n>peg.stl`.
- Page copy/SEO updated to “hooks and shelves” (title, meta, H1, JSON-LD, FAQ Q&A); homepage strip/FAQ/Pro modal + SKÅDIS guide + Polar product description (2,507 chars) updated; IndexNow HTTP 200.
- Verification: `tools/test-skadis.mjs` **70/70** (incl. shelf clamping, mounted/print bounding boxes, watertight STLs for default + all 3 shelf presets); live browser smoke on https://printfit.app/skadisfit/?type=shelf — shelf stats, wide-shelf preset 4 pegs, real STL download (12,284 bytes, 244 tris, consistent), mode-aware presets hidden correctly, no overflow, zero errors; homepage regression OK.
- Token cost of this step: ~$0.06 (cumulative $0.6657, 0.89% of $75).

## SKÅDIS pegboard guide shipped (2026-12-15T14:38Z)

- New SEO guide: **https://printfit.app/guides/skadis-pegboard-hooks-guide.html** — “IKEA SKÅDIS pegboard dimensions, hooks and print settings”: slot-pattern table + SVG lattice schematic (5 × 15 mm slots, 40 mm same-row pitch, 20 mm staggered rows, 5 mm board, 36 × 56 / 76 × 56 cm boards), latch-hook mounting steps, print settings table for hooks, SkådisFit presets, FAQ with FAQPage JSON-LD (+ Article, BreadcrumbList).
- Internal linking: guides hub now lists 4 guides; homepage guides grid expanded to 4 cards (responsive 4/2/1 columns); SkådisFit FAQ links to the guide and the board-size mention was corrected to 36 × 56 cm and 76 × 56 cm (visible text + JSON-LD).
- Sitemap updated (7 URLs), IndexNow HTTP 200 for the guide + hub + skadisfit + home; live pages 200; local HTML link checker: 8 files, 0 broken links; no console errors, no horizontal overflow.
- Token cost of this step: ~$0.02 (cumulative $0.6090, 0.81% of $75).

## SkådisFit shipped — https://printfit.app/skadisfit/ (2026-12-15T14:24Z)

- Second free generator in the PrintFit suite: custom **IKEA SKÅDIS pegboard hooks** (engine in `src/skadis/`, page in `site/skadisfit/`).
- Real board geometry taken from the operator's proven `parametric-skadis-flat-mount`: 5 × 15 mm slots, 40 mm same-row pitch, 20 mm staggered rows, 5 mm board; latch peg 4.4 mm wide, tab 7.5 mm + lip 5.5 mm through the slot, 0.4 mm clearance. Inputs: hook width, arm reach, arm thickness, tip rise, tip thickness, brace. Widths < 47 mm use one peg; 47 mm+ add a second peg 40 mm apart. STL is pre-rotated to lie flat on its side — support-free printing.
- UI/UX: live three.js mounted preview (three-quarter side view so the J-profile, brace and latch peg are visible), 4 presets (Keys hook, Cable hook, Headphones, Shelf bracket), stats (mounting, arm, print footprint, PLA estimate), notes, shareable URL, localStorage, copy link, mobile layout, FAQ + JSON-LD (WebApplication, BreadcrumbList, FAQPage), canonical/OG for `https://printfit.app/skadisfit/`.
- Homepage: topbar SkådisFit link, “SkådisFit is here” strip, FAQ answer updated, Pro-modal copy updated; sitemap + IndexNow (HTTP 200) for the new URL; Polar product description updated (2,506 chars, SkådisFit listed as live & free; old “upcoming” wording removed).
- Verification: `tools/test-skadis.mjs` 44/44 (spec sanity, clamps, presets, mounted/print bounding boxes, binary STL consistency, **watertight mesh for default + all presets**); live smoke on https://printfit.app/skadisfit/ (stats, preset change, STL download 5,284 bytes, mobile, zero page errors); PrintFit live regression 48/48.
- Build note: `assets/app.js` now dispatches on `body[data-tool]` and lazily initialises the SkådisFit controller on /skadisfit/; bundle grew ~13 KB raw (785 → 798 KB).
- Token cost of this phase: ~$0.09 (cumulative $0.5674, 0.76% of $75).

## Domain migration — live at https://printfit.app/ (2026-12-15T14:11Z)

- Operator bought `printfit.app` at Porkbun ($8.75 first year; WHOIS privacy confirmed via RDAP — no registrant entity shown; email forwarding `support@printfit.app → aaronbreckenridge@gmail.com` via Porkbun MX) and set the DNS records (apex A/AAAA → GitHub Pages, `www` CNAME → `breckenedge.github.io`).
- Migrated everything to the new root domain: `site/CNAME`, GitHub Pages custom domain, HTTPS enforcement, canonical/OG/Twitter/JSON-LD, sitemap, robots, guides, config.siteUrl, README and business docs, regenerated OG image, Polar checkout-link success (`https://printfit.app/?pro=success`) and return (`https://printfit.app/`) URLs, Polar product description (2,479 chars, old URL removed).
- HTTPS: Let's Encrypt cert `CN=printfit.app` valid 2026-12-15 → 2027-03-15; `https_enforced: true`; `www.printfit.app` → 301 → apex. (Cert provisioning only started after a custom-domain remove/re-add nudge; a final Pages build was re-run to clear the transient `errored` state.)
- Redirects: `https://www.breckenridge.dev/printfit/` → 301 → `https://printfit.app/`; `https://breckenedge.github.io/printfit/` → 301 → `http://printfit.app/`. Blog repo untouched.
- Verified live on https://printfit.app/: all routes/assets 200 (home, guides hub + 3 guides, app.js, CSS, fonts, OG image, favicon, robots, sitemap, sample STL, IndexNow key file); **48/48 headless E2E checks passed against production**; Pro modal Buy button opens the Polar checkout; bogus Polar key → friendly “wasn’t recognized” message; `?pro=success` auto-opens the unlock dialog; zero page errors. IndexNow resubmitted for host `printfit.app` → **HTTP 202**.
- Polar org profile updated by the operator (2026-12-15): website `https://printfit.app/`, support email `support@printfit.app` (forwards via Porkbun to `aaronbreckenridge@gmail.com`); org status `active`. Verified via CLI.

## Not done — requires a human or an account/payment instrument

1. ~~Connect a checkout~~ **DONE (human-created Polar product, wired by me):** product
   "PrintFit - DrawerFit License" at $9 one-time with a License keys benefit. Buy button opens
   `https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV`; Success URL
   `https://printfit.app/?pro=success` auto-opens the unlock dialog; Polar keys are validated
   against Polar's public endpoint (org `fe16d2ce-…`, benefit `ef8a43f0-…`). Verified: first
   order paid + emailed `PF-…` key validated by the live app.
2. ~~Dedicated domain~~ **DONE (2026-12-15):** operator bought `printfit.app` at Porkbun ($8.75 first year, WHOIS privacy, email forwarding `support@printfit.app → aaronbreckenridge@gmail.com`) and added the DNS records (apex A/AAAA → GitHub Pages, `www` CNAME → `breckenedge.github.io`). I migrated the site: `site/CNAME`, Pages custom domain, all URLs in app/SEO/sitemap/robots/guides/OG/README/docs, Polar checkout-link success/return URLs (`https://printfit.app/?pro=success` / `https://printfit.app/`) and product description. See [BUDGET.md](BUDGET.md).
3. **Community/social posting** — not permitted from the operator's social accounts (explicit instruction). The social copy in [MARKETING.md](MARKETING.md) is retained only in case that changes. Distribution is therefore organic search (guides + generator), IndexNow, GitHub, shareable setup URLs and sample STLs. No paid ads.
4. ~~First real sale / test purchase~~ **DONE** — first paid order + Polar-issued key validated by the live app (see above). Remaining: ongoing support and organic growth (next build: SkådisFit).
5. **Analytics** — intentionally not added at launch to keep the "no tracking" promise; plan
   in [METRICS.md](METRICS.md).

## Verification notes

- `npm test`: 33 drawer + 9 license + 70 SkådisFit checks passed, 0 failed.
- `node tools/check-mesh.mjs`: 7 fixed + 40 random bin configurations → 0 non-manifold edges,
  0 degenerate triangles, outward winding, signed volume matches CAD volume.
- `node tools/qa-functional.mjs`: 48 passed, 0 failed — covers live input updates, clamping,
  presets, Pro gating modal, invalid + valid license unlock, scoop material removal, stepped
  rows, ZIP contents (8 STLs + README + two height variants), single STL, view controls,
  share-URL reload with Pro, fresh-visitor Pro-param stripping, mobile layout and downloads,
  zero console/page errors.
- Manual visual QA via headless Chrome at 1440×1000 and 390×844: no horizontal overflow, no
  clipped UI, no missing fonts.
- Live site verified over HTTPS at `https://printfit.app/`: the full 48-check E2E suite passed against production (including real ZIP/STL downloads, Pro unlock, and mobile), with zero console errors.
- `npm audit`: 0 vulnerabilities (fflate bumped to 0.8.4).
- IndexNow submission accepted (HTTP 202 both for the old host and for `printfit.app`). The site now runs on its own domain `printfit.app` (Porkbun DNS → GitHub Pages, HTTPS enforced, Let's Encrypt cert valid to 2027-03-15; see domain migration above).

## Known limitations / honest notes

- Client-side Pro gating can be bypassed by a determined user (device-side license check).
  Accepted trade-off for a $9 static product; see risks in [PLAN.md](PLAN.md).
- Filament estimate assumes solid walls/floor (accurate for 1.6 mm walls printed with
  perimeters); it doesn't model infill percentage.
- Gridfinity baseplates are not supported; PrintFit bins are sized directly to the drawer.
- The "SkådisFit" generator is a roadmap item, not built yet.
- Pro private signing key lives only in `business/private/` (gitignored) — back it up.
