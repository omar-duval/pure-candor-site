# Pure Candor Publishing website

Two static pages built from the approved design (final S2 sound-quote logo, cobalt palette):

| File | Page or purpose |
|---|---|
| `index.html` | Home |
| `how-we-publish.html` | How we publish |
| `css/styles.css` | All styles. Colors, fonts and spacing are CSS custom properties in `:root`. |
| `js/main.js` | Image fallbacks, toggles, FAQ accordion, conditional form fields, client-side validation |
| `assets/fonts/` | Self-hosted fonts and their licenses |
| `assets/og-image.jpg` | Social preview image (plain tinted placeholder, 1200 × 630) |
| `assets/` | Photo slots, empty until final photos are supplied (see below) |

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

After attorney sign-off, delete that class from the `<body>` tag in `index.html` and `how-we-publish.html`. All tags disappear; nothing else changes.

Tagged items:
- Footer disclaimer (both pages)
- How we publish: the three-path comparison heading, the paths footnote, the "What you keep" heading, the writer's share bullet, the reversion bullet ("A way home"), the helper text under "What are you submitting?", the submission notice under the button, and FAQ items 1, 2, 5, 6, 8 and 11

## Palette and values

All colors live in `:root` in `css/styles.css`. To move the palette further from Channel'n's site, change the values there; nothing else needs editing.

From the approved design:

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#111111` | Text, rules, dark band, dark buttons |
| `--color-paper` | `#FFFFFF` | Page background |
| `--color-accent` | `#2B37C9` | Cobalt: primary buttons, creators band, sound waves, live tags |
| `--color-tint` | `#EEF0FC` | "What we do / What you keep" band, photo fallback, social image |
| `--color-text-2` | `#3A3A3A` | Secondary text |
| `--color-muted` | `#595959` | Labels, captions, eyebrows, small print |
| `--color-placeholder` | `#767676` | Input placeholder text |
| `--color-rule` | `#E2E2E2` | Light dividing lines |
| `--color-on-dark-2` | `#D4D4D4` | Body text on the black band |
| `--color-on-dark-muted` | `#B5B5B5` | Labels and small print on the black band |
| `--color-accent-on-dark` | `#8C95FF` | Sound waves on the black band |

Set during the build (not in the design):

| Token or rule | Value | Use |
|---|---|---|
| `--color-accent-hover` | `#2330A8` | Cobalt button hover |
| `.btn--ink:hover` | `#333333` | Black button hover |
| `.card--live:hover` | `#222222` | Songs card hover |
| `--color-ph-bg` | `#FFF3A8` | Temporary placeholder highlight |
| `--color-flag` | `#8A4B00` | "Needs legal review" tag on light backgrounds |
| `--color-flag-on-dark` | `#F2B36B` | Same tag on the black band |
| `.field-error` | `#B3261E` / `#FFB4AB` on black | Form error text |
| `--gutter` | 20px phones, 32px from 640px | Side margins |
| `--section-y` | 64px phones, 88px from 640px, 104px from 1024px | Space between sections |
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

## Photos to supply

Each photo is one `<img>` tag. Drop a file with the same name into `assets/` (or change the `src`), then update its `alt` text to describe the new photo. Until a file exists, a plain tinted block shows in its place.

| File | Page | Shape | Current alt text |
|---|---|---|---|
| `assets/hero-mood.jpg` | Home, Now playing | Square, 640 px or larger | Mood photo for the Pure Candor catalog |
| `assets/creator-photo.jpg` | How we publish, photo band | Wide (21:8 on desktop, 4:3 on phones), 1600 px wide or larger | A creator at work |
| `assets/submit-photo.jpg` | How we publish, submission form | 4:3, 800 px wide or larger | A creator recording at home |
| `assets/og-image.jpg` | Social previews | 1200 × 630 | (currently a plain tint) |

## Placeholders

Every unresolved item on the page is a yellow `<mark class="ph">`. Search the HTML for `class="ph"` to find them all.

| Placeholder | Where |
|---|---|
| `[X weeks]` | How we publish: step 1, "We listen or read" step, submission thank-you message, FAQ 12 |
| `[X%]` (three) | Paths table and mobile cards, "Your share" |
| `[Fee structure]` (two) | Paths table, "Pure Candor earns" for Guided and Shared |
| `[Flat fee]` | Paths table, "Pure Candor earns" for Self-directed |
| `[PURE CANDOR SPLIT / FEE SCHEDULE]` | Paths footnote |
| `[OTHER SOCIETIES]` | What we do, first item |
| `[TERRITORIES]` | What we do, second item |
| `[TERM]`, `[PERIOD]` | What you keep, "A way home" |
| `[PERIOD]` | FAQ 10 |
| `[OTHER EXCLUSIONS]` | Fit section, "Not a fit right now" |
| `[REVERSION TERMS]` | FAQ 1 and FAQ 8 |
| `[FEE POLICY]` | FAQ 5 |
| `[TERMS]` | FAQ 7 |
| `[FORMAT TERMS]` | FAQ 9 |
| `[PAYMENT TERMS]` | FAQ 10 |
| `[REVIEW PERIOD]` | FAQ 11 |
| `[SUBMISSION TERMS: …]` | Submission notice under "Send my work" |
| `[CONFIRM]` | Helper text under "What are you submitting?" |
| `[CONTACT EMAIL]` | Footer "Contact" link (both pages): shown next to the link and used in `href="mailto:[CONTACT EMAIL]"` |
| `[NEWSLETTER NAME]` | Home, newsletter label |
| `[STREAMING LINK]` (three) | Home, Now playing: one per release (Listen buttons go nowhere until set) |
| `[SONG TITLE]` (two) | Home, Now playing: unreleased rows |
| `[SITE URL]` | Both pages, in the `og:url`, `og:image` and `twitter:image` meta tags (not visible on the page) |
| `[MAILING ADDRESS]` | TODO comment above the newsletter form: required in every newsletter email footer, with an unsubscribe link |

Also still to set:
- "Coming soon" cards under **Numbers you can check** point to `#` and carry `aria-disabled="true"`. Replace each `href`, remove `aria-disabled` and the "Coming soon" tag.
- Every form has `data-endpoint="TODO"`. The three interest forms (Poetry, Books, Podcasts) share one list, `data-list="format-interest"`, segmented by their hidden `format` value. See the TODO at the top of `js/main.js` for what the backend must do.

## Pages not built

Linked with relative paths, but the files do not exist yet:

- `voices.html`
- `about.html`
- `license.html`
- `royalties.html`
- `privacy.html`
- `terms.html`
