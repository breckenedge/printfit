# Metrics — what to measure and how

No analytics are installed (privacy is part of the pitch). Add a lightweight, privacy-friendly
counter only when there is traffic to measure — or read GitHub Pages/Cloudflare logs if the
site moves behind Cloudflare.

## Recommended setup (pick one, ~10 minutes)

- **GoatCounter** (free for non-commercial, ~$5/mo for commercial): one tiny script, no
  cookies, public dashboard. Paste the script tag before `</body>` in `site/index.html`,
  rebuild.
- **Plausible / Fathom** (paid, ~$9+/mo): cookieless, simple; same integration.
- **Cloudflare Web Analytics** (free) if the domain is later proxied through Cloudflare.

Do **not** add Google Analytics; it undermines the "no tracking" claim in the FAQ. If you ever
do, update the FAQ first.

## Events to instrument (data-* attributes or small `track()` wrapper in `src/main.js`)

| Event | Fires when | Why |
|---|---|---|
| `pageview` | load | total traffic; source via referrer |
| `generate` | first successful `runUpdate` | JS works / tool actually loads |
| `download_single` | "Download 1 bin" clicked | test-fit intent |
| `download_zip` | "Download all N bins" clicked | **North Star** — real outcome |
| `preset_select` | preset chip clicked | which use cases resonate |
| `pro_modal_open` | Pro modal opened (button or locked control) | interest in Pro |
| `pro_early_access_click` | early-access CTA clicked (pre-checkout) | purchase intent before payments |
| `pro_purchase` | store webhook / manual log | revenue |
| `pro_unlock` | valid license applied (fire to store only if privacy-safe) | activation |
| `share_copy` | Copy link clicked | virality loop |

Without analytics, one can still use the GoatCounter "events" feature or simply append a
harmless query param? No — prefer a real counter when it's time. Until then, the GitHub
issue responses and store sales are the only data.

## North Star and targets

**North Star: weekly ZIP downloads** — people leaving with a full set of bins.

| Horizon | Weekly ZIP downloads | Monthly Pro sales | Notes |
|---|---|---|---|
| Launch month | 50–150 | 0–5 | mostly community traffic |
| Month 2–3 | 200–600 | 5–25 | SEO pages indexed, Printables/MakerWorld links live |
| Month 6 | 800–2,000 | 20–60 | one additional generator shipped |

Conversion assumptions to validate: 1–2% of ZIP downloaders buy Pro when the modal shows a
clear value prop and checkout works.

## Weekly review (10 minutes, same day each week)

1. Traffic: visitors, sources (HN/Reddit/search/GitHub), top landing pages.
2. Funnel: pageviews → generate → download_single → download_zip → pro_modal_open → purchase.
3. Conversion rate = purchases / ZIP downloads; refunds; revenue vs. budget ledger.
4. Qualitative: GitHub issues, emails, Reddit comments — what did people ask for? Add the top
   request to the roadmap or FAQ.
5. Pick one change for next week (copy, default, preset, or content page). Write it down.

## Things worth watching that aren't in analytics

- **GitHub stars/forks/issues** — proxy for developer/maker interest; quick feedback channel.
- **Store search terms / refund notes** — what buyers expected.
- **Printer-specific fit reports** — if "too tight"/"too loose" repeats for a printer model,
  add a print-profile preset (e.g., "Bambu P1S snug fit") to the sidebar. That's both
  support and a Pro/free feature idea.
- **Generator demand** — if Skådis questions dominate, ship SkådisFit next.

## Privacy promise

Whatever tool is added must stay consistent with the site: no personal data, no accounts, no
file uploads, no cross-site tracking, no ads that read page content. The STL geometry keeps
running locally in the browser.
