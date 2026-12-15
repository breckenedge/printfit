/*
 * PrintFit site configuration.
 * After creating a checkout link (Polar, Gumroad, Lemon Squeezy, …), paste it
 * into checkoutUrl and rebuild with `npm run build`. See business/PAYMENTS.md.
 */
export const CONFIG = {
  version: '0.1.0',
  siteUrl: 'https://www.breckenridge.dev/printfit/',
  repoUrl: 'https://github.com/breckenedge/printfit',
  // Paste your Polar checkout link here to enable one-click Pro purchases.
  checkoutUrl: '',
  // Polar IDs enable automatic validation of Polar-issued license keys
  // (customer-portal validate endpoint). Leave empty to use only PF1 keys.
  polarOrgId: '',
  polarBenefitId: '',
  proPrice: 9,
  earlyAccessIssueUrl:
    'https://github.com/breckenedge/printfit/issues/new?labels=early-access&title=Pro%20early%20access&body=Hi!%20I%27d%20like%20PrintFit%20Pro%20for%20my%20drawer%20project.%20(Optional%3A%20tell%20me%20what%20you%27re%20organizing.)',
}
