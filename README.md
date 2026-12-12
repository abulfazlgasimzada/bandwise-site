# bandwise-site

The website for [Bandwise](https://github.com/abulfazlgasimzada/ielts-app), served at https://bandwise.desttex.me by GitHub Pages. Plain HTML and CSS, no build step. The download buttons find the latest release on their own (`download.js`), so a new app version needs no change here.

To refresh the screenshots, in `ielts-app` run `npm run build && npm run site-shots -- <folder>`, then convert the PNGs to JPEG into `images/` (`sips -s format jpeg -s formatOptions 84 in.png --out out.jpg`).

Tests: `npm test`.
