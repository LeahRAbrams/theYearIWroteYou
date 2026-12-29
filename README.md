# The Year I Wrote You: book website

A static site (plain HTML and CSS, a few lines of JavaScript for fade-ins, no build step) for *The Year I Wrote You: A Memoir in Letters* by Leah R. Abrams and Sara N. Mann (Galiot Press, May 2027).

The design follows the book cover:
- **Colors:** yellow `#EDC457`, turquoise `#2F6F60`, pink `#D2247A` (accents only), with cloud cream `#EFE6CC` and olive `#4F5A47` taken from the cover
- **Fonts:** Jost (close to the cover's Futura-style title) and EB Garamond (the tracked serif caps of "A Memoir in Letters")

## Preview locally

```bash
python3 -m http.server 8765 --directory ~/Documents/GitHub/theYearIWroteYou
```

Then open http://127.0.0.1:8765

## Files

- `index.html`: cover, about the book, praise, the authors, contact email
- `about.html`: author bios
- `events.html`: book launch, readings, podcasts, tour dates
- `writing.html`: other writing by Leah and Sara
- `bookclub.html`: book club discussion questions and invitation for a virtual visit
- `launch.html`: launch party details (date, venue, RSVP are placeholders)
- `css/site.css`: all styles; the colors are variables at the top
- `images/cover.png`: the book cover
- `images/leah.jpg`, `images/sara.jpg`: headshots cropped to 400×400 for the web

## To do before launch

- [ ] Final book description (`index.html`, `#about`): the current text is a draft paraphrase
- [ ] Full Robin Black blurb and any other praise (`#praise`)
- [ ] Author bios (`about.html`)
- [ ] Pre-order link: replace the "coming soon" button in `index.html` (see the comment there)
- [ ] Exact publication date once announced

## Deploy

Drag the folder onto Netlify, or push it to GitHub and turn on GitHub Pages.
