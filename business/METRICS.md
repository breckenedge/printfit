# Metrics — how PrintFit measures impact

**Rewritten 2026-12-15T14:54Z after the gap was called out:** until this point the business
shipped features and pages with no instrumentation and no baseline. That stops here.

## Baseline at instrumentation time (2026-12-15T14:53Z)

| Signal | Value | Source | Notes |
|---|---|---|---|
| Site page views | **not measured before 14:54Z** | — | No analytics existed until this change |
| GitHub repo traffic (14 days) | **0 views · 0 clones** | GitHub traffic API | Not a proxy for site traffic, but shows no repo-driven discovery |
| Polar checkout sessions | 3 created · **1 succeeded** | Polar CLI | The 2 `open` sessions (02:14Z, 02:19Z) predate payments being enabled — **not** real abandonment |
| Paid orders | **1** (founder test purchase) | Polar CLI | $9.00 subtotal + $0.58 tax = $9.58; not organic demand |
| License keys / validations | 1 granted · 2 validations | Polar CLI | validations at 03:04Z and 14:42Z |
| GitHub stars / forks / issues | 0 / 0 / 0 | GitHub API | |

**Honest read:** distribution is effectively zero right now (no launch posts permitted, site
is hours old and not yet indexed). The first counter read (14:54Z) contains **only our own QA
hits** (home 1, skadisfit 1, ideas guide 1, ZIP 1, single 1, pro modal 1, shelf switch 1, shelf
download 1). Any conversion rate calculated today is noise. The priority is demand and
measurement, not more features.

## Purchase funnel audit, December 22, 2026

The Polar checkout at **2026-12-22T14:21:59Z** was a QA session. Exclude it from customer and abandonment analysis. Raw checkout totals include tests.

The report maps readable source names to the original counters. For example, `ref_ad_reddit` reports only `ref__adreddit` (68 tagged loads at audit time). Sources are lowercase alphanumerics truncated to 20 characters. Punctuation variants share a counter. Never sum aliases or backfill the baseline.

Before this change, dialog views included checkout returns and license management. A return URL is unverified. Only paid orders measure purchases, and a key can be activated on multiple browsers.

## What is measured now

All site events go through `window.__pfTrack(name)` → `src/analytics.js` → aggregate counters
at `abacus.jasoncameron.dev` (namespace `printfit-app`). Analytics requests use no cookies, stable identifiers or referrer; skipped when `navigator.globalPrivacyControl === true` or the browser reports webdriver; failures are silent. Anonymous project retention stores timestamps and flags locally, not in the counter service.

| Category | Counter keys | Trigger |
|---|---|---|
| Page views | `pv_home`, `pv_skadisfit`, `pv_guides`, `pv_guides-<slug>` | one per page load (`analytics.js`, every page incl. guides) |
| DrawerFit actions | `ev_drawer_preset`, `ev_drawer_zip`, `ev_drawer_single`, `ev_drawer_vase`, `ev_drawer_open_bambu`, `ev_drawer_open_prusa`, `ev_drawer_open_orca`, `ev_drawer_split`, `ev_laser_zip`, `ev_drawer_copylink` | preset click, ZIP/STL/3MF/split/laser download, copy link |
| Pro funnel (client) | `ev_pro_modal`, `ev_pro_buy_click`, `ev_pro_unlock` | Offer viewed, checkout button clicked, valid license applied |
| Checkout return | `ev_pro_return` | Success URL loaded, including reloads and already active browsers |
| SkådisFit actions | `ev_skadisfit_preset`, `ev_skadisfit_shelf_switch`, `ev_skadisfit_download_hook`, `ev_skadisfit_download_shelf`, `ev_skadisfit_download_bucket`, `ev_skadisfit_copylink` | preset, type switch, hook/shelf/bucket STL downloads, copy link |
| Money/funnel truth | checkouts created/succeeded, paid orders, revenue, tax, license keys granted, validations | Polar CLI (`polar checkouts/orders/license_keys list --json`) |
| Repo discovery | views, clones (14 d) | GitHub traffic API via `gh` |

