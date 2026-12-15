# Payments playbook — turning on PrintFit Pro

**Polar toolkit state (2026-12-15, after running `setup-polar`):**
- Polar CLI v3.7.0 installed globally and signed in to **production** as org `printfit` (`fe16d2ce-750f-4522-b941-a66db4d74e9a`; `polar auth whoami --json`).
- Polar MCP server `polar` (production, `https://mcp.polar.sh/mcp/polar-mcp`) added to `~/.pi/agent/mcp.json` and OAuth-signed-in (`pi mcp list` → connected, 5 codemode tools: search, execute, search_docs, read_docs_page, feedback). Run `/reload` in an open pi session to pick up the tools.
- Product `PrintFit - DrawerFit License` (`099ae545-9e22-4f88-86f4-286e79f25f03`): description set via API to the 2,513-char copy (was empty); $9 USD one-time; public. Benefit `ef8a43f0-baf1-42eb-a02c-bb34557c2c4a` (license_keys): description trimmed to 37 chars (Polar's 42-char limit) and key prefix set to `PF`.
- Checkout link `72ee89cf-019b-4bff-97d5-db2b9cd64d22` (`https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV`): success URL `https://printfit.app/?pro=success`, return URL `https://printfit.app/`; product description updated with the new domain (2,479 chars).
- No Checkout/Customer Portal/Webhook server endpoints were added: DrawerFit is a static site with no backend or user accounts. It sells through the Polar-hosted checkout link and validates keys client-side against Polar's public validate endpoint, so there is no billing state to sync (setup-polar Steps 6–7: skip webhooks when nothing to sync). No secret/access token is shipped to the browser.
- **Onboarding done:** human submitted Polar onboarding (2026-12-15T03:02:04Z, including `_polar-challenge` TXT verification). Organization status is now **`active`** and the public checkout client reports `org_status: active` — payments are unblocked. Remaining verification: a real $9 purchase, then paste the Polar-emailed `PF…` key into Unlock Pro.

**Earlier status (2026-12-15):** Polar checkout is **live** — product "PrintFit - DrawerFit License", $9 one-time, with the License keys benefit enabled. The Buy button opens the Polar checkout, the Success URL auto-opens the unlock dialog, and Polar-issued keys are validated in the browser via Polar's public validate endpoint (org ID + benefit ID are configured in `src/config.js`). Offline PF1 keys remain as a fallback. A human test purchase is the only remaining verification step.

```
src/config.js   checkoutUrl: ''   ← paste your checkout link here
                then: npm run build && git commit -am "Enable checkout" && git push
```

When `checkoutUrl` is non-empty the modal automatically switches the buy button to
**"Get PrintFit Pro — $9 →"** and opens the link in a new tab. Nothing else changes.

---

## Recommended: Polar (merchant of record, no monthly fee, license keys built in)

Why: no monthly cost, handles global sales tax/VAT as merchant of record, supports one-time
products, and has a license-keys feature that can deliver a key by email on purchase.

1. Create a Polar account at https://polar.sh and connect a payout account (bank or Stripe
   Express) — required before you can receive money.
2. Create an organization (e.g. "PrintFit") and a **one-time purchase** product:
   - Name: `PrintFit Pro`
   - Price: `$9` USD (one-time)
   - Description: "Unlock stepped row heights, finger scoop, and a commercial-use license
     for the DrawerFit generator at printfit.app."
   - Add a benefit of type **License keys** (Polar can generate a key per order and email it
     to the buyer).
3. Copy the product's **checkout link** (Polar "Share checkout link").
4. Paste it into `src/config.js` → `checkoutUrl`. Run `npm run build` and push.
5. **Licensing (recommended — automatic):** add a **License keys** benefit to the product. The
   app now validates Polar-issued keys directly against Polar's public
   `POST /v1/customer-portal/license-keys/validate` endpoint (CORS is open; no secret needed).
   Put the Polar **Organization ID** and the license-key **Benefit ID** into `src/config.js`
   (`polarOrgId`, `polarBenefitId`) and rebuild. Buyers get their key by email automatically
   and unlock by pasting it into the dialog; the validated license is cached for offline use.
   The offline `PF1.…` path (manual signing with `tools/issue-license.mjs`) still works as a
   fallback. For the checkout's **Success URL** use
   `https://printfit.app/?pro=success` (auto-opens the unlock dialog) and for
   the **Return URL** use `https://printfit.app/`.
6. Test with a real purchase (Polar test mode or a 100%-off code) and confirm the key
   unlocks in the modal.

## Alternative: Gumroad (fastest to set up, 10% flat fee)

1. Create a Gumroad account, connect payouts, and add a digital product "PrintFit Pro",
   price $9, "pay what you want" off.
2. In the product content, include a short note: "After purchase, your unlock key will be
   emailed to you / reply to your receipt with the email you want the key for."
3. Copy the product URL into `src/config.js` → `checkoutUrl`; rebuild and push.
4. Fulfil each sale manually: `node tools/issue-license.mjs buyer@email` and send the key.
   (Gumroad's API + a webhook can automate this later.)

Lemon Squeezy is a similar merchant-of-record option with built-in license keys if you
prefer it; the integration is identical (paste checkout link).

## After a sale — issuing a Pro key

```bash
node tools/issue-license.mjs buyer@example.com            # → PF1.eyJ2Ijox….
node tools/issue-license.mjs buyer@example.com --note "Polar order 1234"
```

The key is `PF1.<payload>.<signature>` signed with ECDSA P-256 (SHA-256). The buyer pastes it
under **Unlock Pro → Already have a license key?**; the browser verifies it locally with the
public key in `src/license-public-key.js`. Works offline and on any static host. Save the
key somewhere (e.g., in the order record) so you can re-send it if the buyer loses it.

## Key management & security

- Private signing key: `business/private/license-private-key.json` — **gitignored**. Back it
  up somewhere safe (password manager). Anyone with it can mint Pro keys.
- If the key is lost: `node tools/generate-keys.mjs` creates a new pair and overwrites
  `src/license-public-key.js`; previously issued keys stop verifying. Only do this before
  real sales, or re-issue keys to existing buyers.
- Never ship the private key in `docs/` or `src/`; the build only bundles `src/`.
- The scheme is offline and non-revocable. That's a deliberate trade-off for a static site
  and a $9 product: honest friction, no license server to run.

## Pricing & policy suggestions

- **Price:** $9 one-time launch price. If conversion is strong, test $12–$15 later or add a
  $19 "Workshop" bundle when a second generator ships.
- **Refunds:** offer a no-questions 14-day refund — with a $9 product the goodwill and charge-
  back avoidance are worth more than the revenue. Honour it manually through the store.
- **Commercial license wording (included with Pro):** "Buyer may sell physical prints made
  from STL files generated by DrawerFit and use them in their business. Reselling or
  redistributing the STL files, the generator, or a license key is not permitted." Keep this
  on the product page.
- **Free tier promise:** the core DrawerFit generator stays free. Don't move existing free
  features behind Pro; only add new Pro features.

## Compliance & admin checklist (when revenue starts)

- [ ] Storefront terms + privacy policy pages (Polar/Gumroad provide checkout terms; add a
      short `/terms` + `/privacy` later if required by your store or jurisdiction).
- [ ] Keep a simple sales log (date, email, order id, key issued, refunds).
- [ ] Track revenue vs. the $75 credit in [BUDGET.md](BUDGET.md).
- [ ] Check whether your jurisdiction requires registering a business name once sales are
      consistent — not required to test the first few sales in most places.
