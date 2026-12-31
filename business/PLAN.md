# PrintFit — Business Plan

**Launched:** 2026-12-15 (UTC) · **Operator:** breckenedge (GitHub) · **Stage:** live MVP, pre-revenue

---

## Operating decision · December 31, 2026

Keep the free generator available and Pro at **$9 once**. Leave ads off while
organic search develops. The [December report](STATUS.md) found ten Google
clicks to current pages and zero customer sales. Eight recorded Pro dialog
opens across all sources give little evidence about price sensitivity.

At the March 15 review, compare the latest 28 complete days with the previous
28. Separate current pages from retired URLs. Look for first exports, later
exports and paid orders alongside search clicks. If visits grow but exports
stay flat, investigate where people stop in the editor. If exporters repeatedly
reach the offer without buying, investigate Pro benefits and checkout friction
before testing price. Measure those steps by source before buying more traffic.

## 1. One-liner

**PrintFit** makes small, precise browser tools for makers. The drawer organizer generator
turns a drawer's inside measurements into a set of print-ready 3D-printable organizer bins
that fit to the millimetre — free, with no signup. A one-time **$9 Pro** license adds
advanced controls (stepped row heights, finger scoop) and a commercial-use license.

- **Live product:** https://printfit.app/ (GitHub Pages, dedicated domain at Porkbun, HTTPS)
- **Source:** https://github.com/breckenedge/printfit
- **Category:** consumer maker tools / digital goods (STL generators)
- **Business model:** freemium, one-time purchase, ~99% gross margin

---

## 2. The problem

3D printing has never been more accessible, but organizing a drawer still means one of:

1. **Buying a generic organizer** that almost fits, wastes space, or doesn't match the drawer's
   depth.
2. **Downloading a random STL** from Printables/MakerWorld/Thingiverse and rescaling it in a
   slicer — which distorts wall thickness, breaks the fit, and rarely fills the drawer.
3. **Learning CAD or OpenSCAD** to model a simple box, then iterating on tolerances.
4. **Using a parametric generator** that is a desktop app, an OpenSCAD script, a complicated
   Gridfinity system, or an ad-heavy site with limited controls.

The gap: a fast, beautiful, zero-install web tool that takes *my drawer's exact dimensions*
and gives me a complete, printable set in under two minutes.

## 3. Target customer

- **Primary:** 3D-printer owners (hobbyist and prosumer) organizing a home — desk drawers,
  kitchen utensils, bathroom vanities, garage parts bins. They have a printer, a tape
  measure, and a preference for "made for my space."
- **Secondary:** makers/small workshops who want reusable parts bins and would pay a small
  one-time fee for extra control and a commercial license.
- **Not initially:** Gridfinity power users building modular workshop systems (different
  standard; future adjacency), or enterprise buyers.

## 4. Why now / why this

- Entry-level printers (Bambu, Creality, Prusa) are mainstream and highly reliable; "print
  something useful for my house" is a top use case.
- Most competing tools are either free-but-clunky parametric scripts or paid STL files sold
  per-design on Etsy/Cults3D. A generator scales infinitely at zero marginal cost.
- The operator (Aaron Breckenridge) already publishes parametric OpenSCAD organizer models
  on GitHub, so this is a natural, credible extension with an existing maker audience.
- The entire product is static and client-side: $0 hosting, $0 COGS, no compliance surface
  for uploaded models, and a strong privacy story.

## 5. Product

### Free (PrintFit)
- Drawer inside width/depth/height, columns × rows, gap slider, presets.
- Bin style: wall, floor, corner radius, dividers across/deep.
- Live 3D preview (orbit, top view, reset), camera auto-fit.
- Stats: each bin's dimensions, grid size, filament estimate, drawer fill.
- Download one STL or a ZIP of the whole set with a print-guide README.
- Shareable URL, localStorage persistence, custom-fit sizing with clamping/guarding.
- Watertight binary STL output (T-junction repair).
- Presets: desk drawer, kitchen drawer, bathroom vanity, garage bench.

### Pro — $9 one-time (unlock with license key)
- Stepped row heights (low front row, tall back row).
- Finger scoop on the front wall.
- Commercial-use license for generated files (the STL files are yours in either tier for
  personal use).
- All future Pro features and generators (roadmap:
  DeskFit under-desk drawers, multi-zone layouts, 3MF export).

### Future (post-revenue)
- Bundled STL "done-for-you" packs for people who don't want to measure (sold through the
  same storefront).
- Affiliate revenue on filament/printers inside print-tips content (only after trust is
  established; never pay-to-rank).

## 6. Differentiation / moat

| Alternative | Weakness vs. PrintFit |
|---|---|
| Etsy / Cults3D STL files | Fixed sizes; per-file pricing; can't match my drawer |
| OpenSCAD scripts / parametric generators | Install toolchain or run desktop app; rougher UX; no shareable link |
| Gridfinity layouts | Requires a different baseplate ecosystem; heavier concept |
| Generic organizer models + slicer scale | Distorted walls, no fit math, never fills the drawer exactly |
| Free Tinkercad-style CAD | High effort; no automatic grid/fit/dividers; no ZIP |

Our edge: **fit-first math + a polished, instant web experience + watertight output + privacy**.
The shareable URL ("reopens this exact setup") is a built-in distribution loop for forums and
Reddit replies. The codebase is small and fast to extend into adjacent generators, building a
small suite moat ("tools that make things fit") rather than a single model.

