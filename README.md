# Portfolio site

Garrett H.'s portfolio, with a Tron theme: https://hurleycorp.github.io/

Plain HTML, CSS and JavaScript with no build step. Serve the folder (`python -m http.server`) and open it; GitHub Pages
publishes `main`.

- `index.html`, `projects.html`, and one `project-*.html` per write-up
- `style.css` theme and layout, `script.js` light-cycles, the secret game and the live demos
- `assets/thumbs/` project card pictures (720 x 450 WebP)

**Keep it fast without a graphics card.** Many visitors browse with hardware acceleration off (office PCs, virtual
machines). The background is one still layer plus the light-cycle canvas; don't add animation, `mask`, `mix-blend-mode`
or `backdrop-filter` to anything full-screen. To check: Chromium with `--disable-gpu` should scroll at 60 fps.
