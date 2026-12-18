# PrintFit print-quality research notes

FDM best practices so **DrawerFit** and **SkådisFit** bins print cleanly, with no corner warping,
weak thin walls, broken overhangs, stringing on stepped rows, or lifting on big footprints.

Applies to the models the generators produce today (from `src/generator.js` / `src/skadis`):

| Feature | Current generator default |
|---|---|
| Wall thickness | **1.6 mm** (range 0.8–6) |
| Floor thickness | **1.2 mm** (range 0.6–8) |
| Corner radius | 5–8 mm (range 0–30) |
| Finger scoop | radius up to 16 mm, cut into the front lip |
| Stepped rows | optional `rowHeights` (front row lower than back) |

Every rule below lives in the **design of the model**, not in the user's slicer. The generator can
enforce these numbers so the default output just works. Where a print-setting causes the artifact,
notes are included for the user's slicer.

---

## 1. Corner warping on large, flat bins

**Guideline (design):** keep the base of each bin visually square but give the *corners of the
box (walls joined to floor)* radiused relief — **≥ 2 mm** on inner corners — and keep wall height
per bin moderate. Where a full bin would be huge, split it into front/back rows (higher bins nightly),
which shrinks every footprint and removes the largest continuous flat area.

**Guideline (slicer, what the user should do):**
- First/initial layer bed temp **60 °C for PLA**, and keep the chamber/lab free of drafts.
- Use a **brim of 5–8 mm** (or corner "mouse ears") when a bin base is larger than about **150×100 mm**.
- Slow the first layer to **~20 mm/s** so it welds to the plate.

**Why it prevents the artifact:** warping is the *part* shrinking as it cools faster than the build
plate. The free edges of a large flat base curl upward (a visible lifted corner) because the top of the
wall cools and shrinks more than the still-hot bottom. A larger radius at the corner reduces the sharp
stress concentration; a brim adds real contact area that anchors the base against that shrinkage;
hot bed keeps the base warm long enough to relax stresses.

**Sources:**
- Prusa, "Warping" (bed 60 °C PLA, brim/mouse ears): https://help.prusa3d.com/article/warping_2011
- GeckoTek, "Printing with PLA" (8–10 mm brim): https://www.geckotek.co/pages/printing-with-pla
- All3DP, "3D printing first-layer problems" (speed, clean plate): https://all3dp.com/2/3d-printing-first-layer-problems-how-to-make-it-perfect/

---

## 2. Thin-wall strength (1.2–1.8 mm walls)

