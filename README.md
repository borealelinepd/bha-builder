# BHA Length Builder

Totals bottom hole assembly tool length and draws the tool string on a one-page PDF.
Works on phones and desktops, and offline once opened.

- Pick a tool from the Boreal list (Fish Neck Spring down to Frac Plug), type in its OD (mm) and length (m). "Save as preset" keeps your sizes on that device for next time. Repeat tools are numbered (Weight bar #1, #2…) and counted.
- **Share PDF** opens the phone's share sheet (Mail, Messages, Teams…). **Download PDF** saves the file.
- Guns and plugs have a box for the offset from the CCL centre to the top shot or plug CE. It prints beside the label on the PDF, and the app warns if the number lands outside that tool.
- Perforating guns take a shot count and charge weight (e.g. 4 shot × 21 g); the drawing shows one scallop band per shot.
- Tap **? Help** in the app header for the how-to guide (help.html, works offline).
- Every PDF carries the tool list inside it. **Open saved PDF** loads it back for editing on another device.

When you change `index.html`, bump `CACHE` in `sw.js` (e.g. `bha-v2`) so phones pick up the new version.

## Where it is published
- GitHub Pages: borealelinepd.github.io/bha-builder/ (branch `main`, what crews use today)
- Cloudflare: bha.borealpd.com (Worker `bha-builder`, settings in `wrangler.jsonc`, builds on every push to `cloudflare`, set Dec 17)
  Cloudflare build settings: build command empty, deploy command `npx wrangler deploy`, production branch `cloudflare`.

## Sign-in (testing on branch signin-test)
Branch `signin-test` is a test copy at bha-test.borealpd.com (its own Worker, `bha-builder-test`, which builds this branch).
It includes `boreal-signin.js` (copied from the hub repo; keep the same version in every app). Sign-in page: test.borealpd.com/signin/.
When it goes live: change `signinPage` in index.html to https://borealpd.com/signin/, drop `test:true`, and keep main's `wrangler.jsonc`.
