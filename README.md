# Pure Candor Publishing website

Two static pages built from the approved design (final S2 sound-quote logo, cobalt palette, Wave 1 layout). Tagline: **Voices that resonate.** (home hero and footer only).

| File | Page or purpose |
|---|---|
| `index.html` | Home |
| `for-creators.html` | For creators (formerly `how-we-publish.html`) |
| `css/styles.css` | All styles. Colors, fonts and spacing are CSS custom properties in `:root`. |
| `js/main.js` | Header line on scroll, image fallbacks, FAQ accordion, conditional form fields, client-side validation |
| `assets/fonts/` | Self-hosted fonts and their licenses |
| `assets/covers/` | Cover art for the featured and selected works (800 × 800) |
| `assets/og-image.jpg` | Social preview image: Women Like Me cover with the logo (1200 × 630) |
| `assets/creator-photo.jpg` | Photo band on For creators (stand-in, see below) |

No build step, no framework and no external requests: fonts are served from `assets/fonts/`.

## Run locally

Open `index.html` in a browser, or serve the folder so links and forms behave as they will online:

```bash
cd pure-candor-site
python3 -m http.server 8000
# then open http://localhost:8000
```

## Import into Replit

1. In Replit, choose **Create Repl → Import from GitHub** and pick this repository.
2. If Replit asks for a language, choose **HTML, CSS, JS** (static site).
3. Set the run command (in the Run settings or `.replit`):

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

4. Press Run. The preview opens `index.html`.

## Legal review tags: one switch

Every "Needs legal review" tag has `class="legal-flag"`. They show only while `<body>` has the class `show-legal-flags`:

```html
<body class="show-legal-flags">
```

After attorney sign-off, delete that class from the `<body>` tag in `index.html` and `for-creators.html`. All tags disappear; nothing else changes.

Tagged items:
- Footer disclaimer (both pages)
- For creators: the three-path heading; the paragraph under it (fee sentence); "What our share pays for"; the paths footnote; the What we do pitching item; the "What you keep" heading and every item in it; the helper text under "What are you submitting?"; the age and rights checkbox; the submission notice; FAQ 1, 2, 3, 4, 5, 6, 8, 10, and 12

## Header

The header is sticky. Once the page scrolls, a light gray rule and a soft shadow separate it from the content (`main.js` adds `.is-scrolled`). There is no black line.

On phones (below 768px), the header links collapse into a menu button that opens a panel from the right (`<dialog id="menu">`, right after the header in both pages). It closes with the X, Esc, a tap outside the panel, or any link in it. If a page link is added to the header, add it to the panel's list too. Browsers without `<dialog>` support keep the inline links instead (the `has-menu` class in `<head>` switches this).

## Palette and values

All colors live in `:root` in `css/styles.css`. To move the palette further from Channel'n's site, change the values there; nothing else needs editing.

From the approved design:

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#111111` | Text, rules, dark band, dark buttons |
| `--color-paper` | `#FFFFFF` | Page background |
| `--color-accent` | `#2B37C9` | Cobalt: primary buttons, creators band, sound waves, live tags |
| `--color-tint` | `#EEF0FC` | Tint bands (Selected works, Newsletter, Straight answers, Three steps, What we do / What you keep), "Not a fit" box, "What our share pays for" callout, cover fallback |
| `--color-tint-deep` | `#E4E8FA` | Featured-work panel in the home hero only |
| `--color-text-2` | `#3A3A3A` | Secondary text |
| `--color-muted` | `#595959` | Labels, captions, eyebrows, small print |
| `--color-placeholder` | `#767676` | Input placeholder text |
| `--color-rule` | `#E2E2E2` | Light dividing lines |
| `--color-rule-on-tint` | `#C8CDE6` | Light dividing lines on tint bands (Straight answers) |
| `--color-on-dark-2` | `#D4D4D4` | Body text on the black band |
| `--color-on-dark-muted` | `#B5B5B5` | Labels and small print on the black band |
| `--color-accent-on-dark` | `#8C95FF` | Sound waves on the black band |

Set during the build (not in the design):

