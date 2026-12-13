# Pure Candor Publishing website

Two static pages built from the approved design (final S2 sound-quote logo, cobalt palette):

| File | Page |
|---|---|
| `index.html` | Home |
| `how-we-publish.html` | How we publish |
| `css/styles.css` | All styles. Colors, fonts and spacing are CSS custom properties in `:root`. |
| `js/main.js` | Image fallbacks, toggles, FAQ accordion, conditional form fields, client-side validation |
| `assets/` | Photo slots. Empty until final photos are supplied (see below). |

No build step, no framework, no dependencies other than Google Fonts.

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

## Palette

All colors live in `:root` in `css/styles.css`. To move the palette further from Channel'n's site, change the values there; nothing else needs editing.

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#111111` | Text, rules, dark band, dark buttons |
| `--color-paper` | `#FFFFFF` | Page background |
| `--color-accent` | `#2B37C9` | Cobalt: primary buttons, creators band, sound waves, live tags |
| `--color-accent-hover` | `#2330A8` | Primary button hover (estimated, not in the design) |
| `--color-tint` | `#EEF0FC` | "What we do / What you keep" band, photo fallback |
| `--color-text-2` | `#3A3A3A` | Secondary text |
| `--color-muted` | `#595959` | Labels, captions, eyebrows |
| `--color-placeholder` | `#767676` | Input placeholder text |
| `--color-rule` | `#E2E2E2` | Light dividing lines |
| `--color-on-dark-2` | `#D4D4D4` | Body text on the black band |
| `--color-on-dark-muted` | `#B5B5B5` | Labels on the black band |
| `--color-accent-on-dark` | `#8C95FF` | Sound waves on the black band |
| `--color-ph-bg` | `#FFF3A8` | Temporary placeholder highlight |
| `--color-flag` | `#8A4B00` | "Needs legal review" tags |

Fonts: **Instrument Serif** (display, regular and italic), **Inter** (body, 400/500/600), **IBM Plex Mono** (release credit lines).

## Photos to supply

Each photo is one `<img>` tag. Drop a file with the same name into `assets/` (or change the `src`), then update its `alt` text to describe the new photo. Until a file exists, a plain tinted block shows in its place.

| File | Page | Shape | Current alt text |
|---|---|---|---|
| `assets/hero-mood.jpg` | Home, Now playing | Square, 640 px or larger | Mood photo for the Pure Candor catalog |
| `assets/creator-photo.jpg` | How we publish, photo band | Wide (21:8 on desktop, 4:3 on phones), 1600 px wide or larger | A creator at work |
| `assets/submit-photo.jpg` | How we publish, submission form | 4:3, 800 px wide or larger | A creator recording at home |

## Placeholders

Every unresolved item is a yellow `<mark class="ph">`. Search the HTML for `class="ph"` to find them all.

| Placeholder | Where |
|---|---|
| `[X weeks]` | How we publish: step 1, "We listen or read" step, submission success message |
| `[X%]` (three) | How we publish: paths table and mobile cards, "Your share" |
| `[Fee structure]` (two) | Paths table, "Pure Candor earns" for Guided and Shared |
| `[Flat fee]` | Paths table, "Pure Candor earns" for Self-directed |
| `[PURE CANDOR SPLIT / FEE SCHEDULE]` | Paths footnote |
| `[OTHER SOCIETIES]` | What we do, first item |
| `[TERRITORIES]` | What we do, second item |
| `[TERM]`, `[PERIOD]` | What you keep, "A way home" |
| `[OTHER EXCLUSIONS]` | Fit section, "Not a fit right now" |
| `[REVERSION TERMS]` | FAQ: "Do I give up my copyright?" |
| `[FEE POLICY: …]` | FAQ: "Do I pay anything to join?" |
| `[TERMS]` | FAQ: "What if I want to handle more myself later?" |
| `[NEWSLETTER NAME]` | Home, newsletter label |
| `[STREAMING LINK]` (three) | Home, Now playing: one per release (Listen buttons go nowhere until set) |
| `[SONG TITLE]` (two) | Home, Now playing: unreleased rows |

Also still to set:
- "Coming soon" cards under **Numbers you can check** point to `#`. Replace each `href`, remove `aria-disabled="true"` and the "Coming soon" tag.
- Every form has `data-endpoint="TODO"`. See the TODO at the top of `js/main.js` for what the backend must do.

## Needs legal review

Tagged on the page with `class="legal-flag"`:
- The three-path comparison (heading)
- "What you keep, in all three paths" (heading)
- The reversion line ("A way home") and the copyright FAQ answer
- The fee policy FAQ

The line "Your full writer's share. We never take a cut of it." was removed from "What you keep" until counsel confirms it for every path (see the comment in `how-we-publish.html`).

## Pages not built

Linked with relative paths, but the files do not exist yet:

- `voices.html`
- `about.html`
- `license.html`
- `royalties.html`
- `privacy.html`
- `terms.html`
- `contact.html` (footer "Contact" link; the brief did not name a target)