**Known limits:** the counter is a no-signup hobby service (no account/card was available, so
GoatCounter/Plausible/Cloudflare Analytics couldn't be adopted unilaterally) — treat it as
directional. Ad-blockers and GPC visitors aren't counted, and QA/browser tests inflate counts
slightly. Swap to GoatCounter (free) or similar when the operator can create the account: the
event hooks (`__pfTrack`) stay the same, only `analytics.js` changes.

## How to read it

```bash
node tools/metrics.mjs            # human-readable snapshot (site counters + Polar + GitHub)
node tools/metrics.mjs --record   # also appends a row to business/private/metrics-log.csv
node tools/metrics.mjs --json     # machine-readable
```

**Funnel:**
`page views → tool engagement (presets) → output (STL/ZIP download) → Pro interest (modal) →
buy click → Polar checkout succeeded → paid order → license validated`

Useful ratios (only meaningful once PV is in the dozens+):
- **Output actions per load** = all supported export actions ÷ total PV for comparable time windows. This is not the share of visitors exporting: a single browser can export repeatedly. If any required counter is unavailable, show an incomplete subtotal rather than interpreting it as zero.
- **Pro interest** = `ev_pro_modal` ÷ PV; **Purchase intent** = `ev_pro_buy_click` ÷ `ev_pro_modal`
- **Checkout completion** = checkouts succeeded ÷ checkouts created (Polar)
- **Per-page value** = `pv_<page>` and whether that page drives tool opens/downloads

## Decision rules (so features stop running ahead of evidence)

1. **No new feature or page without a defined success metric and at least 7–14 days of data
   on the previous batch** — unless it fixes a bug or a broken funnel step.
2. **The bottleneck is demand.** With single-digit page views per day, the constraint is
   traffic and discovery. New features cannot fix that. In-scope work: indexing, titles/meta
   for real queries, conversion of existing pages, and anything the data flags.
3. **Per page:** 0 PV after 14 days indexed → improve intent/title or demote from nav; PV but
   no tool click → rewrite the CTA; strong PV → expand that topic.
4. **Per funnel step:** `ev_drawer_zip` stays 0 while PV > 0 → check instrumentation/tool
   errors first; `ev_pro_modal` > 0 with `ev_pro_buy_click` = 0 → modal/pricing/trust problem;
   buy clicks > orders → Polar checkout friction.
5. **Gate for more building:** 20+ organic page views/day for 7 consecutive days. Until then,
   the growth levers are operator-side (free launch posts, a Google Search Console property,
   optional small ads test) or waiting on indexing.
6. **Weekly ritual (10 min):** `node tools/metrics.mjs --record`; review PV, output rate,
   Pro-click rate, orders; write one decision; do one thing.

## Technical quality metrics (Lighthouse, mobile, live)

Run after any UI/JS change that touches shared code; save JSONs to `business/private/lighthouse/`.

| Page | Date | Perf | A11y | BP | SEO | TBT | LCP |
|---|---|---|---|---|---|---|---|
| Home | 2026-12-15 baseline | 67 | 96 | 100 | 100 | 3,990 ms | 2.1 s |
| Home | 2026-12-15 after perf/a11y pass | **92** | **100** | 100 | 100 | **360 ms** | **1.0 s** |
| SkådisFit | baseline | 71 | 96 | 100 | 100 | 1,570 ms | 2.1 s |
| SkådisFit | after | **90** | **100** | 100 | 100 | **430 ms** | **0.9 s** |
| Ideas guide | baseline | 100 | 95 | 100 | 100 | 0 ms | 0.9 s |
| Ideas guide | after | 100 | **100** | 100 | 100 | 0 ms | 0.9 s |

**Rule:** a PR that drops Home or SkådisFit Performance below 90 or Accessibility below 100 is
not shipped until fixed. Re-run Lighthouse + the 48-check E2E suite after bundle/viewer changes.

## Highest-value measurement upgrade (needs ~2 min from the operator)

**Google Search Console + Bing Webmaster Tools** (free): shows the queries that actually
surface each page, impressions, CTR, and indexing status — data no on-page counter can give.
Verification is either a DNS TXT record at Porkbun or a small HTML file in `docs/` (I can add
the file if given the verification token). No code changes otherwise.

## What this file will not do

- Claim impact from ship counts. Progress = measured behavior: page views → downloads →
  Pro interest → paid orders.
- Cite conversion rates from < ~100 visits or from counters that include QA hits.

## DrawerFit Pro interest

Run `node tools/metrics.mjs` for the table or add `--json` for `pro_interest`.
These are cumulative actions by free browsers. They cannot identify people, link
actions into sessions, or establish conversion rates. Compare snapshots over
the same period. The new counters start at rollout. They are separate from
`events`, `ev_total` and the existing `--record` CSVs.

- `entries.header` counts clicks on the header Pro button, even during a preview.
- `entries.download` counts one Unlock Pro to download click or equivalent
  gated export with at least one applicable option. This measures intent,
  including designs that may still need fixes before export.
- `entries.remove` counts one Remove Pro options action. It says nothing
  about whether a free download followed.

Each entry uses `ev_pro_<entry>`. Each `features.<feature>` row has `try`,
`download` and `remove` counts from `ev_pro_<action>_<feature>`. A gated
attempt or explicit removal counts once in every applicable row using the
preview immediately before the action. Rows overlap. Use the entry totals
for action volume. Repeated deliberate attempts count separately.

| Feature | When it counts in the normalized preview |
| --- | --- |
| split | Split is enabled for printing and the grid exceeds bed fit. This follows the export gate, including rotated parts or split planning errors. |
| lightweight | Lightweight printing is active. It suppresses split. |
| scoop | Finger scoops are enabled. |
| rows | The layout retains row overrides after checking row count and uniform height. |
| heights | At least one custom bin height differs from its row after adjustments. |
| color | Print mode has a non-default color. |

A try requires a direct inactive-to-active change from the relevant toggle,
committed color or bin height edit, or the Stepped rows preset for rows only.
Its automatic scoop does not count as a try. Fine tuning while active, adding
more custom heights, restoring settings, loading links, undo, rerenders and
indirect changes such as resizing a drawer never generate tries. An option
already present can still count at download or removal. Switching it off
manually does not count as Remove Pro options. Enabling it again can count
another try. A split toggle on a fitting layout does not count, even if a
later resize makes the option applicable.

Activation returns and already unlocked users generate no interest events.
The legacy modal total is independent. Only fixed keys are sent for interest,
with credentials and referrers omitted. GPC, webdriver, blockers, network
failures and counter rate limits can cause undercounts. Reads retry HTTP 429
twice and show unavailable values as a dash or JSON null. Individual writes
can fail independently, so totals need not reconcile exactly.


## Export coverage and project retention

The report's `export_actions` section includes all eleven supported export counters (standard
DrawerFit ZIP and STL, vase 3MF, direct Bambu/Prusa/Orca 3MF, split ZIP, laser ZIP,
and SkådisFit hook/shelf/bucket STL). It presents a full total only when all counters
are available, otherwise a known subtotal and missing keys. These count export actions
initiated by the app, not files, unique browsers, successful physical prints or attributed ad conversions.
`ev_total` and the existing funnel CSV preserve their prior definitions and columns.
`--record` now also writes `business/private/export-actions.csv`.