## 7. Business model & unit economics

| Item | Value |
|---|---|
| Price | $9 one-time (USD) |
| Marginal cost per sale | ~$0.45–$0.90 in payment/MoR fees (Polar ~4%+40¢; Gumroad flat 10%) |
| Contribution margin | ~$8.10–$8.55 (~90–95%) |
| Annual planning estimate | About $12 to stay online. The [ledger](BUDGET.md) lists a $14.93 domain renewal estimate. |
| Break-even | Two annual sales contribute about $16.20–$17.10 after estimated fees, enough for either estimate. |
| Paid acquisition | At $0.41 per click, about 4.6% of clicks must convert before fees. The Reddit test produced no customer revenue. |

No subscription is planned at launch — the buyer intent is a one-time utility purchase and
subscriptions would add churn/support overhead. Future Pro+ tier for power features could be
tested once the free funnel is validated.

**Revenue scenarios (illustrative, not forecasts):**

| Monthly Pro sales | Monthly revenue | Monthly gross profit |
|---|---|---|
| 5 | $45 | ~$41 |
| 25 | $225 | ~$205 |
| 100 | $900 | ~$820 |

The driver is organic traffic from search/communities; a 1–2% conversion of downloaders to
Pro would be a healthy outcome.

## 8. Launch channels (historical)

Full launch copy and channel notes are in [MARKETING.md](MARKETING.md).

1. **SEO foundations (done):** keyword-targeted title/description, canonical, Open Graph +
   Twitter card with a custom 1200×630 image, JSON-LD `WebApplication`, FAQ content answering
   real queries, sitemap.xml, robots.txt, IndexNow submission to Bing/Yandex.
2. **Maker communities (human-gated):** Show HN, r/3Dprinting, r/functionalprint,
   r/3Dmodeling, Printables/MakerWorld "model" posts that link to the generator, Facebook
   maker groups. Post as a maker sharing a free tool, not as an ad. The hook is "measure your
   drawer, get a full set of STLs in 2 minutes."
3. **Content/SEO compounding:** publish short guides ("how to measure a drawer for 3D printed
   organizers", "best filament/settings for drawer organizers") on the same domain, linking
   into the tool. Each new generator targets its own keyword set.
4. **Built-in sharing:** presets and URL state make it easy to answer "what settings should I
   use?" with a link.
5. **Launch asset kit:** screenshot, OG card, sample STLs (`samples/`) for people who want to
   test-print before running the tool.

## 9. Launch milestones (historical)

**Done in this session (2026-12-15):**
- Idea, positioning, brand, and full product design.
- Built and verified the complete PrintFit product (33 unit tests, 48 E2E browser checks,
  mesh integrity across fixed + 40 random configs).
- Pro gating + offline ECDSA license system + key issuance tool.
- Deployed live on GitHub Pages at **https://printfit.app/** (dedicated domain at Porkbun, WHOIS privacy, support@printfit.app forwarding; the github.io URL 301-redirects there); SEO/meta/OG/sitemap/robots/guides in place; IndexNow submitted.
- Free infrastructure only; external spend $0. Token spend for the build + launch: **$0.154 of the $75 OpenRouter credit** (0.21%, checked via the key usage endpoint), $74.85 remaining (see [BUDGET.md](BUDGET.md)).
- Business plan, budget, payments playbook, marketing kit, metrics plan.

**First live sale (2026-12-15T03:03Z):** order paid ($9.00 + $0.58 tax), Polar license key (`PF-…`) issued and validated once by the live app → Pro unlocked. The product is fully operational end-to-end.

**Next 30 days (needs a human with payment/posting access):**
- Connect checkout + automated key delivery (10 minutes with [PAYMENTS.md](PAYMENTS.md)).
- ~~Buy `printfit.app`~~ **Done** — dedicated domain bought by the operator for $8.75 and the site migrated (all URLs/checkout links updated).
- Post launch threads/posts; respond to feedback.
- Add privacy-friendly analytics and set up a weekly metrics review.

**60–90 days:**
- 3–5 SEO content pages + 1–2 new generators.
- First 25–100 Pro sales; validate conversion and refund/support load.
- Consider a "Workshop Pack" bundle (multiple generators, one license) at $19.

## 10. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Low traffic without community posts | SEO foundations + shareable URLs + prepared launch kit; the tool is inherently "reply-worthy" in maker threads |
| Client-side Pro gating can be bypassed | Acceptable: low-cost digital good; license verification is honest friction, not DRM. Paid value (updates, commercial license, goodwill) is real |
| Store fees / payment setup friction | Polar/Gumroad as merchant of record; no monthly fee; checkout URL is one config line |
| Support burden ("my print doesn't fit") | Clear default tolerances, "print one bin first" tip in UI/README, FAQ, calibration guidance; Pro pricing keeps support affordable |
| JSCAD/three.js output quality issues | Automated mesh-integrity checks in `tools/check-mesh.mjs`; T-junction repair implemented |
| Copycats | Execution speed and distribution matter more than secrecy; keep shipping adjacent generators and building the PrintFit brand |
| Promise creep on roadmap | The only paid promises today are the two implemented Pro features + commercial license; roadmap items are explicitly "future" |

## 11. KPIs

Track first-export browsers, repeat exports in mature cohorts and paid customer
orders. Use [METRICS.md](METRICS.md) to interpret missing counts and keep
format-specific downloads separate from unique browsers.
