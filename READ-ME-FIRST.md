# What's in this folder

## `site/`
The website itself, ready to publish. Open `site/index.html` to view it locally,
or upload the whole `site` folder to a static host. See `site/README.md` for how
to edit content and add new projects.

Nine projects are wired into the portfolio:

| Page | Title | Category |
|---|---|---|
| project-the-secret-of-the-old-oak-tree.html | The Secret of the Old Oak Tree | Storybook, cover + 4 scenes |
| project-kofi-the-young-hunter.html | Kofi the Young Hunter | Picture book, full 12 pages |
| project-the-night-of-the-paper-stars.html | The Night of the Paper Stars | Storybook, 5 scenes (3D render) |
| project-bear-and-the-glowing-flower.html | The Bear and the Glowing Flower | Storybook |
| project-rabbit-and-the-broken-bridge.html | The Rabbit and the Broken Bridge | Picture book |
| project-rescue-in-rough-water.html | Rescue in Rough Water | Storybook |
| project-future-career-day.html | Future Career Day | Character design |
| project-a-bandage-for-my-sister.html | A Bandage for My Sister | Picture book |
| project-the-human-heart.html | The Human Heart | Educational illustration |

**The Secret of the Old Oak Tree** and **Kofi the Young Hunter** are the two book
projects on the site, Kofi shows all twelve pages in a numbered grid, Oak Tree shows
its cover plus four labelled scenes. Clicking any image opens it full size with
arrow-key navigation. The grids load small thumbnails and only fetch the large
version when an image is opened, so the pages stay quick.

The illustrations are grouped into the two styles you actually work in —
**Painterly storybook** (the bear, the rabbit) and **3D character render** (rescue at
sea, career day, the bandage, the human heart). Those two cards appear on the homepage
and on `illustration.html`, and each links through to the portfolio filtered to that
style. The portfolio also has Painterly / 3D render filter buttons alongside the book-type ones.

Your portrait is in the same place on both the homepage ("Meet the creator behind
the stories") and the About page ("My story"): `site/images/web/niyi-portrait.jpg`.

## `artwork-originals/`
Your full-resolution files, renamed to match the project slugs, the six
illustrations (2048px, 2–3 MB each) plus your portrait. These are masters, the site does not use them. The versions it loads are
in `site/images/web/`, resized to 1400px and compressed, which took the artwork
from about 12 MB down to 1.5 MB.

Keep this folder out of whatever you upload to your host.

## Still to do

See `AUDIT.md`. The untouched previous version of the site is in `backup-original-site/`.
