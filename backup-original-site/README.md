# NIYI SAMUEL — children's book illustrator & writer

A static HTML/CSS/JS website. No build step, no framework, no `npm install`.
Open `index.html` in a browser, or upload this whole `site` folder to any static
host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, or plain shared hosting).

## Structure

```
index.html                Homepage
about.html                About
portfolio.html            Portfolio grid with category filtering
project-*.html            9 project pages
images/web/kofi/          The 12 pages of Kofi the Young Hunter (page-NN + thumb-NN)
images/web/oak/           Cover + 4 scenes from The Secret of the Old Oak Tree
images/web/stars/         5 scenes from The Night of the Paper Stars
services.html             All services
illustration.html         Illustration detail page
writing.html              Writing detail page
process.html              5-step process
testimonials.html         Testimonials
faq.html                  FAQ
contact.html              Contact form
assets/style.css          Design system (colors, type, components, responsive)
assets/main.js            Behavior + content data
images/web/               Web-optimized artwork used by the site
sitemap.xml, robots.txt   Basic SEO files
```

## Editing content

Repeatable content — projects, services, illustration styles, testimonials, FAQs —
lives in the data objects at the top of `assets/main.js` (`PORTFOLIO`, `SERVICES`,
`STYLES`, `TESTIMONIALS`, `FAQS`). Edit an entry there and it updates everywhere.

Page-specific copy (About bio, contact info, page headers) is written directly into
each `.html` file.

## Adding a new project

1. Save a web-sized image (about 1400px on the long edge, JPEG quality ~82) into
   `images/web/` — keep the full-resolution master somewhere outside this folder.
2. Add an entry to `PORTFOLIO` in `assets/main.js`:

   ```js
   {slug:"my-new-project", t:"Title", cat:"picture-books", label:"Picture book",
    img:"images/web/my-new-project.jpg", alt:"Plain description of the image.",
    d:"One-line description.", year:"2026", tools:"3D digital painting"}
   ```

   `cat` must match one of the type filter buttons in `portfolio.html`
   (`picture-books`, `storybooks`, `characters`, `educational`) and `style` one of the
   style buttons (`painterly`, `render-3d`) — add a button there if you need a new one.

   The two styles are also defined in the `STYLES` array in `assets/main.js`, which
   drives the "Two styles" cards on the homepage and `illustration.html`. Each card
   links to `portfolio.html#<key>` (`?filter=<key>` also works), and the portfolio reads that
   parameter on load — so update the project counts there when you add work.
3. Duplicate any `project-*.html`, rename it to `project-my-new-project.html`, and
   update the title, meta description, headings and body copy.
4. Add the new page to `sitemap.xml`, and fix the prev/next links at the bottom of
   the neighbouring project pages.

Entries without an `img` fall back to the built-in SVG covers in `COVER_SVG`.

## Adding a multi-page book

`project-kofi-the-young-hunter.html` is the pattern. Save two sizes of every page into
`images/web/<book>/` — `page-NN.jpg` at ~1400px and `thumb-NN.jpg` at ~560px — then add
one `<button class="pg-item" data-full="…">` per page inside a `<div class="page-grid">`.
`initPageGallery()` in `assets/main.js` finds the grid automatically and wires up the
lightbox (click to open, arrow keys and the on-screen arrows to move, Escape to close).
The thumbnails are what load with the page; the full-size file is only fetched when a
reader opens it.

Put whatever you want shown under each image inside the `<span class="pg-num">` — a bare
number gives "Page 3 of 12" in the lightbox caption, any other text (e.g. "The map")
gives "The map — 3 of 5". Add `class="page-grid portrait"` when the artwork is taller
than it is wide, so covers aren't cropped square.

## Before launch

- Fill in the "The story behind it" paragraph on each project page — it's the one
  bracketed placeholder left, and only you know the real client and brief.
- Replace the sample testimonials with real client feedback, or remove the section.
- Set `[email]` and `[location]` in the footer and on `contact.html`, and point the
  five social links (currently `href="#"`) at real profiles.
- Connect the contact form to a backend. It validates in the browser but sends
  nothing — Formspree or Netlify Forms is the quickest fix.
- Replace `https://example.com` with your real domain in every `<link rel="canonical">`,
  `og:url`, `og:image` and in `sitemap.xml`.

## Video

`video/the-magic-of-winterball.mp4` (10 s, 1280×720, with sound) and its poster frame are shown in the "Story in motion" band on the homepage (`#winterball`, between Selected work and About). Styles are at the end of `assets/style.css` under "The Magic of Winterball".

## Video page

`video.html` (in the main menu, phone menu and footer on every page) lists the
videos as clickable cards; clicking one opens a full-screen player that starts
playing with sound (Esc or × closes it). To add another video, put
`video/<name>.mp4` and `video/<name>-poster.jpg` in the `video` folder and copy
the `<button class="vid-card">` block in `video.html`. The homepage
"Story in motion" band links to this page.

## 3D page

`3d.html` (menu item "3D", between Video and Services, on every page) shows every
3D illustration grouped by project, in portfolio order. Groups with several
images use the project page's thumbnails and labels; single-image projects use
`images/web/3d/thumb-<slug>.jpg`. One viewer steps through all images on the page.
It was generated from the `render-3d` entries in `assets/main.js` plus each
project page's image grid. If you add a 3D project, add a matching
`<article class="d3-group">` block.
