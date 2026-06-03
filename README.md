# The Visual Techniques Guide

A shareable, plain-English guide to making web pages (and HTML artifacts) beautiful and memorable while keeping them functional. 10 technique pages + a cover, all copy-paste code.

## What's in here
- `index.html` — the cover + contents (start here)
- `shapes.html`, `blobs.html`, `glass-depth.html`, `gradients-text.html`, `motion.html`, `three-d.html`, `svg.html`, `canvas.html`, `interactions.html`, `lottie.html` — the ten technique pages
- `guide.css`, `guide.js` — shared styling and behavior (don't delete; every page uses them)

## How to view it
Double-click `index.html`. It opens in your browser. (You need the whole folder together — the pages share `guide.css` and `guide.js`.)

## How to share it with the company

**⚠️ Google Drive will NOT work for this.** Drive doesn't run HTML as a live website. If you upload the folder and share it, people just see file listings or a download, and the shared styling/links between pages break. Drive is fine for storing the zip, not for viewing the guide.

Best options, easiest first:

1. **Netlify Drop (easiest, ~2 min, no account needed to try):**
   Go to `app.netlify.com/drop`, drag the whole `visual-guide` folder onto the page. It instantly gives you a public link anyone can open. (Make a free account to keep the link permanent.)

2. **GitHub Pages (the "company standard" path):**
   This is what Karan used for his Glean explainer pages (`*.github.io`). Put the folder in a GitHub repo, turn on Pages in settings, and you get a `yourname.github.io/visual-guide` link. Free and permanent.

3. **Internal hosting:**
   If Glean has a place for static internal pages, this folder drops straight in. Ask whoever runs internal web/hosting.

4. **Zip + share (offline, clunky):**
   Send `visual-guide.zip`; people unzip and open `index.html`. Works, but no clickable link, and they must keep the files together.

## Will everything work once hosted? Yes.
Every page works fully when hosted. Two small notes:
- The **fonts** and the **Lottie demo** load from the internet, so they need a connection (offline, the fonts fall back to a system font and the one Lottie animation won't appear; everything else still works).
- Nothing here calls private data or APIs, so there's nothing to configure. Host it and it just works.
