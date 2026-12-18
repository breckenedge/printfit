# PrintFit Learnings

A durable log of hard-won lessons from the PrintFit experiment, so the next run starts
from what we already know instead of repeating mistakes. Each entry records the mistake or
discovery, its root cause, the fix, and its verification status.

## Lessons

### 1. Unimported constant: `ReferenceError: BUCKET_DEFAULTS` (SkådisFit)

- **Discovery / mistake:** SkådisFit crashed at runtime with
  `ReferenceError: BUCKET_DEFAULTS is not defined`. The constant was used in
  `skadis/main.js` but was never imported.
- **Root cause:** `BUCKET_DEFAULTS` (and related bucket helpers) were declared in
  `generator.js` but not imported into `main.js`, so the reference hit an undefined global.
- **Fix:** Import every identifier you reference — add `BUCKET_DEFAULTS` and the bucket
  helper imports to `main.js` (fix commit `3351458`, then a docs rebuild `3d656ed`).
- **Rule:** always import every identifier you reference; never rely on a file you did not
  import.
- **Verified:** yes — the crash was reproduced before the fix and confirmed gone after the
  import + docs rebuild.

### 2. Source fixes only ship to the live site after `docs/` is rebuilt and committed

- **Discovery / mistake:** editing the source file (`src/…`) alone appears to do nothing on
  the live GitHub Pages site.
- **Root cause:** GitHub Pages serves the built bundle in `docs/`, not the `src/` source. A
  source change is invisible until the site is rebuilt into `docs/` and that build is
  committed and pushed.
- **Fix:** rebuild `docs/` from source and commit + push that build for the site to update.
  Editing source alone is not "deploying."
- **Verified:** yes — verified end-to-end that a rebuild + commit is what reaches the live
  site, not the source file.

### 3. GitHub Pages caches the old JS bundle (~10 min)

- **Discovery / mistake:** a "fixed" page can still show the old crash to a returning
  browser, even after a new build is pushed.
- **Root cause:** GitHub Pages / the browser cache can keep serving the old JS bundle for
  roughly 10 minutes.
- **Fix:** account for the cache when verifying — hard reload / cache-bust, and wait if a
  returning browser still shows stale JS.
- **Verified:** yes — a fix is only confirmed after a cache-busting reload, not on first
  check of a freshly pushed build.

### 4. Print-bed feature: generator auto-raises the grid so every bin fits the printer

- **Discovery / outcome:** commit `865dd9f` added print-bed handling — the generator
  auto-raises the grid so every generated bin fits the printer bed in X/Y/Z.
- **Root cause (design intent):** bins are sized to fill the drawer; without bed-aware
  layout the tallest or widest bin could overhang a standard printer bed.
- **Fix / feature:** the grid is automatically raised until all bins fit the configured
  printer bed dimensions (X/Y/Z), so the whole set prints without manual scaling.
- **Verified:** yes — commit `865dd9f` confirmed in history on `w/learnings-tracker`.