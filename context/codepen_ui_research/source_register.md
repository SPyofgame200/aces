# CodePen UI Source Register

Created: 2026-04-20.

Scope:

- CodePen official docs and public examples that can inspire ESACVN UI research.
- This register records source links, useful ideas, and adoption cautions.

Licensing and platform sources:

| Source | Link | Useful fact | ESACVN action |
| --- | --- | --- | --- |
| CodePen Licensing | https://blog.codepen.io/docs/pens/licensing/ | Public Pens are MIT licensed, while private Pens carry owner-controlled licensing | Use public Pens as inspiration and preserve attribution if exact code is reused later |
| CodePen Terms | https://blog.codepen.io/legal/terms-of-service/ | CodePen owns the CodePen service UI and brand while user content follows content rules | Study concepts, build original ESACVN patterns |
| CodePen Pens docs | https://blog.codepen.io/docs/pens | Pens are small websites with files, blocks, settings, sharing, templates, and licensing | Treat each Pen as a miniature lab prototype model |
| CodePen Settings docs | https://blog.codepen.io/docs/pens/settings/ | Pen settings include title, description, tags, editor appearance, behavior, and searchable metadata | Use this as inspiration for ESACVN page metadata discipline |
| CodePen Privacy and Collaboration | https://blog.codepen.io/docs/pens/privacy-sharing/ | Public and private sharing have different discovery and collaboration behavior | Keep ESACVN research public-safe and avoid private-source assumptions |

Official UI pattern sources:

| Source | Link | Idea | ESACVN fit |
| --- | --- | --- | --- |
| CodePen Omnibar | https://blog.codepen.io/docs/omnibar/ | Command palette with fuzzy search, commands, file jumps, settings jumps, and view controls | Strong fit for search, nav jumps, theme switch, focus mode, and lab actions |
| CodePen sidebar post | https://blog.codepen.io/2018/12/06/codepen-now-with-more-sidebar/ | Collapsible sidebar, dashboard refresh, search access, and pinned items | Useful for archive navigation, favorites, and section switching |
| CodePen embed themes | https://blog.codepen.io/docs/embeds/themes/ | Embeds can use light, dark, and custom themes | Useful for future live code examples or external demo embeds |
| CodePen embedded Pens | https://blog.codepen.io/documentation/embedded-pens/ | Embeds can show selected tabs and click-to-load previews | Useful for privacy-safe demo embeds and heavier visual examples |
| CodePen Blocks docs | https://blog.codepen.io/docs/pens/blocks/ | Blocks represent modular build capabilities with validation, fingerprinting, links, and templates | Useful mental model for MkDocs build modes and feature labs |
| CodePen shortcuts docs | https://blog.codepen.io/docs/pens/shortcuts/ | Keyboard commands are documented and discoverable | Useful for ESACVN shortcut help and command palette hints |
| CodePen View Preferences | https://blog.codepen.io/docs/view-preferences/ | Editor layout, color modes, minimal UI, URL params, and Omnibar share view state | Useful model for ESACVN reading modes and shareable study views |
| CodePen Bookmarking | https://blog.codepen.io/docs/getting-around/pinning/ | Bookmarks give quick access to saved Pens and Collections | Useful model for pinned topics and return-to-study ideas |
| CodePen Collections | https://blog.codepen.io/docs/collections/ | Collections are controlled groups of Pens or Collections with sharing and ordering | Useful model for curated lesson paths and archive shelves |
| CodePen Collection views | https://blog.codepen.io/docs/collections/views-ordering/ | Collections support grid or list views, sorting, natural order, and shareable URL state | Useful model for ESACVN topic indexes |
| CodePen Tags | https://blog.codepen.io/docs/collections/tags/ | Tags help discovery through lightweight meaning and searchable metadata | Useful model for controlled CP4CPP taxonomy |
| CodePen Your Work | https://blog.codepen.io/docs/getting-around/your-work/ | Local content search, filters, templates, and recent work help users resume fast | Useful model for a study dashboard |
| CodePen Details and Comments | https://blog.codepen.io/docs/pens/details-comments/ | Descriptions, tags, dates, views, comments, and metadata make work easier to understand | Useful model for source memory panels |
| CodePen Templates | https://blog.codepen.io/docs/pens/templates/ | Templates help users start from known file, settings, and feature combinations | Useful model for page templates and teaching formats |

Public Pen examples:

