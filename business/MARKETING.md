# Marketing kit — PrintFit / DrawerFit

**Positioning:** *Drawer organizers that fit to the millimetre — free in your browser.*
A maker tool, not an ad. Lead with the free utility; mention Pro only when relevant.

> **Channel decision (2026-12-15/16):** the operator will not post on social/HN (r/functionalprint
> prohibits this type of post) and prefers **paying for ads**. **Google Ads + Microsoft Advertising
> (Bing) Search** accounts are wired up; Reddit Ads is not being used. Launch checklist, keywords,
> RSA copy, negatives, budgets, tagged URLs and kill rules: [ADS-TEST.md](ADS-TEST.md) — **$20 hard cap combined**.
>
> **Distribution constraint (2026-12-15):** the operator does **not** permit posting from
their social accounts. The social/community launch copy below is kept only in case that
changes. Active channel = **organic search + product-led sharing + GitHub**, executed without
third-party accounts: SEO guides (live), IndexNow submission, sitemap, GitHub repo/topics,
shareable generator URLs, sample STLs. No paid ads: no payment instrument exists; the only
spendable balance is the OpenRouter credit, allocated to product/content tokens (see BUDGET.md).

### Done autonomously in growth phase 1
- [x] Guide hub + 3 SEO guides live: `/guides/`, `how-to-measure-a-drawer.html`,
      `drawer-organizer-tolerance-guide.html`, `best-3d-print-settings-drawer-organizers.html`.
- [x] Homepage guides section + internal links + Guides footer link.
- [x] “Try a sample STL” download on the homepage (`/samples/desk-drawer-bin-172x209x73mm.stl`).
- [x] Sitemap updated to 5 URLs; IndexNow POST accepted (HTTP 200).
- [x] Verified live: all new pages 200, no console errors, mobile layout clean.
- [x] **SkådisFit** live at https://printfit.app/skadisfit/ — free IKEA SKÅDIS **hook and shelf** generator (J-hook + Shelf modes, 1–5 latch pegs, presets) with its own landing/FAQ/JSON-LD page, linked from the homepage nav, promo strip and Pro modal; sitemap + IndexNow submitted.
- [x] **SKÅDIS pegboard guide** live at /guides/skadis-pegboard-hooks-guide.html (dimensions, latch hooks, print settings) — linked from guides hub, homepage 4-card grid, and SkådisFit FAQ; sitemap + IndexNow.
- [x] **Drawer organizer ideas** guide live at /guides/drawer-organizer-ideas.html — 8 verified preset layouts with computed filament estimates and “Open this setup” links; homepage guides grid now 3×2 (5 guides + All guides); sitemap 8 URLs; IndexNow.
- [ ] Next: more guides / presets only if search impressions justify them.

**Primary link:** https://printfit.app/
**Assets:** `site/og.png` (1200×630 share card), `media/screenshot.png`, `site/og-preview.png`,
`samples/*.stl` (ready-to-print examples).

---

## What was done automatically (already live)

- [x] GitHub repo `breckenedge/printfit` with README, screenshot, MIT license, topics,
      description, and a pre-filled early-access issue link.
- [x] GitHub Pages deployment at **`https://printfit.app/`** (HTTPS, free; dedicated domain bought at Porkbun with WHOIS privacy, email forwarding `support@printfit.app`; the `breckenedge.github.io/printfit/` URL 301-redirects there). Use the `https://printfit.app/` link everywhere.
- [x] SEO: title/description targeting "drawer organizer generator / custom 3D printed drawer
      organizer"; canonical; Open Graph + Twitter card with custom OG image; JSON-LD
      `WebApplication`; 8-item FAQ targeting real queries; semantic headings; sitemap.xml;
      robots.txt; 404 page.
- [x] IndexNow key file + submission to `api.indexnow.org` (Bing/Yandex and partners).
- [x] Shareable URL params on every setting (users can link exact setups in replies).
- [x] Presets named for real use cases; sample STLs for people who want to test-print first.

## What needs a human (accounts, karma, community rules)

These cannot be done from this environment because they need logged-in accounts with
community standing. Do them in this order after connecting checkout/domain:

1. **Show HN** (Tue–Thu, 8–10am ET is a good window). Post the free tool; be present in
   comments all day. Founders sharing a free, no-signup tool do well when the title is plain.
2. **Reddit** — read each subreddit's self-promotion rules first. Lead with the problem and
   the free tool; include a screenshot and a specific drawer you organized.
   - r/3Dprinting (use the weekly self-promo thread if required)
   - r/functionalprint (perfect-fit prints are core content)
   - r/3Dmodeling, r/3DPrintingTips, r/maker, r/OrganizationTips (non-printer audience: link
     the tool + offer to generate a set from their measurements)
   - r/HomeImprovement / r/declutter only if allowed — frame as free tool, not product.
