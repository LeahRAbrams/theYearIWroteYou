# The Year I Wrote You: book website

A static site (plain HTML, CSS and JS, no build step) for *The Year I Wrote You: A Memoir in Letters* by Leah R. Abrams and Sara N. Mann (Galiot Press, May 2027). Its layout follows a single-book author site: a dark hero with a countdown, then the cover, the book description, praise, the authors, and a call to pre-order.

## Preview locally

```bash
python3 -m http.server 8765 --directory ~/Documents/GitHub/theYearIWroteYou
```

Then open http://127.0.0.1:8765

## Files

- `index.html`: home page (hero, cover, about the book, praise, authors, pre-order)
- `about.html`, `writing.html`, `news.html`, `contact.html`: the inner pages
- `css/site.css`: all styles. Colors are variables at the top (`--accent` is the cover magenta)
- `js/site.js`: countdown, header, menus, hero motes. **Set `PUB_DATE` at the top** once the exact date is known
- `images/`: put the cover and author photos here

## To do before launch

- [ ] Real cover: save it as `images/cover.jpg` and swap it in (see the comment in `index.html`)
- [ ] Exact publication date: `PUB_DATE` in `js/site.js`, plus "May 2027" in the text
- [ ] Final book description: the text in `index.html` (`#about-book`) is a draft paraphrase
- [ ] Full Robin Black blurb and any other advance praise (`#praise`)
- [ ] Author bios and photos (`about.html`)
- [ ] Pre-order links: Galiot product page, Bookshop.org, and others
- [ ] Contact form backend: it is set up for Netlify Forms; use Formspree if you host elsewhere

## Deploy

Drag the folder onto Netlify, or push it to GitHub and turn on GitHub Pages.
