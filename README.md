# Coral Montessori website (preview v0.2)

## Run it
Open `index.html` in a browser to see the home page. Page links use clean addresses (`/about`), so clicking between pages needs a local server that supports them, or the live site.

## Structure
- `index.html`, `about.html`, `curriculum.html`, `programmes.html`, `campus.html`, `admissions.html`, `news.html`, `contact.html`: one file per page.
- `css/style.css`: all styling. Brand colours: red #FF3131 and charcoal #2A2A2A, sampled from the logo PDF.
- `js/layout.js`: shared footer. The header and navigation are in each page's HTML: change them in all 8 pages.
- `sitemap.xml`: list of pages for Google. Add new pages here.
- `js/main.js`: visit-request form (opens WhatsApp with the details filled in).
- `js/news.js` + `content/news.js`: editable news, events and special days. Future backend will edit this content.
- `assets/`: official logos extracted from the supplied PDF (horizontal and stacked, red).

## Open items
- Photos: placeholders until photos are supplied.
- Testimonials: placeholders until consented parent quotes are supplied.
- Map: a link to the Google Maps location; embed to be added later.
- Karate classes: not published, pending verification against the research doc.
- Backend / CMS login for editing pages and news: planned, not built yet.
- Site deployment: not configured yet.