3. **Printables / MakerWorld / Thingiverse** — publish 1–2 of the `samples/` bins as free
   models with a description linking to the generator ("want it in your drawer's exact
   size? generate it here"). These platforms have huge built-in search traffic.
4. **X/Twitter + Mastodon + Bluesky** with the OG card; short build-in-public thread:
   problem → 3D preview GIF → "free, no signup" → link → what I learned.
5. **Maker Discords / Facebook groups** — share only where self-promo is allowed; answer
   measuring/tolerance questions and link the tool when genuinely useful.
6. **Product Hunt** — optional; schedule once checkout is live and there are a few testimonials (a dedicated `printfit.app` domain would also help here).
7. **Local makerspaces / libraries with 3D printers** — a one-page printable flyer (QR code
   to the generator) could drive steady niche traffic.

---

## Ready-to-post launch copy

### Show HN

**Title:** Show HN: DrawerFit – free STL generator for drawer organizers that fit exactly

**Body:**
> I got tired of downloading drawer organizer STLs that were almost the right size, then
> rescaling them in the slicer and distorting the walls. So I built a browser-only generator:
> enter your drawer's inside width/depth/height, pick a grid, and it produces a full set of
> bins sized to fit, with optional dividers, rounded corners, and a ZIP with a print guide.
>
> Everything runs client-side (JSCAD for geometry, three.js for the preview) — no account,
> no uploads, no server. I also added a mesh-repair pass so the exported STLs are watertight
> rather than leaving the T-junctions you sometimes get from CSG booleans.
>
> Free, no signup: https://printfit.app/
>
> There's a $9 one-time Pro tier (stepped row heights + finger scoop + commercial-use
> license) that funds the next generators, but the core tool is fully usable for free.
> Would love feedback on tolerances/defaults and which generator to build next (Skådis
> pegboard is on the list).

### Reddit (r/functionalprint style)

**Title:** I made a free browser generator for drawers that fit to the millimetre

**Body:**
> I kept remixing organizer bins that didn't quite fit my drawers, so I built a tool that
> sizes the whole set from your drawer's inside measurements.
>
> - Enter inside W × D × H (mm), choose columns × rows
> - Wall/floor/corner radius, dividers across and deep
> - Live 3D preview; download one bin to test-fit or the whole set as a ZIP
> - All in the browser, no signup/upload, STLs are watertight (added a repair pass because CSG
>   booleans kept leaving T-junctions)
> - Presets for desk / kitchen / bathroom / garage; shareable URL for exact setups
>
> Free here: https://printfit.app/ (if links aren't allowed, it's
> "DrawerFit" — happy to DM it). Print one bin first to check your printer's fit — defaults
> are 1.5 mm between bins and 2 mm top clearance.
>
> Feedback welcome: what tolerance do you use for snug bins? Would a Skådis pegboard
> generator be useful next?

### X / Bluesky / Mastodon (single post)

> I built DrawerFit: measure your drawer → pick a grid → download print-ready STLs sized to
> fit to the millimetre.
>
> 3D preview, dividers, finger scoops, stepped rows, watertight STLs, ZIP export. All in your
> browser, free, no signup.
>
> https://printfit.app/ #3Dprinting #maker

### Short reply hook (for "how do I organize this drawer?" threads)

> If you have a 3D printer: DrawerFit (free, in-browser) sizes a full set of bins to your
> drawer's exact inside measurements and exports STLs. Measure inside W×D×H, pick a grid,
> print one to test-fit. [link]

---

## SEO plan

**SkådisFit keywords:** skadis hook generator · ikea skadis hook stl · custom skadis pegboard hooks · skadis shelf stl · skadis shelf generator · skadis shelf bracket stl · parametric skadis hook · skadis pegboard dimensions.

**Ideas guide keywords:** drawer organizer ideas · 3d printed drawer organizer ideas · diy drawer organizer 3d print · desk drawer organizer 3d print · junk drawer organizer stl · cutlery tray stl · garage small parts bins 3d print.

**Primary keywords (landing page):** custom drawer organizer 3D print · drawer organizer
generator · 3D printed drawer organizer · parametric drawer organizer · drawer dividers 3D
print STL · organizer bins generator.

**FAQ questions already on-page:** how to make a custom drawer organizer for 3D printing; how
to measure a drawer accurately; what gap/clearance to use; best print settings; filament
usage; is it free / commercial use; Gridfinity/Skådis compatibility; privacy.

**Content backlog (one page per 1–2 weeks; each links to the tool):**
1. "How to measure a drawer for 3D-printed organizers (with taper checklist)"
2. "DrawerFit tolerances: choosing the right gap for your printer"
3. "Best 3D printer settings for drawer organizers (PLA vs PETG)"
4. "10 drawers you can organize with one roll of filament" (gallery of generated sets)
5. "Skådis pegboard generator" launch page (when shipped — its own keyword cluster)
6. Compare/alternatives pages only if honest and useful ("Gridfinity vs fitted bins").

**Backlinks:** maker forums, Printables/MakerWorld model listings, GitHub, any blog/community
roundups that accept free tool submissions (e.g. "show HN" follow-ups, maker newsletters).

## Launch timeline

| Day | Action |
|---|---|
| 0 (live) | Repo + Pages + sitemap + IndexNow + OG card (done). Verify site & downloads. |
| 1–2 (human) | Connect checkout; optionally buy `printfit.app` as a dedicated domain; send an early-access note to any interested friends. |
| 2–4 | Publish 1–2 sample bins on Printables/MakerWorld with a link. Show HN. Reply to every comment. |
| 4–7 | Reddit posts (staggered, follow subreddit rules); X/Bluesky thread. |
| Week 2 | Review metrics; fix the top friction point; ship one SEO page. |
| Week 3–4 | Start SkådisFit if download numbers justify it; second community push with a new preset/gallery. |

## Messaging guardrails

- Always lead with **free** and **fits your drawer**, never with the price.
- Show, don't claim: screenshots/STLs/specific dimensions beat adjectives.
- Be honest about limits: it's not Gridfinity; tolerances vary by printer (print one first);
  Pro checkout may be "early access" until connected.
- Disclose that you built it. Never spam or post the same link across many subs in one day.
- Reply to feedback fast; shipping a requested tweak is the best marketing.
