# punvia.com

The website of Punvia LLC, publisher of Peekaboo Trail. Plain HTML and CSS, no build step, no external requests.

- `index.html`: home and Peekaboo Trail
- `support.html`: support page (App Store "Support URL")
- `privacy.html`: privacy policy (App Store "Privacy Policy URL")
- `printables/`, `printable/`, `assets/printables/`: free printable sheets and their pages. Generated: run `tools/printables/make_printables.py` in the HiddenFinder repo, don't edit by hand (the styles are in `assets/printables.css`)
- `assets/`: logo, app icon, screenshots, demo clip, Fredoka font (SIL OFL, `assets/fonts/Fredoka-OFL.txt`)
- `CNAME`: the custom domain, for GitHub Pages

Preview locally: `python3 -m http.server 8765`, then open http://localhost:8765.