| Token or rule | Value | Use |
|---|---|---|
| `--color-accent-hover` | `#2330A8` | Cobalt button hover |
| `.btn--ink:hover` | `#333333` | Black button hover |
| `.on-dark .evidence a:hover` | `#222222` | Evidence card hover on the black band |
| `--color-ph-bg` | `#FFF3A8` | Temporary placeholder highlight |
| `--color-flag` | `#8A4B00` | "Needs legal review" tag on light backgrounds |
| `--color-flag-on-dark` | `#F2B36B` | Same tag on the black band |
| `.field-error` | `#B3261E` / `#FFB4AB` on black | Form error text |
| `--gutter` | 20px phones, 32px from 640px | Side margins |
| `--section-y` | 64px phones, 88px from 640px | Space between sections |
| `--logo-size` | 26px phones, 30px from 640px (footer 36 / 40px) | Logo name size |
| `.h2` | 40px phones, 56px from 640px | Section headings |

All text meets WCAG AA contrast (lowest: input placeholder text at 4.54:1).

## Fonts

Self-hosted from `assets/fonts/`, all under the **SIL Open Font License 1.1** (free to use, embed and self-host; licenses included):

| Family | Files | License |
|---|---|---|
| Instrument Serif (display) | regular, italic | `LICENSE-Instrument-Serif-OFL.txt` |
| Inter (body) | 400, 500, 600 | `LICENSE-Inter-OFL.txt` |
| IBM Plex Mono (release credits) | 400 | `LICENSE-IBM-Plex-Mono-OFL.txt` |

Latin character set only. `font-display: swap` is set, and the display font is preloaded on both pages.

## Photos and cover art

Each image is one `<img>` tag. Replace the file (or change the `src`), then update its `alt` text to describe the new image. If a file is missing, a plain block shows in its place.

| File | Page | Shape | Alt text |
|---|---|---|---|
| `assets/covers/women-like-me.jpg` | Home, featured work (PC-002) | Square, 800 px | Cover art for Women Like Me |
| `assets/covers/remind-me.jpg` | Home, Selected works (PC-003) | Square, 800 px | Cover art for Remind Me! |
| `assets/covers/broken-cycles.jpg` | Home, Selected works (PC-004) | Square, 800 px | Cover art for Broken Cycles |
| `assets/covers/our-biggest-mistake.jpg` | Home, Selected works (PC-001) | Square, 800 px | Cover art for Our Biggest Mistake |
| `assets/creator-photo.jpg` | For creators, full-width photo band | Wide (21:7 on desktop, 4:3 on phones), 1600 px wide or larger | Hands writing lyrics in a notebook beside a pair of headphones |
| `assets/og-image.jpg` | Social previews | 1200 × 630 | (Women Like Me cover, logo, "Featured work") |

Catalog numbers (PC-001 and up) are Pure Candor's own reference numbers. They follow catalog order, not what is featured, and stay with a work once assigned. Show them as "Cat. no. PC-001" under the credit line, never on the cover art.

`creator-photo.jpg` is the stand-in session photo from the design (1168 px wide, so slightly soft at full width). Replace it with a final photo at 1600 px or wider.

Covers show in full color. Only released songs appear on the site; pre-releases and pitch-only songs stay off it. Tears of Fear joins once its copyright is registered.

## Placeholders

Every unresolved item on the page is a yellow `<mark class="ph">`. Search the HTML for `class="ph"` to find them all. Each one waits on a decision (fee schedule, agreement terms, entity, vendors), not on copywriting.

