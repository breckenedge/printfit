# Polar product setup — copy & paste

## Product name
PrintFit Pro — DrawerFit license

## Tagline / short description (if asked)
Stepped rows, finger scoops and a commercial-use license for the DrawerFit 3D-printable drawer organizer generator. One-time $9, no subscription.

## Price
$9.00 USD · one-time purchase (no subscription, no PWYW)

## Product description (2,517 characters — paste from `business/polar-description.txt`, under Polar's 3,000 limit)

DrawerFit turns your drawer's inside measurements into a set of 3D-printable organizer bins that fit to the millimetre. Enter width, depth and height, choose a grid, preview the set in 3D, and download print-ready STL files. Everything runs in your browser — no CAD, no account, no uploads. The core generator is free forever at https://www.breckenridge.dev/printfit/

PrintFit Pro is a one-time $9 upgrade for makers who want more control over their organizers and a commercial-use license.

WHAT YOU GET WITH PRO
• Stepped row heights — give each row its own height (for example a low 50 mm front row and a tall 88 mm back row) so everything stays visible and easy to grab. Bins in each row are generated at that row's height.
• Finger scoop — adds a curved notch to the front wall of every bin, perfect for scooping screws, clips, cutlery and stationery.
• Commercial-use license — sell the organizers you print, or use them in your workshop or business. The free tier is for personal use.
• Every future Pro feature and generator — including the upcoming SkådisFit IKEA Skådis pegboard generator and new DrawerFit controls. One payment, no subscription.

WHAT STAYS FREE
The DrawerFit core generator stays free: custom-fit bin sizing, columns and rows, dividers, wall/floor/corner radius controls, live 3D preview, presets, shareable setup links, and unlimited STL and ZIP downloads.

HOW TO UNLOCK
1. Buy PrintFit Pro here.
2. Your personal license key (it starts with "PF1.") is emailed to the address on your receipt, usually within a few hours and at most 24 hours.
3. Open https://www.breckenridge.dev/printfit/ and click "Unlock Pro". Paste your key under "Already have a license key?" and press Unlock. Pro activates instantly in that browser; the same key works on your other computers too.
The key is verified locally in your browser — no account, no server, no tracking.

OUTPUT QUALITY
STLs are exported as watertight, outward-facing binary files. A built-in mesh-repair pass removes the T-junctions that boolean operations leave behind, so the files slice cleanly. Defaults are tuned for a 0.4 mm nozzle: 1.6 mm walls, 1.2 mm floors, 1.5 mm gaps and 2 mm top clearance.

GOOD TO KNOW
• Works in any modern desktop or mobile browser; nothing to install.
• Your measurements never leave your device.
• 14-day no-questions-asked refund — just reply to your receipt.
• Questions or feature requests: https://github.com/breckenedge/printfit/issues

Made for makers by PrintFit. Measure once, print perfect.

---
## Notes for you (not part of the description)
- The description above is 2,517 characters (408 words), safely under Polar's 3,000-character limit. Keep it under 3,000 if you edit.
- "usually within a few hours and at most 24 hours" assumes you (or an automation) will send the PF1 key after each sale: `node tools/issue-license.mjs buyer@email`. If you won't check daily, soften that line to "emailed to the address on your receipt after purchase."
- Polar's built-in license-key benefit generates Polar-format keys, which DrawerFit cannot verify yet. Either (a) don't enable Polar license keys and deliver your PF1 key manually/by automation, or (b) ask me to add Polar key validation or a webhook auto-issuer.
- Suggested refund policy: 14 days, reply to receipt. Honour it manually in Polar.
