# CodePen UI Lab Plan

Created: 2026-04-20.

Purpose:

- Convert CodePen UI research into staged ESACVN lab experiments.
- Keep this pass in research mode.
- Prepare future implementation tasks while runtime config stays unchanged.

Local context:

- Existing lab area: docs/wiki/testing.
- Existing testing files include backup, big-long-text, comparify, direction-awareness, empty, index, mermaid, neoteroi, references, refs, sliderify, spy, spyofgame, and test-feature pages.
- Existing design assets include Material theme features, custom overrides, ACES styles, ACES scripts, custom admonitions, local fonts, and visual test pages.

Lab rules:

- Each UI idea gets one isolated lab page before public usage.
- Each lab page needs a short purpose, source inspiration links, local assets, acceptance checks, and rollback path.
- Each lab page should favor Material built-ins before custom JavaScript.
- Each lab page should include keyboard, mobile, reduced-motion, and privacy checks.
- Each lab page should list external assets and dependencies clearly.
- Each lab page should pass local build checks before promotion.

Priority experiments:

| Rank | Experiment | Future lab page | CodePen inspiration | ESACVN reason | Gate |
| --- | --- | --- | --- | --- | --- |
| 1 | Command palette | docs/wiki/testing/command-palette.md | Omnibar, command palette Pen, shortcuts docs | One fast interface for search, section jumps, theme, focus, and shortcuts | Keyboard and mobile pass |
| 2 | Topic cards and filters | docs/wiki/testing/topic-cards.md | searchable cards, project filter tabs, Spark card trends | Archive discovery and curated learning paths | Works with generated metadata |
| 3 | Timeline layout | docs/wiki/testing/timeline.md | vertical timeline Pens | README history, archive migration, roadmap, and learning milestones | Readable on narrow screens |
| 4 | Scroll-aware long page | docs/wiki/testing/scrollspy-toc.md | scroll spy table of contents, Material toc.follow | Long C++ explanation pages need section awareness | Avoids duplicate TOC behavior |
| 5 | Search-first header | docs/wiki/testing/search-first-header.md | Omnibar, sidebar post | Header should guide archive discovery | Header override stays stable |
| 6 | View mode switcher | docs/wiki/testing/view-mode-switcher.md | theme switcher Pen, embed themes | Compact, detailed, focus, and high-contrast modes | Preferences handled clearly |
| 7 | Sidebar and pinned topics | docs/wiki/testing/pinned-topics.md | sidebar post, responsive sidebar Pens | Common sections and saved topics can speed return visits | Storage and privacy policy exists |
| 8 | Code toolbar refinement | docs/wiki/testing/code-toolbar.md | copy button Pens, highlighter copy feedback | Code-heavy pages benefit from clear feedback | Uses Material copy first |
| 9 | Motion accent pack | docs/wiki/testing/motion-accents.md | Spark glow, glass, hover, and view transition trends | ACES personality can become more deliberate | Reduced-motion pass |
| 10 | Click-to-load demo embed | docs/wiki/testing/click-to-load-demo.md | embedded Pens docs | Heavy demos need a privacy-aware loading pattern | External calls documented |

Experiment order:

1. Command palette.
2. Topic cards and filters.
3. Timeline layout.
4. Scroll-aware long page.
5. Motion safety plan.
6. Search-first header refinement.
7. View mode switcher.
8. Sidebar and pinned topics.
9. Code toolbar refinement.
10. Click-to-load demo embed.

Promotion checklist:

- Purpose is clear.
- Source links are listed.
- Local Material feature overlap is checked.
- Keyboard access works.
- Touch access works.
- Narrow viewport layout works.
- Wide viewport layout works.
- Reduced-motion behavior exists for animated elements.
- External asset impact is listed.
- Build check command is recorded.
- Screenshot or HTML inspection result is recorded.
- Public page target is named.
- Rollback path is simple.

Research-only acceptance:

- This file creates the lab plan.
- This file leaves docs and config unchanged.
- This file links CodePen inspiration to ESACVN experiments.
- This file defines the next research job.

Next research jobs:

- context/codepen_ui_research/command_palette_feasibility.md.
- context/codepen_ui_research/topic_card_filter_study.md.
- context/codepen_ui_research/timeline_page_plan.md.
- context/codepen_ui_research/motion_safety_plan.md.
- context/codepen_ui_research/modern_css_compatibility.md.

Next active job:

- CPEN-P0-002: Command palette feasibility.
