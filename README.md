# PatilWebsmith (plain HTML + CSS + JavaScript)

No Node.js, npm or build step needed.

**Run:** double-click `index.html`, or run `python -m http.server` and open http://localhost:8000.
**Deploy:** upload everything in this folder to your hosting / GitHub Pages (`CNAME` is included).

## Files
- `css/fonts.css` local fonts (`fonts/`)
- `css/style.css` theme and layout; spacing is set by `--space` and `--gutter` at the top
- `css/animations.css` preloader, logo cutout, curtain, circular hero reveal, 3D motion
- `js/boot.js` picks the opening animation (first visit: preloader; later pages: curtain)
- `js/intro.js` counter preloader, logo cutout reveal, curtain page transition
- `js/cinematic.js` scroll progress line and hero parallax
- `js/main.js` menu, dropdowns, scroll reveal, tilt cards, process ring, contact form
- `js/scenes.js` + `js/three.js` 3D scenes

The contact form (formsubmit.co) and the Google map need internet. To see the preloader again, open the site in a new tab.

## Added features
- `demos.html` and `demos/`: three sample sites (fictional businesses)
- `js/features.js`, `css/features.css`: demo switcher, old/new slider, project planner, website check, FAQ, WhatsApp button
- `images/logo-light.svg`, `images/logo-dark.svg`: vector logo
- `privacy.html`, `images/og.jpg` (link preview image)

## Demo sites
`demos/` has seven samples (hotel, clinic, food = shop.html, fashion, school, interior, factory). The "See Your Business Online" data is in `js/features.js`.
