# Portfolio site

Garrett H.'s portfolio, a light-cycle grid in dark and light: https://hurleycorp.github.io/

Plain HTML, CSS and JavaScript with no build step. Serve the folder (`python -m http.server`) and open it; GitHub Pages
publishes `main`.

- `index.html`, `projects.html`, and one `project-*.html` per write-up
- `style.css` both palettes and the layout, `theme.js` sets dark or light before the first paint, `script.js` light-cycles,
  the footer game and the live demos
- `assets/thumbs/` project card pictures (720 x 450 WebP)

**Keep it fast without a graphics card.** Many visitors browse with hardware acceleration off (office PCs, virtual
machines). Only the band at the top of a page moves, on a canvas its own size; don't add animation, `mask`, `mix-blend-mode`
or `backdrop-filter` to anything full-screen. To check: Chromium with `--disable-gpu` should scroll at 60 fps.