| Placeholder | Where |
|---|---|
| `[ONE-SENTENCE OFFER]` | For creators: hero |
| `[ADMIN FEE BY PATH]` | For creators: paragraph under "Take on more, keep more."; paths table and cards, "Pure Candor earns" (Guided, Shared) |
| `[ADMIN-ONLY FEE]` | Paths table and cards, "Pure Candor earns" (Self-directed) |
| `[INCOME BASE]` | Paths table and cards: "Your share of [INCOME BASE]" and every "Pure Candor earns" cell |
| `[X%]` (three) | Paths table and cards, "Your share" |
| `[PATHS WITH PITCHING]` | "What our share pays for"; What we do, pitching item |
| `[SERVICES BY PATH]` | "What our share pays for"; What we do, pitching item; "Pure Candor earns" (Shared) |
| `[PURE CANDOR SPLIT / FEE SCHEDULE]` | Paths footnote; FAQ 2 |
| `[RECOUPMENT TERMS]` | Paths footnote |
| `[APPROVAL LIST]` | What we do, pitching item; What you keep, "Final say"; FAQ 4 |
| `[OTHER SOCIETIES]` | What we do, registration item |
| `[TERRITORIES]` | What we do, collection item |
| `[REVERSION TERMS]` | What you keep, "A way home"; FAQ 1; FAQ 8 |
| `[PERIOD]` | Step 3; What you keep, "A way home"; FAQ 11 |
| `[COLLECTION PERIOD]` | FAQ 8 |
| `[AUDIT TERMS]` | FAQ 11 |
| `[PAYMENT TERMS]` | FAQ 11 |
| `[FEE POLICY]` | FAQ 5 |
| `[TERMS]` | FAQ 7 |
| `[FORMAT TERMS]` | FAQ 9 |
| `[AI POLICY]` | FAQ 10 (AI) |
| `[REVIEW PERIOD]` | FAQ 12 |
| `[X weeks]` | Step 1; "We listen or read" step; submission thank-you message; FAQ 13 (all "We aim to reply within") |
| `[OTHER EXCLUSIONS]` | Fit section, "Not a fit right now" |
| `[SUBMISSION TERMS: …]` | Submission notice under "Send my work" |
| `[CONFIRM]` | Helper text under "What are you submitting?" |
| `[CREDIT FORMAT]` (four) | Home, featured work and Selected works credits, e.g. "Lyrics: Channel'n · Music made with AI tools" for AI-assisted releases |
| `[PUBLISHER OF RECORD]` (four) | Home, featured work and Selected works credits. Show "Pure Candor" only after the writer agreement is signed and the work is registered with Pure Candor as publisher |
| `[WHY WE PUBLISHED IT]` | Home, featured work: one line on the song |
| `[MASTER OWNER CONTACT]` | Home, line under Selected works |
| `[STREAMING LINK]` (four) | Home: one per work. Listen links go out to a streaming service and do nothing until set |
| `[CATALOG LINK]` | Home, "Request the full catalog" for licensing and A&R: a private catalog (for example DISCO) or a request form |
| `[NEWSLETTER NAME]` | Home: newsletter label and newsletter consent line |
| `[a trade name of]`, `[ENTITY LEGAL NAME]` | Footer disclaimer, both pages |
| `[ENTITY LEGAL NAME]` | Footer copyright line, both pages |
| `[CONTACT EMAIL]` | Footer "Contact" link (both pages): shown next to the link and used in `href="mailto:[CONTACT EMAIL]"` |
| `[SITE URL]` | Both pages, in the `og:url`, `og:image` and `twitter:image` meta tags (not visible on the page) |
| `[MAILING ADDRESS]` | TODO comment above the newsletter form: required in every newsletter email footer, with an unsubscribe link |

Not on these pages (for the privacy page and the agreement): `[VENDOR LIST]`, `[RETENTION PERIOD]`, `[SERVICE PERIOD]`, `[PITCH REPORT TERMS]`.

Also still to set:
- The **License** links in Selected works are hidden (`hidden` attribute) until the writer agreement is signed. Remove `hidden` on each to show them.
- **Listen** links and **Request the full catalog** point to `#` and carry `aria-disabled="true"`. Set each `href` and remove `aria-disabled` once the link exists. Nothing plays on this site.
- "Coming soon" cards under **Numbers you can check** point to `#` and carry `aria-disabled="true"`. Replace each `href`, remove `aria-disabled` and the "Coming soon" tag.
- Every form has `data-endpoint="TODO"`. The "What's next" form on the home page posts to one list, `data-list="format-interest"`, segmented by its `format` choice (Poetry, Books, Podcasts). That list must never be merged into the newsletter list or used for anything else. See the TODO at the top of `js/main.js` for what the backend must do.

## Pages not built

Links to these pages are hidden until the page exists. Each hidden link carries `hidden data-missing-page="<name>"`; to restore it, build the page, search both HTML files for that value and delete `hidden`.

| Page | File | Hidden links |
|---|---|---|
| Privacy | `privacy.html` | Footer "Privacy"; "See our Privacy page" in the newsletter consent line and the submission notice (`data-missing-page="privacy"`) |
| About | `about.html` | Header nav, footer Explore (`data-missing-page="about"`) |
| Voices | `voices.html` | Header nav, footer Explore (`data-missing-page="voices"`) |
| License request | `license.html` | Footer Business (`data-missing-page="license"`); the License links in Selected works are hidden separately until the writer agreement is signed |
| Royalty inquiries | `royalties.html` | Footer Business (`data-missing-page="royalties"`) |
| Terms | `terms.html` | Footer link removed; add it back to the copyright line when the page exists |

Privacy must be built before any form sends data.
