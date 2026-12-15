# Budget & ledger — $75 credit

**Rule followed:** keep plenty of the $75 for marketing and registration/checkout costs. Use
free tiers for infrastructure. Spend nothing that isn't necessary to get the business live.

## Bottom line

| | USD |
|---|---|
| Credit available | **$75.00** |
| Spent so far | **$0.00** |
| Remaining / reserved | **$75.00** |
| Monthly recurring cost of the live business | **$0.00** |

**Why $0 was spent:** the execution environment had no payment instrument, card, or wallet
API I could use to transact, and none of the launch requirements actually needed money.
Hosting (GitHub Pages), TLS, the domain-subpath URL, the build toolchain, fonts, and the
libre software stack are all free. I deliberately did **not** fake a transaction or use the
model-provider credentials for anything outside this session. Everything that costs money is
queued below with exact prices so it can be executed the moment a human attaches a card.

## What the $0 stack includes

| Need | Solution used | Cost |
|---|---|---|
| Hosting + HTTPS + CDN | GitHub Pages (`docs/` on `main`) | $0 |
| Build + bundling | esbuild, JSCAD, three.js, fflate (MIT/Apache deps) | $0 |
| Fonts | Inter + Space Grotesk variable, self-hosted via Fontsource | $0 |
| 3D generation | Client-side JSCAD — no server/API | $0 |
| ZIP export | Client-side fflate | $0 |
| License issuing | Local ECDSA keypair + `tools/issue-license.mjs` | $0 |
| Email (launch) | GitHub Issues early-access + store receipts later | $0 |
| Analytics (launch) | None — privacy positioning; add later | $0 |
| Source hosting / CI-less deploy | GitHub repo, `npm run build` + push | $0 |

## Planned allocation of the $75 (when a payment method is attached)

| Priority | Item | Est. cost | Notes |
|---|---|---|---|
| 1 | `.app` domain: `printfit.app` | **$14/yr** | Confirmed available via RDAP on 2026-12-15. `.app` is HSTS-preloaded (HTTPS only), which GitHub Pages supports. Alternative: `drawerlab.app` (also available at check). |
| 2 | Storefront / merchant-of-record fees | **$0 upfront** | Polar (~4% + 40¢/sale) or Gumroad (10% flat) charge per sale, not monthly. Reserve $10 to cover the first sales' fees mentally, but it comes out of revenue. |
| 3 | Email forwarding / hello@ | **$0–$6/yr** | Registrar forwarding is often free; a private email mailbox is ~$6–$12/yr if wanted. GitHub Issues handles support at launch. |
| 4 | Launch marketing experiments | **$20** | Optional: small Reddit promoted posts ($5–$10) or a boosted maker-community post, only after organic launch copy is tested. Do not spend before organic feedback. |
| 5 | Buffer / contingency | **$35** | Refund reserve, renewal, or a second domain for a future generator (e.g. `skadisfit.app`). |
| | **Total allocated** | **$69–$75** | Keeps within the $75 credit. |

## Ledger

| Date (UTC) | Item | Type | Amount | Balance |
|---|---|---|---|---|
| 2026-12-15 | Starting credit | — | +$75.00 | $75.00 |
| 2026-12-15 | GitHub Pages, repo, build tooling, fonts, libraries | infrastructure | $0.00 | $75.00 |
| 2026-12-15 | IndexNow search submission | marketing | $0.00 | $75.00 |
| 2026-12-15 | **Closing balance** | | **$0.00 spent** | **$75.00** |

## How to execute the planned spend (human, ~5 minutes)

1. **Domain:** buy `printfit.app` at Cloudflare Registrar, Porkbun, or Namecheap (~$14). In
   GitHub → repo `printfit` → Settings → Pages → Custom domain, enter `printfit.app`. Create a
   `CNAME` file in `site/` containing `printfit.app` and rebuild; point DNS A/AAAA/ALIAS
   records at GitHub Pages. Then update `siteUrl` in `src/config.js` and the absolute URLs in
   `site/index.html` (canonical/OG/JSON-LD), `site/sitemap.xml`, and `site/robots.txt`; rebuild
   and push. Update the URL in business docs.
2. **Checkout:** follow [PAYMENTS.md](PAYMENTS.md) (~10 min, no upfront cost) and paste the
   checkout URL into `src/config.js` → rebuild.
3. **Optional email:** enable registrar forwarding `hello@printfit.app → your inbox`.
4. **Marketing:** only after the domain is live and the checkout button works, run the launch
   posts from [MARKETING.md](MARKETING.md).
5. Record every real transaction in the ledger above.
