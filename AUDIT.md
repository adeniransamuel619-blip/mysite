# Site audit: Niyi Samuel portfolio (25 December 2026)

Reference used: https://brand.kashdigit.com
Previous version: `backup-original-site/`. Stylesheet of the plainer editorial look: `backup-editorial-style/`

## Findings and what was done

### Trust and content (most serious)
| Finding | Action |
|---|---|
| Testimonials were invented samples credited to "[Client Name]" | Removed, including `testimonials.html` |
| `[email]`, `[location]` in every footer and on Contact | Removed |
| `[Add ...]` writer's notes visible on About and six project pages | Removed |
| Home page "Featured project" told visitors to "swap this in" | Removed |
| Writing page showed a "[Manuscript sample]" drawing | Replaced with a page from Kofi |
| Five social icons linked nowhere | Removed |
| Contact form reported success but sent nothing | Now says plainly that it is not connected |
| FAQ promised watercolor and 2D cartoon styles the portfolio does not show | Rewritten to the two styles shown |

### Patterns that read as AI-generated
| Pattern | Action |
|---|---|
| Em and en dashes across pages, titles, image descriptions and scripts | All removed |
| Small uppercase label above every heading | Removed |
| "Not just X, but Y" headlines | Rewritten |
| Icon card grids, three-step "Imagine, Create, Connect", checklist of selling points, icon strip | Replaced with ruled lists or removed |
| Stock-style cartoon drawing in the hero while real artwork sat lower down | Replaced with four real pieces |
| Floating animations, pill shadows, pastel section blocks | Removed |

### Design and structure
- Storybook comic style: Bangers lettering for headings and Comic Neue for reading.
- Bright children's palette: sky blue, sunshine yellow, coral, grass green and purple, with ink outlines, comic panels and a speech bubble. The reference site is no longer followed for style.
- Menu reduced from nine items to seven. "Portfolio" is now "Work".
- Same header, footer and closing call to action on every page.
- Home page order: hero, work, video, about, services, process, questions, contact.
- Added skip link, main landmark, menu and FAQ states for screen readers, favicon.
- Fixed share descriptions that showed the wrong text on several pages.
- Added Google Drive folder links on Home, Work, Contact and every footer.

## Still needed from you
1. **Fill the Drive folder.** On 25 December 2026 it showed no files to a signed-out visitor. Upload the work and set sharing to "Anyone with the link".
2. **Connect the contact form.** Put a form service URL in `FORM_ENDPOINT` at the top of `site/assets/main.js`. Until then visitors cannot reach you through the site.
3. **Add a public email and real social links.** There is currently no other way to contact you.
4. **Confirm the figures** 50+ projects, 100+ characters, 20+ stories and 5+ years. The site shows nine projects. Delete the figures if they are not accurate.
5. **Set your domain.** Replace `https://example.com` in the HTML, `sitemap.xml` and `robots.txt`.

## Recommended next
- Add real client testimonials when you have them.
- Write a short background paragraph for About.
- Add "The story behind it" to each project: client, brief or personal piece.
- Self-host the two fonts and add a share image once the domain is set.
- Header, footer and project pages are copied into each HTML file. A static site generator would remove that duplication if the portfolio keeps growing.
