/*
 * PrintFit site configuration.
 * After creating a checkout link (Polar, Gumroad, Lemon Squeezy, …), paste it
 * into checkoutUrl and rebuild with `npm run build`. See business/PAYMENTS.md.
 */
export const CONFIG = {
  cloudApi: '', // Enable only after the same-site Worker and recovery email are verified.
  version: '0.1.0',
  siteUrl: 'https://printfit.app/',
  repoUrl: 'https://github.com/breckenedge/printfit',
  // Paste your Polar checkout link here to enable one-click Pro purchases.
  checkoutUrl: 'https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV',
  // Polar IDs enable automatic validation of Polar-issued license keys
  // (customer-portal validate endpoint). Leave empty to use only PF1 keys.
  polarOrgId: 'fe16d2ce-750f-4522-b941-a66db4d74e9a',
  polarBenefitId: 'ef8a43f0-baf1-42eb-a02c-bb34557c2c4a',
  proPrice: 9,
  earlyAccessIssueUrl:
    'https://github.com/breckenedge/printfit/issues/new?labels=early-access&title=Pro%20early%20access&body=Hi!%20I%27d%20like%20PrintFit%20Pro%20for%20my%20drawer%20project.%20(Optional%3A%20tell%20me%20what%20you%27re%20organizing.)',
}
