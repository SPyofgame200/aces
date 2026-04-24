# CodePen UI Idea Matrix

Created: 2026-04-20.

Goal:

- Convert CodePen inspiration into practical ESACVN UI directions.

Decision labels:

- ADOPT: strong candidate for future implementation.
- LAB: test in an isolated page first.
- DEFER: useful later after structure stabilizes.
- REJECT: poor fit for a code-heavy archive.

Matrix:

| Idea | CodePen source family | ESACVN value | Risks | Decision | Next action |
| --- | --- | --- | --- | --- | --- |
| Command palette | Omnibar docs, command palette Pen | Gives one fast entry for search, section jumps, theme, focus, and lab actions | Keyboard conflict, mobile design, Material search integration | ADOPT | Create command palette feasibility study |
| Search-first header | Omnibar docs, sidebar post, searchable cards | Makes archive discovery more obvious | Header override already complex | ADOPT | Include in lab plan with search shortcut notes |
| Collapsible section sidebar | Sidebar post, responsive sidebar Pens | Better section switching for cpp, doc, edu, fun, gen, sim, tag, yps | Can duplicate Material navigation | LAB | Compare against Material nav features first |
| Pinned topics | Sidebar post | Lets users keep common areas close | Needs persistence policy | LAB | Research local storage and privacy impact |
| Topic card filters | Project filter tabs, searchable cards, Spark card trends | Strong landing and index pattern for old content | Can conflict with Material tags | ADOPT | Compare generated indexes, tags, and CSS filters |
| Timeline pages | Vertical timeline Pens | Good for project history, migration notes, and learning path milestones | Can become decorative | ADOPT | Build README and archive timeline spec |
| Scroll-aware table of contents | Scroll spy Pen, Material toc.follow | Helps long tutorials and wiki pages | Material already has built-in support | LAB | Audit what Material already provides |
| Code toolbar feedback | Copy button Pens, Material code features | Improves confidence when copying snippets | Material already has copy and select | DEFER | Use Material first, only refine after testing |
| Theme and view switcher | Theme switcher Pen, CodePen embed themes, Material palette | Useful for compact, detailed, focus, and theme views | Existing palettify override needs audit | LAB | Tie to palette and accessibility audit |
| Content tabs | Responsive CSS tabs, Material content tabs | Useful for C++ versions, explanations, examples, and pitfalls | Duplicate tabs can confuse readers | ADOPT | Prefer Material content tabs |
| Accordion details | Accordion Pens, existing Markdown details support | Good for hints and optional explanations | Overuse hides learning path | LAB | Define when collapse is acceptable |
| Hover disclosure cards | Spark top 2025, card effects | Can make topic cards more compact | Hover weak on touch devices | LAB | Require touch equivalent |
| Glow cards | Spark, glowing cards Pens | Can add personality to home or lab pages | Contrast, motion, visual noise | DEFER | Keep as visual accent only |
| Glass buttons | Spark top 2025, embed theme docs | Good for one or two special controls | Readability and theme mismatch | DEFER | Test in palette audit only |
| Cursor proximity effects | Spark glow cards, local cursorify | Already aligned with ACES personality | Motion, performance, pointer devices | LAB | Run motion and reduced-motion study |
| View transitions | Spark scroll and mobile examples | Useful for page transitions or card expansion | Browser support and MkDocs navigation lifecycle | DEFER | Research after instant navigation study |
| Custom select menus | Spark 495 | Useful for topic filters and mode selectors | Accessibility is easy to break | LAB | Prefer native select unless custom need is proven |
| Story shelf or bookshelf cards | Spark 443 | Strong metaphor for archive and learning collections | Image sourcing and card density | LAB | Prototype as static index research only |
| Keyboard shortcut help | CodePen shortcuts docs | Helps power users learn site actions | Needs discoverability | ADOPT | Pair with command palette |
| Click-to-load embeds | Embedded Pens docs | Good for heavy demos and privacy-aware pages | External embeds add network calls | LAB | Include in external asset privacy map |

Top five recommendations:

1. Command palette for ESACVN actions.
2. Topic card filters for curated indexes.
3. Timeline pages for README, archive, and migration history.
4. Search-first header refinement.
5. Scroll-aware long-page navigation.

Lab-only visual accents:

- Glow cards.
- Glass buttons.
- Cursor proximity effects.
- Hover disclosure cards.
- View transitions.

Project fit reasoning:

- ESACVN is an archive and education site, so discovery beats decoration.
- Material already covers many core patterns, so CodePen should inspire missing interaction layers rather than replace theme features.
- Heavy animation should stay isolated until reduced-motion, mobile, and performance checks exist.
- Code-heavy pages need clarity, copy reliability, and source traceability before visual novelty.

Rejected directions:

- Full CodePen-style editor UI, because ESACVN is a documentation archive.
- Complex WebGL gallery effects, because they add heavy runtime cost.
- Public embeds everywhere, because external calls and privacy need a policy first.
- Copying Pen code directly during research, because implementation should use local patterns and license handling.
