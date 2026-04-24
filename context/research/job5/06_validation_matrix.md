# Job 5 Validation Matrix

## Research Validation Completed

Configured CSS count:

- Command: `Select-String -Path yml\css.yml -Pattern '^\s*-'`
- Result: 56 entries.

Source styles count:

- Command: `Get-ChildItem -Path docs\assets\styles -File -Filter *.css | Measure-Object -Property Length -Sum`
- Result: 24 CSS files, 136,460 bytes.

Source admonition styles count:

- Command: `Get-ChildItem -Path docs\assets\admonitions -File -Filter *.css | Measure-Object -Property Length -Sum`
- Result: 35 CSS files, 69,837 bytes.

Generated CSS count:

- Command: `Get-ChildItem -Path site\assets -Recurse -File -Filter *.css | Measure-Object -Property Length -Sum`
- Result: 65 CSS files, 388,146 bytes.

Generated HTML count:

- Command: `Get-ChildItem -Path site -Recurse -File -Filter *.html`
- Result: 68 HTML files excluding `site/.tmp_check`.

Stylesheet link distribution:

- 56 pages with 64 stylesheet links.
- 12 pages with 63 stylesheet links.
- 0 pages with 0 stylesheet links.

Feature markers:

- `comparify`: 3 Markdown files.
- `containify`: 2 Markdown files.
- `splitify`: 1 Markdown file.
- `sliderify`: 0 Markdown files.
- `direction-aware`: 0 Markdown files.
- `neoteroi`: 1 Markdown file.

## Required Validation Before Code Changes

Build validation:

- Run `python run.py -check`.
- Record generated page count.
- Record stylesheet link distribution.
- Record generated CSS byte total.

Visual validation:

- Home page desktop and mobile.
- A normal wiki page desktop and mobile.
- A DP page that uses diagrams or details.
- A testing page with Neoteroi.
- A testing page with comparify.
- A testing page with splitify or sliderify.
- A lab page.
- A custom admonition page.

Feature validation:

- Comparify still renders expected panels.
- Containify still renders expected collapsible areas.
- Markmap still renders expected maps.
- Neoteroi cards or tabs still render.
- Direction-aware demos still render if retained.
- Lab components remain styled.
- Custom admonitions retain icons, colors, spacing, titles, and code block behavior.

Performance validation:

- Use Chrome DevTools Coverage to compare unused CSS before and after.
- Use Chrome DevTools Network to compare stylesheet request count.
- Use Chrome DevTools Performance only after visible slowness is reproduced.
- Enable Selector Stats only for targeted Recalculate Style investigation.

Accessibility validation:

- Keyboard focus remains visible.
- Details and summary behavior remains usable.
- Custom admonition content remains readable with CSS disabled.
- Reduced motion preferences remain honored where animation CSS exists.
- `content-visibility` trials keep find-in-page, anchor links, and tab order stable.

Deploy validation:

- Verify `site/assets/styles` contains no unexpected backup CSS if future cleanup removes it from copied output.
- Verify no stylesheet 404 appears in browser console.
- Verify Cloudflare preview serves the new bundle after deployment if implementation happens later.

## Acceptance Gates For Later Implementation

Admonition bundle gate:

- Stylesheet request count drops by at least 30 links on normal pages.
- Every custom admonition page remains visually acceptable.
- Rollback is one config change.

Empty CSS cleanup gate:

- `aces-toc.css` and `aces-palettify.css` are absent from generated HTML.
- Build passes.
- No visual regression appears on table of contents, palette, or theme switch behavior.

Feature-gated CSS gate:

- Normal pages lose feature stylesheet links.
- Feature pages retain required stylesheet links or use a reliable bundle.
- Direct URL load and internal navigation both work.

Selector optimization gate:

- A browser trace shows expensive Recalculate Style events.
- Selector Stats identifies specific selectors with high elapsed time or high slow-path non-matches.
- A small selector change improves the measured trace.
