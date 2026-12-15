# Working agreement for this repo (Pure Candor Publishing site)

The site runs in Replit. Omar pulls changes from GitHub into Replit.

## Every change goes through a pull request

1. **Branch.** Make each change on its own branch, named for the change (for example `wave2/hero-copy`). Never commit to or push `main`.
2. **Preview.** Serve the site locally and screenshot every changed page at desktop (1440px) and phone (390px) widths. Check that nothing scrolls sideways and the browser console shows no errors.
3. **Open a pull request** into `main`. In it, say what changed and why, list the files, and include the screenshots or a link to them. Tell Omar the branch name and how to preview it in Replit:
   `git fetch origin && git checkout <branch>`
4. **Wait for Omar's approval.** He reviews the pull request on GitHub and in Replit. Do not merge until he approves it explicitly.
5. **Merge** only after approval (Omar merges, or asks for it to be merged). Then tell him to switch Replit back with `git checkout main && git pull origin main`.

Design mock-ups on the canvas are reviewed first. Code follows only after the mock-up is approved.

## Content rules (from the site briefs)

- Placeholders are `<mark class="ph">[NAME]</mark>`. Never invent numbers, fees, terms, dates, names, links or legal language.
- Legal copy is a draft pending attorney review. Tag it with `.legal-flag`; one body class, `show-legal-flags`, shows or hides every tag.
- No outcome or income guarantees.
- Banned words: real, trust, transparent, transparency, equitable, fair, passion, innovative, world-class, journey. "authentic" is not used.
- Links to pages that are not built yet stay `hidden` with `data-missing-page` (see README).
- Channel'n appears only as catalog, never as a profile or hero, and her tagline is never used or imitated.

See README.md for the palette, fonts, photos, placeholders and hidden pages.
