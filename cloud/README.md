# PrintFit Pro cloud saves

Opt-in feature for individual Polar buyers with the configured license benefit. A PF1 key still unlocks local Pro features. It cannot prove ownership of a Polar library. Identify projects by Polar customer ID, never by a browser-supplied identity. New sessions verify the purchase email with a single-use, browser-bound link. A session lasts 30 days. The API checks current benefits on verification and session initialization. An already open tab can continue until its session expires or is revoked.

## Local checks

Use Node 22.13+ with the repository dependencies installed. Run `npm run test:cloud` for SQLite and simulated provider checks. Run `npm run test:cloud:browser` with Chrome installed (set CHROME if needed) for a temporary in-memory build and a fresh Chrome profile. This checks recovery after removing cookies and site storage, autosaving and opening across editors. It does not test real mail, DNS, cross-origin cookies or D1.

## Deployment checklist

The [Deploy PrintFit API workflow](../.github/workflows/deploy-api.yml) tests, builds and publishes the API when the workflow or its inputs change on main. In the `github-pages` environment, set the GitHub Actions secret `CLOUDFLARE_API_TOKEN` to a token with Cloudflare Pages Edit permission scoped to the PrintFit account. Run the workflow manually on main to retry a deployment. GitHub Pages publishes the frontend separately. The manual API deployment in step 4 also works without GitHub Actions.

Keep `CONFIG.cloudApi` empty until release. Keep GitHub Pages, the existing checkout, Cloudflare nameservers and Porkbun mail forwarding. Use a dedicated Cloudflare Free account and a Resend Free workspace with overages disabled. Stop if a step requires a paid plan. Confirm the dashboard plan and usage before rollout. Exhaustion can interrupt saves or recovery. The application caps link emails at 90 per UTC day, plus per-address and per-IP limits. Other sending and receiving in the workspace can consume quota too.

1. Create D1 database `printfit-designs` and apply [schema.sql](schema.sql) once via the D1 console or Wrangler. Put the database UUID in [wrangler.toml](wrangler.toml). Deploy the cleanup Worker from this directory with `npx wrangler deploy`. It has no HTTP route or provider secrets. Check its daily trigger and database binding.
2. Create a [Pages Direct Upload project](https://developers.cloudflare.com/pages/get-started/direct-upload/) for the API. Check the production-only `DB` binding, `SITE` and `FROM` in [api/wrangler.toml](api/wrangler.toml). Use the same database UUID as the cleanup Worker. Keep preview deployments separate from production data and credentials.
3. Verify the sending subdomain `notify.printfit.app` in [Resend](https://resend.com/docs/dashboard/domains/introduction). Add only its requested subdomain records in Cloudflare DNS. Disable email link tracking. Add a sending-only key restricted to that domain as the encrypted Pages secret `RESEND_KEY`. Add an organization-scoped Polar token with customers:read as `POLAR_TOKEN`. Use the provider dashboards for secrets. Never put them into browser code, chat, logs or source control.
4. From the repository root run `npm run build:cloud`. Then run `npx wrangler pages deploy --project-name printfit-api --branch main` from `cloud/api/` so Wrangler loads the Pages configuration and uploads only `cloud/pages/`. Attach `api.printfit.app` in Pages before [configuring its CNAME in Cloudflare DNS](https://developers.cloudflare.com/pages/configuration/custom-domains/). Confirm the CNAME points to the assigned pages.dev hostname. Check HTTPS. The API must be same-site for the secure session cookie.
5. Test on an isolated staging hostname with a separate staging database, matching SITE, sandbox buyer and provider credentials. For Polar sandbox use its sandbox API host and matching organization and benefit IDs in the staging build. Check email delivery, expiry, sign-out, stale edits, recovery in a fresh browser and rejected access for a second buyer. Validate a production buyer with permission before advertising recovery. No purchase is necessary if a test entitlement exists.
6. Configure independent encrypted storage and a daily [D1 export](https://developers.cloudflare.com/d1/cli-commands/) of only the designs table. Example on a trusted host with an encrypted backup volume mounted in the current directory, from outside the repository, using a configured Cloudflare account and Wrangler CLI

   `npx wrangler d1 export printfit-designs --remote --table designs --output designs-YYYY-MM-DD.sql`

   Use a fresh filename each time. Restrict access, expire old copies, alert on missed exports and rehearse importing into a separate empty database. Never restore login sessions. D1 Time Travel is a second recovery option. No independent backup job or destination is provisioned by this repository.
7. Set `cloudApi` in [src/config.js](../src/config.js) to `https://api.printfit.app` and run `npm run build` before publishing the reviewed GitHub Pages build. To roll back the UI, clear the setting and rebuild. Preserve the database.

## Data and failure handling

Only named projects sync. Each stores a versioned settings snapshot up to 64 KiB. The library uses schematic grid previews. Models stay local. A shared URL opens a detached draft. Reopen a named project through My designs to resume cloud edits. The browser warns before leaving while changes are pending. Wait for Saved to cloud before clearing browser data. If edits conflict, save a copy. Deleted designs leave the library immediately and can be restored for 30 days. Expired records are purged daily. Backups can retain older copies under the chosen retention policy.
