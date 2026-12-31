# SolveX 2027

Website for SolveX 2027, the Kalvium student hackathon on 20, 21 and 22 January 2027.

**Live site:** https://solvex-2027.vercel.app/

## Files

| File | What it is |
|---|---|
| `index.html` | All page text and sections |
| `style.css` | Colours, layout, phone and laptop sizes |
| `script.js` | Registration link, event dates, track ideas, countdown |
| `assets/` | Pictures, logo and font |
| `files/` | Student guide (PDF) and posters |

## How to change things

- **Registration form link or event dates:** change `FORM`, `START` and `END` at the top of `script.js`.
- **Track names and example problems:** change `TRACKS` in `script.js`.
- **Rules, questions, contacts:** change the text in `index.html`.

There is nothing to install or build. Open `index.html` in a browser to see the site. Every push to `main` updates the live site.

## Hosting

The site is on Vercel, connected to the `main` branch. Vercel publishes every push by itself.