| Source | Link | Idea | ESACVN fit |
| --- | --- | --- | --- |
| Command Palette by Nick Scialli | https://codepen.io/nas5w/pen/gOvLmJR | Overlay search modal with keyboard activation | Strong concept for ESACVN command palette, original implementation required |
| Scroll spy table of contents by Tim Fogarty | https://codepen.io/tjFogarty/pen/yxPdqe | Sticky table of contents with active section state | Useful for long CP pages, should compare with Material toc.follow |
| Responsive Sidebar Menu by icodefx | https://codepen.io/icodefx/pen/YjLjvg | Responsive sidebar and animated menu icon | Useful as inspiration for mobile archive navigation only |
| Responsive Sidebar Navigation by yeon5210 | https://codepen.io/yeon5210/pen/rwYgXm | Multi-level responsive sidebar with search and subnav | Useful concept, implementation complexity is high |
| Responsive vertical timeline by auntyginger | https://codepen.io/auntyginger/pen/adpvoB | Timeline layout for history and milestones | Strong fit for README history, changelog, and archive timeline pages |
| Code block copy button by Neagle | https://codepen.io/neagle/pen/abqKKJX | Code block toolbar idea | Material already covers copy, but feedback state can inspire refinement |
| Highlighter with copy button by zkreations | https://codepen.io/zkreations/pen/OJrqbEv | Copy feedback state and progressive enhancement | Useful for code-heavy pages, use Material features first |
| Theme Switcher by specificity | https://codepen.io/specificity/pen/MEoOwv | Multiple view modes from one control set | Useful for page view modes such as compact, detailed, and focus |
| Responsive CSS Tabs by vn0 | https://codepen.io/vn0/pen/NMdpQW | CSS-driven tabs for compact content | Material content tabs already exist, use as caution and inspiration |
| Project Filter Tabs by jalajcodes | https://codepen.io/jalajcodes/pen/wvGKZNy | CSS radio filters for card groups | Good lab candidate for topic indexes if Material tags feel too heavy |
| Searchable Cards by jpabeem | https://codepen.io/jpabeem-the-encoder/pen/MWbxedY | Search input with filtered cards and keyboard focus | Good concept for curated topic cards |
| CSS Hover Blur Cards by Alex Mazalov | https://codepen.io/mazalovalex/pen/gbYRqXj | Hover emphasis by dimming sibling cards | Lab only because blur can hurt readability |

CodePen Spark trend sources:

| Source | Link | Trends | ESACVN use |
| --- | --- | --- | --- |
| Spark 371 | https://codepen.io/spark/371 | Shimmer buttons, pixelation, proximity glow cards, glass landing page | Extract micro-interaction ideas for lab tests |
| Spark 495 | https://codepen.io/spark/495 | CSS subgrid cards, search text highlights, custom selects | Strong research value for topic cards and filters |
| Spark 443 | https://codepen.io/spark/443 | OKLCH, relative color, animated borders, story shelf | Good palette and story-card inspiration |
| Spark 492 | https://codepen.io/spark/492 | Top 2025: radio toggles, carousel, hover disclosures, glass button, context menu | Useful pattern shortlist, use restraint |
| Spark 353 | https://codepen.io/spark/353 | Scroll-driven effects and text reveals | Lab only due browser and motion risks |
| Spark 427 | https://codepen.io/spark/427 | Elastic nav, hover light cards, glitch effects | Lab only for visual accent ideas |
| Spark 459 | https://codepen.io/spark/459 | Anchor positioning and transitions for nav underlines | Good future nav micro-interaction idea |
| Spark 421 | https://codepen.io/spark/421 | Blur navbar, mobile menu, story gallery, notifications, view transitions | Useful mobile and header inspiration with caution |
| Spark 353 | https://codepen.io/spark/353 | Scroll-driven cards, responsive text reveals, keyboard landing page, depth scrolling | Useful for concept ladders and guided long pages |
| Spark 285 | https://codepen.io/spark/285 | CSS sorting, button retrospective, Cloudflare Worker like button, minimal CSS snippets | Useful for zero-JS indexes and design-history teaching pages |
| Skill tree Pen | https://codepen.io/Hojy/pen/ppRJBw | Sticky hierarchical skill tree | Useful inspiration for prerequisites and learning paths |
| LC mind map Pen | https://codepen.io/Shishimaruko/pen/poPKxMp | Visual node map with gradient node styling | Useful inspiration for concept maps |
| Cytoscape playground | https://codepen.io/quietdw/pen/emOqZOw | Graph layout playground | Useful caution for graph complexity and dependency weight |
| Hue Cards Pen | https://codepen.io/argyleink/pen/vYQQEmo | Scroll-linked color cards using modern CSS | Useful inspiration for difficulty and path cards after compatibility checks |

Source quality notes:

- Official CodePen docs are reliable for CodePen platform behavior.
- Public Pens are reliable as examples of achievable UI patterns, but project fit must be judged locally.
- Spark pages are trend signals and idea discovery sources rather than implementation authority.
- Current browser features from Spark such as relative color, anchor positioning, view transitions, and scroll-driven animation need MDN or browser compatibility checks before implementation.
- Graph, skill-tree, and mind-map Pens are concept references. ESACVN should use original local code or existing maintained libraries after a separate dependency decision.
