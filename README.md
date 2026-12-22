# PrintFit · DrawerFit

**Custom-fit, 3D-printable drawer organizers, generated in your browser.**

[![Live site](https://img.shields.io/badge/live-printfit.app-f26a1b)](https://printfit.app/)
[![Tests](https://img.shields.io/badge/tests-33%20unit%20%C2%B7%2048%20e2e%20%C2%B7%20mesh%20checks-0f7a52)](#testing)
[![License](https://img.shields.io/badge/license-MIT-101827)](LICENSE)

![DrawerFit screenshot](media/screenshot.png)

DrawerFit turns a drawer's inside measurements into a set of print-ready STL bins.
Type in the width, depth, and height, choose a grid, and the generator sizes every bin to
fill the drawer — with walls, floors, dividers, rounded corners, finger scoops, and stepped
row heights. No CAD, no account, no uploads: the geometry is built in the browser and the
STL files never touch a server.

**Live:** https://printfit.app/

---

## What it does

- **Fit-first sizing** — bins are computed from the drawer's inside dimensions, grid gap,
  and top clearance. No rescaling in a slicer, no leftover gaps.
- **Live 3D preview** — orbit/zoom a three.js scene of the whole set as you tune it.
- **Print-friendly output** — binary STL, 0.4 mm-nozzle defaults (1.6 mm walls, 1.2 mm
  floors), optional internal dividers, rounded corners, per-row heights, finger scoops.
- **Watertight STLs** — JSCAD booleans can leave T-junctions; the export pipeline welds
  vertices and repairs boundary edges so every STL is a closed, outward-facing 2-manifold
  mesh (verified by `tools/check-mesh.mjs`).
- **One-click ZIP** — all bins plus a README with settings and print tips. Or grab a single
  bin to test-fit first.
- **Shareable setups** — every tweak is mirrored into the URL, so a link reopens the exact
  drawer. Settings also persist in `localStorage`.
- **Private by design** — static site, no backend, no accounts, no cookies or ad trackers, no
  fonts or JS from third-party CDNs. Anonymous aggregate counters (one cookieless ping per page
  view / key action, `src/analytics.js`; skipped under Global Privacy Control) are the only
  third-party request.
- **Presets** — desk drawer, kitchen drawer, bathroom vanity, garage bench, and a stepped
  rows showcase.
- **PrintFit Pro ($9 one-time)** — stepped row heights, finger scoop, and a commercial-use
  license, unlocked with an offline-verifiable license key. The core generator stays free.

### Also in this repo: SkådisFit

A second free generator in the same bundle: **[SkådisFit](https://printfit.app/skadisfit/)** makes
custom IKEA SKÅDIS pegboard **hooks and shelves**. It latches onto the real board pattern (5 × 15 mm
slots, 40 mm column pitch, 20 mm staggered rows, 5 mm board). J-hook mode takes width / arm reach /
arm thickness / tip rise / tip thickness / brace; Shelf mode takes width / depth / shelf height /
floor / front lip / brace. Latch pegs are added automatically every 40 mm of width (1 peg under
47 mm, up to 5 pegs at 167 mm+), and every STL is pre-rotated to print flat on its side with **no
supports**. Same machine as
DrawerFit: JSCAD geometry, watertight mesh repair, three.js mounted preview, shareable URL,
localStorage and presets. Tests: `tools/test-skadis.mjs`.

## How it works

```
drawer measurements ──► normalizeParams() ──► computeLayout()
                                                   │
                     buildLayoutGeometries() ◄─────┘   (JSCAD: rounded-rect extrusions,
                              │                         booleans, dividers, scoop)
                              ▼
             geometryToStl() ──► weld ──► T-junction repair ──► binary STL
                              │
              ┌───────────────┴────────────────┐
              ▼                                ▼
       three.js preview                ZIP / single-file download
```

- **Geometry:** [`@jscad/modeling`](https://github.com/jscad/OpenJSCAD.org) — rounded-rect
  outlines built point-by-point, extruded, subtracted/union'd.
- **Preview:** [`three.js`](https://threejs.org/) with flat-shaded lighting and shadows.
- **ZIP:** [`fflate`](https://github.com/101arrowz/fflate).
- **Build:** [`esbuild`](https://esbuild.github.io/) bundles into `docs/` as ESM with code splitting — the entry is ~28 KB, JSCAD is its own chunk, and the three.js viewer loads lazily after first paint.
- **Hosting:** GitHub Pages serving `docs/` at https://printfit.app/ (free, HTTPS; dedicated domain at Porkbun with WHOIS privacy and `support@printfit.app` forwarding; no server to maintain).

### Mesh repair

Boolean operations on curved coplanar faces can leave a vertex sitting in the middle of a
neighbouring polygon's edge (a T-junction). Slicers usually tolerate this, but it makes an
STL technically non-watertight. `buildMesh()` in [`src/generator.js`](src/generator.js):

1. triangulates every polygon and welds coincident vertices (spatial hash, 1 µm tolerance),
2. finds boundary edges (used by exactly one triangle),
3. splits any boundary edge that has other boundary vertices lying on it (up to 8 passes),
4. emits a fresh binary STL with computed facet normals.

`tools/check-mesh.mjs` asserts zero non-manifold edges, zero degenerate triangles, positive
signed volume, and agreement with the CAD volume across fixed and randomized parameter sets.

## Repository layout

```
src/
  generator.js   geometry engine + mesh repair + STL/stat helpers (pure JS, runs in Node)
  viewer.js      three.js preview scene
  skadis/        SkådisFit engine, viewer and page controller
  main.js        UI controller, URL/localStorage state, ZIP export, Pro modal
  license.js     offline ECDSA P-256 license verification
  analytics.js   anonymous cookieless counters (page views + key actions)
  config.js      site URL, checkout URL, Pro price
  styles.css     site styles (self-hosted fonts)
site/            static HTML (index, guides/, skadisfit/), favicon, robots.txt, sitemap.xml, OG template
docs/            built site — this is what GitHub Pages serves
samples/         ready-to-print example STLs
tools/           build/test/QA/media/license/key scripts
business/        business plan, budget, payments playbook, marketing kit, status log
```

## Development

Requires Node 20+ (built and tested on Node 22).

```bash
npm install
npm run build      # bundle to docs/
npm run serve      # http://localhost:4173
npm test           # geometry/layout unit tests
node tools/check-mesh.mjs       # watertightness + volume/orientation checks
node tools/test-skadis.mjs      # SkådisFit geometry + STL watertightness checks
node tools/qa-functional.mjs    # 48 headless-Chrome end-to-end checks (server must be running)
node tools/make-media.mjs       # regenerate OG image + README screenshot (server running)
node tools/make-samples.mjs     # regenerate sample STLs
node tools/usage.mjs            # OpenRouter token spend vs. the $75 budget (reads harness credential; key never printed)
node tools/metrics.mjs          # impact snapshot: site counters + Polar funnel + GitHub traffic (--json, --record)
node tools/submit-sitemap.mjs --check  # verify sitemap URLs use only https://printfit.app
```

Pushes that change `site/sitemap.xml` or `docs/sitemap.xml` on `main` run the
`Submit sitemap to Google` workflow, which validates the sitemap and submits
`https://printfit.app/sitemap.xml` to Google Search Console. To enable submission,
create a Google Cloud service account, invite its email as an owner of the
`https://printfit.app/` property in Search Console, and store its JSON key as the
repository secret `GSC_SERVICE_ACCOUNT_JSON`.

Headless QA scripts use the installed Chrome/Edge via `puppeteer-core` (dev dependency).

## PrintFit Pro & licensing

Pro is a one-time $9 purchase that unlocks **stepped row heights** (e.g. a low front row and
tall back row) and the **finger scoop**, plus a commercial-use license for the generated
files. Pro is gated in the UI; the free generator remains fully usable.

License keys are offline-verifiable:

```
PF1.<base64url(payload)>.<base64url(ECDSA-P256-SHA256 signature)>
payload = {"v":1,"sub":"buyer@example.com","plan":"pro","iat":...}
```

- The **public** key ships in [`src/license-public-key.js`](src/license-public-key.js).
- The **private** key lives in `business/private/` (gitignored — never commit it).
- Mint a key after a sale: `node tools/issue-license.mjs buyer@example.com`.
- Verification happens in `crypto.subtle` in the browser, so unlocking works on a static host
  with no license server.
- **Polar keys:** when `polarOrgId` (and optionally `polarBenefitId`) is set in
  `src/config.js`, non-`PF1.` keys are validated against Polar's public
  `customer-portal/license-keys/validate` endpoint. A validated Polar license is cached in
  `localStorage`, so Pro stays unlocked offline after the first check. If the buyer returns
  from checkout with `?pro=success`, the unlock dialog opens automatically with a prompt to
  paste the key from their receipt.

Checkout is not connected yet (no payment account was available at launch). The modal's
current CTA is an early-access request, and the purchase button switches to a real checkout
link as soon as `checkoutUrl` is set in `src/config.js`. See
[`business/PAYMENTS.md`](business/PAYMENTS.md) for the 10-minute setup.

## Roadmap

- Connect checkout (Polar / Gumroad / Lemon Squeezy) and automated key delivery.
- **SkådisFit Pro controls** — extra hook profiles, batch mode, and shelf/shelf-bracket generators.
- **DeskFit** — under-desk drawers and mountable holders.
- Multi-zone drawer layouts (mixed bin sizes in one drawer).
- Inch units and print-profile presets (nozzle-aware wall/floor suggestions).
- mm → 3MF export with per-object plates.

## License

Code is MIT licensed — see [LICENSE](LICENSE). The PrintFit name, logo, and site copy are
not part of the MIT grant. STL files you generate are yours for personal use; PrintFit Pro
includes a commercial-use license.