Project retention starts when a measured browser first exports. Only milestone flags and
timestamps are persisted locally, without creating or sending a stable identifier. The counter
keys contain only the Monday UTC of first export (e.g. `ret_20261221_first`)
and one of three milestones:

- `first`: first measured export in this browser/origin.
- `return7`: one return within 7 elapsed days of that export, after at least
  30 minutes without a measured page load or tracked action. This is an approximation of a new visit.
- `repeat30`: one export in a later measured session within 30 elapsed days of the first export.
  Repeated exports within the first session do not count.

Only aggregate cohort keys are transmitted. With Global Privacy Control, webdriver, or
unavailable local storage, no retention counters are emitted. The existing page/action analytics
continue with their existing privacy rules. After expiration, the next eligible activity compacts
the local timestamps to a non-identifying completion marker. A new browser, cleared storage,
different device or origin can enroll separately; simultaneous tabs can race and failed counter
writes/blockers can cause missing or inconsistent counts. This measures browser-local milestones,
not unique people or distinct saved projects. No historical cohort data is reconstructed.

The human and JSON report include the latest 12 weekly cohorts, beginning with the week of
December 21, 2026. Rates use first exports from the same cohort as denominator; 7-day and 30-day
rates remain pending until the entire week has had the corresponding observation window.
Unavailable or inconsistent counters and zero denominators yield no rate rather than zero.
`--record` also writes a separate `business/private/retention-cohorts.csv` snapshot log.
Use fully observed cohorts for decisions and keep actual paid orders (excluding QA/founder tests),
accepted print quotes, and advertising data separate.
