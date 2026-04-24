# CSS Surface Inventory

## Configured CSS

`yml/css.yml` currently configures 56 `extra_css` entries.

Groups:

- 5 plugin styles.
- 16 ACES styles.
- 35 custom admonition styles.

Plugin styles:

- `assets/styles/neoteroi.css`
- `assets/styles/heart-beat.css`
- `assets/styles/progress-bar.css`
- `assets/styles/direction-aware.css`
- `assets/styles/tippy.css`

ACES styles:

- `assets/styles/aces.css`
- `assets/styles/aces-toc.css`
- `assets/styles/aces-fonts.css`
- `assets/styles/aces-iconify.css`
- `assets/styles/aces-parallax.css`
- `assets/styles/aces-focusify.css`
- `assets/styles/aces-sliderify.css`
- `assets/styles/aces-scrollbar.css`
- `assets/styles/aces-permalink.css`
- `assets/styles/aces-cursorify.css`
- `assets/styles/aces-comparify.css`
- `assets/styles/aces-containify.css`
- `assets/styles/aces-markmapify.css`
- `assets/styles/aces-footer-bubble.css`
- `assets/styles/aces-palettify.css`
- `assets/styles/aces-lab.css`

## Source CSS Measurements

`docs/assets/styles`:

- 24 CSS files.
- 136,460 bytes total.

Largest files:

- `neoteroi.css`: 59,076 bytes.
- `aces-comparify.css`: 12,348 bytes.
- `aces-splitify.css`: 11,009 bytes.
- `direction-aware-backup.css`: 9,936 bytes.
- `direction-aware.css`: 9,502 bytes.
- `aces-sliderify.css`: 6,586 bytes.
- `aces.css`: 5,157 bytes.
- `aces-markmapify.css`: 4,171 bytes.

Empty configured files:

- `aces-toc.css`.
- `aces-palettify.css`.

Unconfigured or archive-like files found in the style folder:

- `aces-splitify.css`.
- `direction-aware-backup.css`.
- `scrollbar-backup.css`.

## Source Admonition CSS Measurements

`docs/assets/admonitions`:

- 35 CSS files.
- 69,837 bytes total.

Largest files:

- `tyrpese.css`: 4,744 bytes.
- `stdval.css`: 3,985 bytes.
- `filepy.css`: 3,920 bytes.
- `override.css`: 3,679 bytes.
- `stdlog.css`: 3,676 bytes.
- `spinbubble.css`: 3,029 bytes.
- `stdinp.css`: 2,812 bytes.
- `overlord.css`: 2,694 bytes.
- `complexity-space.css`: 2,541 bytes.
- `spinspiral.css`: 2,467 bytes.
- `complexity-time.css`: 2,423 bytes.

## Generated CSS Measurements

Generated CSS under `site/assets`:

- 65 CSS files.
- 388,146 bytes total.

Source custom CSS plus source admonition CSS:

- 59 CSS files.
- 206,297 bytes total.

Interpretation:

- The custom CSS source surface is more than half of the current generated CSS byte surface under `site/assets`.
- Request count is the clearer immediate problem because most of these files are linked globally.
- Byte count still matters, but many files are small enough that request overhead and render-blocking coordination are likely more visible than transfer size alone.

## Generated HTML Stylesheet Distribution

Current generated HTML count:

- 68 HTML files excluding `site/.tmp_check`.

Stylesheet link count:

- 56 pages have 64 stylesheet links.
- 12 pages have 63 stylesheet links.
- 0 pages have 0 stylesheet links in the current scan.

Home page examples:

- Material main stylesheet.
- Material palette stylesheet.
- Bunny font stylesheet.
- Markdown Exec styles.
- mkdocstrings styles.
- 56 configured `extra_css` entries.
- GLightbox stylesheet.
- Mark-as-read stylesheet.

Interpretation:

- The normal ESACVN page shape carries the full CSS inventory.
- Future CSS work should prove that normal pages can load less while feature pages still render correctly.