**Guideline (design):** never let a wall/divider fall below an **integer number of 0.4 mm perimeters**.
For a 0.4 mm nozzle, that means walls should be a multiple of **0.4 mm**:
- 1.2 mm = **3 perimeters** (minimum for a bin wall that will see handling),
- 1.6 mm = **4 perimeters** (stronger, matches today's default),
- 2.0 mm = 5 perimeters (better for garage-scale bins / heavy contents).

Drop the per-latch model on a **0.6 mm nozzle** and the same rule becomes: walls a multiple of **0.6 mm**
(1.2, 1.8, 2.4 mm). The generator's wall clamp (`wall` between 0.8 and 6) is fine; just snap the *default*
to a perimeter multiple and warn if a user picks one that isn't.

**Why it prevents the artifact:** slicers build walls as whole perimeter loops. If the designed wall
thickness is *not* a clean count of the nozzle's line width, the slicer must either leave a thin gap or
beef up a random middle line — the classic result is a wall that is almost solid but has a visible,
weak seam line that splits and snaps. Making the wall an exact multiple of the extrusion width means every
inner line is a full, load-bearing perimeter and the wall is as strong as possible for its weight.

**Sources:**
- Prusa, "Modeling with 3D printing in mind" (wall = multiple of nozzle width, 1.2 mm ≈ 3 perimeters):
  https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135
- PrusaSlicer, "Layers and perimeters": https://help.prusa3d.com/article/layers-and-perimeters_1748
- University of Colorado ITLL, FDM Workshop FAQ (minimum feature size = nozzle width; thin walls ≈ 2 perimeters):
  https://itll-wiki.colorado.edu/bookstack/books/prototyping-workshops/page/3d-printing-workshop-faqs

---

## 3. Overhang / scoop and front-lip geometry

**Guideline (design):** keep every unsupported angle at **45° or less from vertical**. The finger
scoop and any front-lip chamfer should be no steeper than 45°. In practice a scoop cut *into* a face
is fine (its walls are mostly vertical); the risky spots are the **outside lip** where it juts forward,
and the **steps between row heights**.

- Gently chamfer or radius the leading edge of any lip that protrudes beyond the wall below it.
- If a top lip must overhang beyond ~10 mm, break it with an **≤ 45° chamfer** from the face instead of
  a flat 90° ledge.
- Keep the scoop depth ≤ about **40% of bin height** so its upper rim never reaches a flat, steep retract.

**Why it prevents the artifact:** FDM lays each layer on the one below. Beyond ~45° from vertical, new layers
don't have enough support under them, so the rim of a scoop or lip collapses into drooping, stringy blobs
or falls away. Shallow geometry means every layer still has maybe half its width supported, so edges come
out clean even without support material.

**Sources:**
- ADDMAN, Design for Additive Manufacturing guide, p.12 (45° unsupported rule + diagram):
  https://www.addmangroup.com/wp-content/uploads/2024/08/ADDMAN_DfAM-Guide2024.pdf
- Las Vegas–Clark County Library Maker Center manual, p.26 (overhang angle diagram):
  https://files.lasvegasnevada.gov/files/CLVMakerCenter-Manual.pdf

---

## 4. Stringing on stepped-row height changes

**Guideline (design):** where `rowHeights` changes between adjacent rows, keep the height **step ≥ 5 mm**
so the finish is a clean "staircase" of walls, and radius the top corner of the taller wall slightly
(`≥ 1 mm`). This is the exact place stringing shows up: a short travel move between two wall tops.

**Guideline (slicer, notes for the user's settings):**
- **Direct drive:** retraction distance **~0.5–2 mm** at **25–45 mm/s**.
- **Bowden:** retraction **~4–6 mm** at **40–60 mm/s**.
- Drop nozzle temp **5–10 °C** within the filament's range, and enable **wipe / avoid crossing perimeters**.

**Why it prevents the artifact:** stringing is hot plastic that oozes during travel moves, and the
generator's stepped rows force short hops from one wall top to the next — the densest travel-move pattern
in the model. Clean, non-pointy step corners give the nozzle nothing to drag a strand onto, and tuned
retraction re-draws the filament before each short hop so nothing can ooze. Current defaults: the wall,
then the stepped front row, both 45°-friendly.

**Sources:**
- Creality, "3D print stringing" (causes + direct-drive/bowden retraction starting points):
  https://www.creality.com/blog/3d-print-stringing
- Creality, "Most common 3D printing problems": https://www.creality.com/blog/most-common-3d-printing-problems

---

## 5. First-layer adhesion for big footprints

**Guideline (slicer, what the user should do):**
- **Level + Z-offset first:** the first layer must be gently squished, lines touching side-by-side.
- Clean the build plate (finger grease is the #1 adhesion killer).
- First layer **height 0.2 mm, speed 20–30 mm/s**, and a **brim 5–8 mm** for any bin base over
  ~150×100 mm so a large footprint doesn't let edges peel before the print crowns.
- Keep bed at 60 °C (PLA) / 70–80 °C (PETG). After it finishes, let the plate cool before prying.

**Why it prevents the artifact:** a big flat base is exactly where a slightly cool, dirty, or unlevel
bed lets the first layer lift. Once the first layer peels at an edge, the curl grows upward through the
whole print (warping + elephants-foot at the base). A well-squished first layer welds the footprint to the
plate; the brim multiplies contact area so stresses don't concentrate at a single edge.

**Sources:**
- All3DP, "3D printing first-layer problems" (leveling, Z-offset, dirty bed):
  https://all3dp.com/2/3d-printing-first-layer-problems-how-to-make-it-perfect/
- Creality, "3D printer first-layer problems": https://www.creality.com/blog/3d-printer-first-layer-problems
- Amiens Makerspace troubleshooting doc:
  https://doc.makerspace-amiens.fr/en/docs/how-to-guides/3d-printing-troubleshooting/

---

## Quick-reference cheat sheet

| Artifact | Design rule to build in | Slicer note for the user |
|---|---|---|
| Corner warping | Radius inner box corners ≥ 2 mm; split big footprints into rows | 60 °C bed, 5–8 mm brim, first layer ~20 mm/s |
| Thin weak walls | Wall thickness = 3–5 × nozzle width (1.2/1.6/2.0 mm @ 0.4 nozzle) | Tune perimeter count to full lines; no thin slivers |
| Overhang/scoop droop | All unsupported angles ≤ 45°; chamfer protruding lips | Supports not needed if angle ≤ 45° |
| Stringing on steps | Height steps ≥ 5 mm; radius step top corners | Retraction 0.5–2 direct / 4–6 bowden; wipe on; −5–10 °C |
| First-layer lift | Large flat bases need brim + hot clean bed | Level, Z-offset, clean plate, 20–30 mm/s first layer |

Verification status: researched via web search, sources named inline for every rule. No models or G-code
were produced in this pass — these are design + slicer guidelines for the generators to enforce.