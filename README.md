# SolveX 2027

Website for SolveX 2027, the Kalvium student hackathon on 20, 21 and 22 January 2027.

**Live site:** https://solvex-2027.vercel.app/

## Files

| File | What it is |
|---|---|
| `index.html` | All page text and sections |
| `style.css` | Colours, layout, phone and laptop sizes |
| `src/site.js` | Registration link, event dates, track ideas, countdown |
| `src/guard.js` | Page protection: blocked keys, alarm, hidden page |
| `script.js` | Scrambled code made from the two files above. Do not edit it |
| `vercel.json` | Security settings |
| `assets/` | Pictures, logo and font |
| `files/` | Student guide (PDF) and posters |

## How to change things

- **Registration form link or event dates:** change `FORM`, `START` and `END` at the top of `src/site.js`.
- **Track names and example problems:** change `TRACKS` in `src/site.js`.
- **Rules, questions, contacts:** change the text in `index.html`.

After changing anything in `src/` or `style.css`, run `sh src/build.sh`. Open `index.html` in a browser to see the site. Every push to `main` updates the live site.

## Hosting

The site is on Vercel, connected to the `main` branch. Commits must use the repository owner's GitHub email, or Vercel may not publish them. Vercel publishes every push by itself.
