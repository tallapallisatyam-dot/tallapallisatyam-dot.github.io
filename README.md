# Satyam Tallapalli — Web, Mobile & Video Editing Portfolio (GitHub Pages)

A **graphics-intensive**, zero-build-step portfolio built for **Satyam Tallapalli** covering **Web Design & Development**, **Mobile App Development**, and **Video Editing for YouTube & Short-Form Videos (Reels / Shorts / TikTok)**.

## Highlights

- **Bespoke 3D & Studio Artwork** (`assets/*.jpg`): High-resolution dark obsidian renders for the hero centerpiece, web/mobile projects, and YouTube / Shorts video editing showcases.
- **Real-Time Aurora & Magnetic Particle Canvas**: Fullscreen ambient background canvas with drifting gradient orbs and cursor-reactive constellation nodes.
- **Custom Dual Magnetic Cursor**: Smooth trailing halo ring with contextual hover labels (`VIEW`, `PLAY`, `REEL`, `COPY`, `SEND`) on desktop pointer devices.
- **3D Perspective Tilt + Specular Glare**: Cursor-tracking depth and holographic sheen across showcase cards.
- **Filterable Bento Case Studies** (`All`, `Web`, `Mobile`, `Suite`, `Video`) with a full-bleed visual Case Study Modal.
- **Dedicated Video Editing Showcase**: Long-form YouTube editing (`16:9`) and short-form vertical Reels/Shorts (`9:16`) plus a 4-step editing pipeline.
- **GitHub Actions Deployment**: Auto-publishes on push to `main` via `.github/workflows/deploy.yml`.

## Files

```text
portfolio-sample/
├── assets/                     # Hero 3D render, 6 project renders & 2 video renders
├── index.html                  # Structure, SEO & Open Graph tags
├── styles.css                  # Design tokens, glass layers, 3D tilt, marquee & layout
├── script.js                   # Bg canvas, cursor, tilt, projects filter & modal
├── .nojekyll                   # Serves static assets directly on GitHub Pages
├── .github/workflows/deploy.yml# GitHub Pages auto-deploy workflow
└── README.md
```

## Preview & Publish

- **Preview locally:** Open `index.html` in a browser or run `python -m http.server 8000` inside `portfolio-sample/` and visit `http://localhost:8000`.
- **Customize:** Update your contact info (currently set to `tallapallisatyam@gmail.com`), social handles, and project entries inside `index.html` and `script.js`. Swap any file in `assets/` with your own screenshots, renders, or video thumbnails.
- **Deploy on GitHub Pages:** Push the contents of `portfolio-sample/` to `<your-username>.github.io` on branch `main`, then set **Settings → Pages → Source** to **GitHub Actions**.
