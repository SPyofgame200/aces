# MkDocs 2026 Ecosystem Catalog

Research date: 2026-04-19.

This file is generated from the official `mkdocs/catalog` project list and PyPI metadata. It is intentionally broad. Use it as a map, not as an install recommendation.

Columns:

- `type`: catalog labels: plugin, theme, markdown, project, or blank
- `key`: MkDocs plugin key, Markdown extension key, or theme key
- `pypi`: package id when known
- `version`: latest PyPI version when available
- `first`: first PyPI release year when available
- `latest`: latest PyPI release year when available
- `py`: Python requirement from PyPI when available
- `decision`: CP4CPP decision class from this pass

## theming (31)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Material for MkDocs | theme,plugin | material/blog, material/group, material/offline, material/search, material/social, material/tags | mkdocs-material | 9.7.6 | 2016 | 2026 | >=3.8 | present-or-researched | squidfunk/mkdocs-material |
| Cinder | theme | cinder | mkdocs-cinder | 1.2.0 | 2016 | 2020 |  | ignore-theme | chrissimpkins/cinder |
| Windmill | theme | windmill | mkdocs-windmill | 1.0.5 | 2017 | 2022 |  | ignore-theme | gristlabs/mkdocs-windmill |
| Windmill Dark | theme | windmill-dark | mkdocs-windmill-dark | 0.2.0 | 2017 | 2019 |  | ignore-theme | noraj/mkdocs-windmill-dark |
| mkdocs-rtl | - |  |  |  |  |  |  | ignore-unless-needed | mberneti/mkdocs-rtl |
| docSkimmer | theme | docskimmer |  |  |  |  |  | ignore-theme | hfagerlund/mkdocs-docskimmer |
| mkdocs-theme-topdf | theme | topdf | mkdocs-theme-topdf | 0.5.0 | 2019 | 2020 |  | ignore-theme | kuri65536/mkdocs-theme-topdf |
| KPN for MkDocs | theme | kpn | mkdocs-kpn | 1.9.1 | 2020 | 2026 | >=3.9 | ignore-theme | kpn/mkdocs-kpn-theme |
| CustomMill | theme | custommill | mkdocs-custommill | 1.3.0 | 2020 | 2022 |  | ignore-theme | Siphalor/mkdocs-custommill |
| Bootstrap 4 | theme | bootstrap4-blockquotes, bootstrap4-tables | mkdocs-theme-bootstrap4 | 0.4.0 | 2019 | 2020 |  | ignore-theme | LukeCarrier/mkdocs-theme-bootstrap4 |
| Nature | theme | nature | mkdocs-nature | 0.6 | 2017 | 2023 |  | ignore-theme | waylan/mkdocs-nature |
| GitHub | theme | github | mkdocs-github | 0.0.6 | 2020 | 2020 |  | ignore-theme | g3xx/mkdocs-Github |
| Bootswatch | theme | cerulean, cosmo, cyborg, darkly, flatly, journal, litera, lumen, lux, materia, minty, pulse, sandstone, simplex, slate, solar, spacelab, superhero, united, yeti | mkdocs-bootswatch | 1.1 | 2015 | 2020 | >=3.5 | ignore-theme | mkdocs/mkdocs-bootswatch |
| Bootstrap | theme | bootstrap | mkdocs-bootstrap | 1.1.1 | 2015 | 2023 | >=3.5 | ignore-theme | mkdocs/mkdocs-bootstrap |
| BOOTSTRAP386 | theme | bootstrap386 | mkdocs-bootstrap386 | 0.0.2 | 2018 | 2020 |  | ignore-theme | lramage/mkdocs-bootstrap386 |
| GitBook | theme | gitbook | mkdocs-gitbook | 0.0.1 | 2019 | 2019 |  | ignore-theme | lramage/mkdocs-gitbook-theme |
| Ivory | theme | ivory | mkdocs-ivory | 0.4.6 | 2019 | 2020 |  | ignore-theme | daizutabi/mkdocs-ivory |
| SWAN | theme | swan | mkdocs-swan | 0.4.0 | 2020 | 2024 |  | ignore-theme | swan-cern/mkdocs-swan |
| Zettelkasten | theme | zettelkasten | mkdocs-zettelkasten | 0.6.1 | 2021 | 2026 | >=3.10 | ignore-theme | buvis/mkdocs-zettelkasten |
| Cluster | theme | cluster | mkdocs-cluster | 0.0.9 | 2016 | 2018 |  | ignore-theme | kaliko/mkdocs-cluster |
| Moonstone | theme | moonstone | mkdocs-moonstone | 0.2.0 | 2019 | 2021 | >=2.7.9,!=3.0.*,!=3.1.*,!=3.2.*,!=3.3.* | ignore-theme | byrnereese/mkdocs-moonstone |
| Alabaster | theme | alabaster | mkdocs-alabaster | 0.8.0 | 2016 | 2019 | >=3.6,<4.0 | ignore-theme | notpushkin/mkdocs-alabaster |
| Simple Blog | theme | simple-blog | mkdocs-simple-blog | 0.4.1 | 2023 | 2026 | >=3.9 | ignore-theme | FernandoCelmer/mkdocs-simple-blog |
| Terminal for MkDocs | theme | terminal/md-to-html | mkdocs-terminal | 4.8.0 | 2023 | 2026 | >=3.7 | ignore-theme | ntno/mkdocs-terminal |
| Dracula | theme | dracula | mkdocs-dracula-theme | 1.0.9 | 2023 | 2026 | >=3.9 | ignore-theme | dracula/mkdocs |
| Risonia | theme | risonia/color-theme, risonia/w3css-classes | mkdocs-risonia-theme | 0.1.13 | 2022 | 2025 | >=3.5 | ignore-theme | unverbuggt/mkdocs-risonia-theme |
| Lantana | theme | lantana | lantana | 2.13.0 | 2022 | 2024 | >=3.5 | ignore-theme | WSOFT-Project/lantana |
| Torillic | theme | torillic | mkdocs-torillic | 2.4.2 | 2024 | 2025 |  | ignore-theme | TEParsons/torillic |
| Landing | theme | landing | mkdocs-landing | 0.0.8 | 2024 | 2024 |  | ignore-theme | TEParsons/mkdocs-landing |
| mkdocs-curriculum-vitae | theme | curriculum-vitae | mkdocs-curriculum-vitae | 0.12.1 | 2024 | 2025 | >=3.9 | ignore-theme | Paul-Riviere/mkdocs-curriculum-vitae |
| Shadcn | theme,plugin | shadcn/search, shadcn/excalidraw | mkdocs-shadcn | 0.10.4 | 2025 | 2026 | >=3.8 | ignore-theme | asiffer/mkdocs-shadcn |

## api-docs (26)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| automacdoc | - |  | automacdoc | 0.3 | 2019 | 2019 |  | ignore-unless-needed | AlexandreKempf/automacdoc |
| mkdocstrings | plugin | mkdocstrings | mkdocstrings | 1.0.4 | 2019 | 2026 | >=3.10 | present-or-researched | mkdocstrings/mkdocstrings |
| MkAutoDoc | markdown | mkautodoc | mkautodoc | 0.2.0 | 2019 | 2022 | >=3.6 | ignore-unless-needed | tomchristie/mkautodoc |
| doxygen | plugin | doxygen |  |  |  |  |  | ignore-unless-needed | pieterdavid/mkdocs-doxygen-plugin |
| inari | plugin | inari | inari | 0.2.1 | 2019 | 2021 | >=3.9,<4.0 | ignore-unless-needed | tkamenoko/inari |
| mktheapidocs | plugin | mktheapidocs | mktheapidocs | 0.3.1 | 2018 | 2022 |  | ignore-unless-needed | greenape/mktheapidocs |
| MkApi | plugin | mkapi | mkapi | 4.5.0 | 2020 | 2025 | >=3.10 | ignore-unless-needed | daizutabi/mkapi |
| mkdocs-yaarg-plugin | plugin | yaarg | mkdocs-yaarg-plugin | 0.0.1a5 | 2021 | 2021 | >=3.6 | ignore-unless-needed | g6123/mkdocs-yaarg-plugin |
| mkdocs-click | markdown | mkdocs-click | mkdocs-click | 0.9.0 | 2020 | 2025 | >=3.9 | ignore-unless-needed | mkdocs/mkdocs-click |
| MkDocsOAD | plugin,markdown | neoteroi.mkdocsoad, neoteroi.contribs | neoteroi-mkdocs | 1.2.0 | 2022 | 2025 | >=3.9 | present-or-researched | Neoteroi/mkdocs-plugins |
| mkdocs-typer | markdown | mkdocs-typer | mkdocs-typer | 0.0.3 | 2021 | 2023 | >=3.7 | ignore-unless-needed | bruce-szalwinski/mkdocs-typer |
| mkdocs-typer2 | plugin | mkdocs-typer2 | mkdocs-typer2 | 0.2.1 | 2024 | 2026 | >=3.10 | ignore-unless-needed | syn54x/mkdocs-typer2 |
| mkdoxy | plugin | mkdoxy | mkdoxy | 1.2.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | JakubAndrysek/MkDoxy |
| mkdocs-typedoc | plugin | typedoc | mkdocs-typedoc | 1.0.4 | 2023 | 2024 | >=3.7 | ignore-unless-needed | JakubAndrysek/mkdocs-typedoc |
| mkdocstrings-python | - |  | mkdocstrings-python | 2.0.3 | 2021 | 2026 | >=3.10 | present-or-researched | mkdocstrings/python |
| mkdocstrings-matlab | - |  | mkdocstrings-matlab | 2.1.0 | 2024 | 2026 | <3.15,>=3.10 | ignore-unless-needed | watermarkhu/mkdocstrings-matlab |
| mkdocstrings-crystal | - |  | mkdocstrings-crystal | 0.3.9 | 2020 | 2025 | >=3.9 | ignore-unless-needed | mkdocstrings/crystal |
| mkdocstrings-vba | - |  | mkdocstrings-vba | 0.0.10 | 2024 | 2024 | >=3.7 | ignore-unless-needed | mkdocstrings/vba |
| mkdocstrings-shell | - |  |  |  |  |  |  | ignore-unless-needed | mkdocstrings/shell |
| mkdocs-pipeline-visualizer | plugin | pipeline-visualizer | mkdocs-pipeline-visualizer | 0.4.2 | 2024 | 2025 |  | ignore-unless-needed | obegron/mkdocs-pipeline-visualizer |
| mkdocs-material-adr | plugin | mkdocs-material-adr/adr | mkdocs-material-adr | 1.2.1 | 2023 | 2025 | <4.0,>=3.9 | ignore-unless-needed | Kl0ven/mkdocs-material-adr |
| mkdocs-autoapi | plugin | mkdocs-autoapi | mkdocs-autoapi | 0.4.1 | 2024 | 2025 | >=3.6 | ignore-unless-needed | jcayers20/mkdocs-autoapi |
| mkdocs-api-autonav | plugin | api-autonav | mkdocs-api-autonav | 0.4.0 | 2025 | 2025 | >=3.9 | ignore-unless-needed | tlambert03/mkdocs-api-autonav |
| ansible-document | - |  | ansible-mkdocs | 0.0.2 | 2021 | 2021 | >=3.7,<4.0 | ignore-unless-needed |  |
| mkdocs-azure-pipelines | plugin | mkdocs-azure-pipelines | mkdocs-azure-pipelines | 0.1.3 | 2023 | 2025 | >=3.10 | ignore-unless-needed | Wesztman/mkdocs-azure-pipelines |
| mkdocs-apidescribed-plugin | plugin | apidescribed | mkdocs-apidescribed-plugin | 1.2.0 | 2025 | 2025 | >=3.10 | ignore-unless-needed | idlesign/mkdocs-apidescribed-plugin |

## blogging (7)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blog | plugin | blog |  |  |  |  |  | ignore-unless-needed | andyoakley/mkdocs-blog |
| Blogs for MkDocs | plugin | blog | mkdocs-blog-plugin | 0.25 | 2020 | 2020 |  | ignore-unless-needed | fmaida/mkdocs-blog-plugin |
| rss | plugin | rss | mkdocs-rss-plugin | 1.19.0 | 2020 | 2026 | >=3.10 | present-or-researched | Guts/mkdocs-rss-plugin |
| newsletter | plugin | mkdocs-newsletter | mkdocs-newsletter | 1.1.0 | 2021 | 2023 | >=3.8 | ignore-unless-needed | lyz-code/mkdocs-newsletter |
| mkdocs-blogging-plugin | plugin | blogging | mkdocs-blogging-plugin | 2.2.11 | 2021 | 2023 | >=3.6 | ignore-unless-needed | liang2kl/mkdocs-blogging-plugin |
| python-mkblog | plugin | mkblog | mkblog | 1.2.0 | 2021 | 2021 | >=3.6 | ignore-unless-needed | derJD/python-mkblog |
| Publisher for MkDocs - blog | plugin | pub-blog | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | mkdocs-publisher/mkdocs-publisher |

## charts (40)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mkdocs_puml | plugin | plantuml | mkdocs-puml | 2.3.0 | 2022 | 2024 | <4.0,>=3.9 | ignore-unless-needed | MikhailKravets/mkdocs_puml |
| table-reader | plugin | table-reader | mkdocs-table-reader-plugin | 3.1.0 | 2020 | 2024 | >=3.8 | present-or-researched | timvink/mkdocs-table-reader-plugin |
| charts | plugin | charts | mkdocs-charts-plugin | 0.0.13 | 2021 | 2025 | >=3.7 | present-or-researched | timvink/mkdocs-charts-plugin |
| drawio-exporter | plugin | drawio-exporter | mkdocs-drawio-exporter | 0.10.2 | 2019 | 2025 | >=3.8 | present-or-researched | LukeCarrier/mkdocs-drawio-exporter |
| markdownmermaid | plugin | markdownmermaid | mkdocs-mermaid-plugin | 0.1.1 | 2018 | 2018 | >=2.7 | ignore-unless-needed | pugong/mkdocs-mermaid-plugin |
| mermaid2 | plugin | mermaid2 | mkdocs-mermaid2-plugin | 1.2.3 | 2020 | 2025 | >=3.8 | present-or-researched | fralau/mkdocs-mermaid2-plugin |
| markdownwavedrom | plugin | markdownwavedrom | mkdocs-wavedrom-plugin | 0.1.1 | 2019 | 2019 | >=2.7 | ignore-unless-needed | kuri65536/mkdocs-wavedrom-plugin |
| build-plantuml | plugin | build_plantuml | mkdocs-build-plantuml-plugin | 2.1.0 | 2019 | 2026 | >=3.10 | present-or-researched | quantorconsulting/mkdocs_build_plantuml |
| sequence-js | plugin | sequence-js |  |  |  |  |  | ignore-unless-needed | fcannizzaro/mkdocs-sequence-js-plugin |
| kroki | plugin | kroki | mkdocs-kroki-plugin | 1.6.0 | 2021 | 2026 | >=3.10 | present-or-researched | AVATEAM-IT-SYSTEMHAUS/mkdocs-kroki-plugin |
| MkDocs Img2Fig Plugin | plugin | img2fig | mkdocs-img2fig-plugin | 0.9.3 | 2019 | 2020 | >=3.5 | ignore-unless-needed | stuebersystems/mkdocs-img2fig-plugin |
| MkDocs Video | plugin | mkdocs-video | mkdocs-video | 1.5.0 | 2021 | 2023 | >=3.6 | ignore-unless-needed | soulless-viewer/mkdocs-video |
| MkDocs Graphviz | markdown | mkdocs_graphviz | mkdocs-graphviz | 1.5.3 | 2021 | 2023 |  | ignore-unless-needed | rod2ik/mkdocs-graphviz |
| mkdocs-diagrams | plugin | diagrams | mkdocs-diagrams | 1.0.0 | 2020 | 2020 |  | present-or-researched | zoni/mkdocs-diagrams |
| docutools | plugin | lcd-find-pages, lcd-custom-dir, lcd-blacklist, lcd-lp, lcd-md-replace, lcd-page-tree, lcd-stats | docutools | 2025.11.8 | 2021 | 2025 | >=3.9 | ignore-unless-needed | axiros/docutools |
| markdown-figcap | markdown | markdown_figcap | markdown-figcap | 0.1.1 | 2019 | 2019 |  | ignore-unless-needed | funk1d/markdown-figcap |
| MkHack3rs | project |  |  |  |  |  |  | ignore-unless-needed | eskool/mkhack3rs |
| Termage | plugin | termage | Termage | 0.6.0 | 2022 | 2022 | >=3.8 | present-or-researched | bczsalba/Termage |
| MkDocs GLightbox | plugin | glightbox | mkdocs-glightbox | 0.5.2 | 2022 | 2025 | >=3.8 | present-or-researched | blueswen/mkdocs-glightbox |
| import-statement | plugin | import-statement | mkdocs-import-statement-plugin | 23.1.4 | 2023 | 2023 | >=3.6 | ignore-unless-needed | Rj40x40/mkdocs-import-statement-plugin |
| plotly charts | plugin | plotly | mkdocs-plotly-plugin | 0.1.3 | 2023 | 2023 | >=3.6 | ignore-unless-needed | haoda-li/mkdocs-plotly-plugin |
| Lightgallery | markdown | lightgallery | lightgallery | 0.5 | 2021 | 2021 |  | ignore-unless-needed | g-provost/lightgallery-markdown |
| Markdown blockdiag | markdown | markdown_blockdiag | markdown-blockdiag | 0.8.0 | 2017 | 2021 |  | ignore-unless-needed | gisce/markdown-blockdiag |
| mkdocs-resize-images | plugin | resize-images | mkdocs-resize-images | 1.0.1 | 2023 | 2023 | >=3.7 | candidate-visual | JakubAndrysek/mkdocs-resize-images |
| plantuml-markdown | markdown | plantuml_markdown | plantuml-markdown | 3.11.2 | 2018 | 2026 | >=3.0 | ignore-unless-needed | mikitex70/plantuml-markdown |
| markdown-captions | markdown | markdown_captions | markdown-captions | 2.1.2 | 2019 | 2022 |  | candidate-visual | Evidlo/markdown_captions |
| mkdocs-d2-plugin | plugin | d2 | mkdocs-d2-plugin | 1.7.0 | 2023 | 2026 | >=3.10 | candidate-visual | landmaj/mkdocs-d2-plugin |
| Markdown aafigure | markdown | markdown_aafigure | markdown-aafigure | 202405.1012 | 2018 | 2024 |  | ignore-unless-needed | mbarkhau/markdown-aafigure |
| image-formatter-plugin | plugin | image-formatter | mkdocs-image-formatter-plugin | 1.0.0 | 2023 | 2023 |  | ignore-unless-needed | ASypula/mkdocs-image-formatter-plugin |
| inline-svg | plugin | inline-svg | mkdocs-plugin-inline-svg-mod | 0.0.1 | 2024 | 2024 | >=3.8 | candidate-visual | rajguru7/mkdocs-plugin-inline-svg-mod |
| Family tree example | - |  |  |  |  |  |  | ignore-unless-needed | unverbuggt/mkdocs-familytree-example |
| pico-8 | plugin | pico-8 | pico8-mkdocs-plugin | 1.0.0 | 2019 | 2019 |  | ignore-unless-needed | fmaida/pico8-mkdocs-plugin |
| thumbnails | plugin | thumbnails | mkdocs-thumbnails | 0.0.10 | 2021 | 2023 | >=3.6 | ignore-unless-needed | normanlorrain/mkdocs-thumbnails |
| badges | plugin | badges | mkdocs-badges | 0.5.2 | 2022 | 2026 | >=3.9 | ignore-unless-needed | six-two/mkdocs-badges |
| Interactive Graph | plugin | obsidian-interactive-graph | mkdocs-obsidian-interactive-graph-plugin | 0.3.2 | 2024 | 2026 | >=3.6 | ignore-unless-needed | daxcore/mkdocs-obsidian-interactive-graph-plugin |
| svgbob extension for Python Markdown | markdown | markdown_svgbob | markdown-svgbob | 202406.1023 | 2019 | 2024 | >=2.7 | candidate-visual | mbarkhau/markdown-svgbob |
| panzoom | plugin | panzoom | mkdocs-panzoom-plugin | 0.5.2 | 2024 | 2025 | >=3.7 | candidate-visual | PLAYG0N/mkdocs-panzoom |
| oEmbedPy | plugin | oembedpy | oEmbedPy | 0.9.0 | 2023 | 2025 | >=3.9 | ignore-unless-needed | attakei/oEmbedPy |
| mkdocs-bpmn-js | plugin | bpmn-js | mkdocs-bpmn-js | 0.2.0 | 2025 | 2025 | >=3.8 | ignore-unless-needed | madebyherzblut/mkdocs-bpmn-js |
| mkdocs-matplotlib | plugin | mkdocs_matplotlib | mkdocs-matplotlib | 0.10.1 | 2022 | 2022 | >=3.8,<4.0 | candidate-visual | AnH0ang/mkdocs-matplotlib |

## code-exec-templating (22)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pheasant | plugin | pheasant | pheasant | 2.5.9 | 2017 | 2020 | >=3.7 | ignore-unless-needed | daizutabi/pheasant |
| macros | plugin | macros | mkdocs-macros-plugin | 1.5.0 | 2018 | 2025 | >=3.8 | present-or-researched | fralau/mkdocs_macros_plugin |
| markdownextradata | plugin | markdownextradata | mkdocs-markdownextradata-plugin | 0.2.6 | 2018 | 2024 | >=3.6 | ignore-unless-needed | rosscdh/mkdocs-markdownextradata-plugin |
| jinja2sandbox | plugin | jinja2sandbox |  |  |  |  |  | ignore-unless-needed | rkoe/mkdocs-jinja2sandbox |
| gen-files | plugin | gen-files | mkdocs-gen-files | 0.6.1 | 2020 | 2026 | >=3.9 | present-or-researched | oprypin/mkdocs-gen-files |
| mkdocs-markmap | plugin | markmap | mkdocs-markmap | 2.5.2 | 2021 | 2025 | >=3.7 | present-or-researched | markmap/mkdocs-markmap |
| nbconvert | plugin | nbconvert | mkdocs-nbconvert | 0.5 | 2020 | 2025 | >=3.8 | ignore-unless-needed | tanbro/mkdocs-nbconvert |
| mknotebooks | plugin | mknotebooks | mknotebooks | 0.8.0 | 2018 | 2023 |  | ignore-unless-needed | greenape/mknotebooks |
| mkdocs-jupyter | plugin | mkdocs-jupyter | mkdocs-jupyter | 0.26.3 | 2019 | 2026 | >=3.9 | ignore-unless-needed | danielfrg/mkdocs-jupyter |
| mkdocs-jupyterlite | plugin | jupyterlite | mkdocs-jupyterlite | 0.4.1 | 2025 | 2025 | >=3.9 | ignore-unless-needed | NickCrews/mkdocs-jupyterlite |
| codeyaml | plugin | codeyaml | mkdocs-codeyaml-plugin | 0.0.16 | 2019 | 2019 | >=2.7.9,!=3.0.*,!=3.1.*,!=3.2.*,!=3.3.* | ignore-unless-needed | textileio/mkdocs-codeyaml-plugin |
| markdown-filter | plugin | markdown-filter | mkdocs-markdown-filter | 0.1.1 | 2019 | 2019 | >=2.7 | ignore-unless-needed | byrnereese/mkdocs-markdown-filter |
| user-defined-values | plugin | user-defined-values | mkdocs-user-defined-values | 0.0.5 | 2020 | 2020 | >=3, <4 | ignore-unless-needed | rahult/mkdocs-user-defined-values |
| mkdocs_protobuf | plugin | mkdocs_protobuf | mkdocs-protobuf | 0.1.0 | 2021 | 2022 | >=3.6 | ignore-unless-needed | rymurr/mkdocs-protobuf |
| markdown-exec | plugin | markdown-exec | markdown-exec | 1.12.1 | 2022 | 2025 | >=3.10 | present-or-researched | pawamoy/markdown-exec |
| mkjsfiddle | plugin | jsfiddle | mkjsfiddle | 1.0.1 | 2020 | 2023 | >=3.8, <4 | ignore-unless-needed | stadiamaps/mkjsfiddle |
| meta-manager | plugin | meta-manager | mkdocs-meta-manager | 1.1.0 | 2022 | 2025 | >=3.4 | ignore-unless-needed | timmeinerzhagen/mkdocs-meta-manager |
| Entangled | plugin | entangled | mkdocs-entangled-plugin | 0.6.0 | 2023 | 2025 | <4,>=3.12 | ignore-unless-needed | entangled/mkdocs-plugin |
| Termynal | plugin | termynal | termynal | 0.14.0 | 2020 | 2026 | >=3.9 | ignore-unless-needed | termynal/termynal.py |
| placeholder | plugin | placeholder | mkdocs-placeholder-plugin | 0.6.0 | 2022 | 2026 | >=3.9 | ignore-unless-needed | six-two/mkdocs-placeholder-plugin |
| mkdocs-data-plugin | plugin | data | mkdocs-data-plugin | 0.3.0 | 2024 | 2026 | >=3.8 | ignore-unless-needed | joapuiib/mkdocs-data-plugin |
| mkdocs-marimo | plugin | marimo | mkdocs-marimo | 0.2.1 | 2024 | 2025 | >=3.9 | ignore-unless-needed | marimo-team/mkdocs-marimo |

## git-info (12)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| recently-updated | plugin | recently-updated | mkdocs-recently-updated-docs | 1.7 | 2025 | 2026 | >=3.7 | ignore-unless-needed | jaywhj/mkdocs-recently-updated-docs |
| document-dates | plugin | document-dates | mkdocs-document-dates | 3.7.4 | 2025 | 2026 | >=3.7 | ignore-unless-needed | jaywhj/mkdocs-document-dates |
| branchcustomization | plugin | branchcustomization | mkdocs-branchcustomization-plugin | 0.1.3 | 2019 | 2019 | >=3.6 | ignore-unless-needed | effigies/mkdocs-branchcustomization-plugin |
| git-revision-date-localized | plugin | git-revision-date-localized | mkdocs-git-revision-date-localized-plugin | 1.5.1 | 2019 | 2026 | >=3.10 | present-or-researched | timvink/mkdocs-git-revision-date-localized-plugin |
| git-revision-date | plugin | git-revision-date | mkdocs-git-revision-date-plugin | 0.3.2 | 2018 | 2022 | >=3.4 | ignore-unless-needed | zhaoterryy/mkdocs-git-revision-date-plugin |
| git-authors | plugin | git-authors | mkdocs-git-authors-plugin | 0.10.0 | 2019 | 2025 | >=3.8 | present-or-researched | timvink/mkdocs-git-authors-plugin |
| git-committers-2 | plugin | git-committers | mkdocs-git-committers-plugin-2 | 2.5.0 | 2019 | 2025 | <4,>=3.8 | ignore-unless-needed | ojacques/mkdocs-git-committers-plugin-2 |
| git-committers | plugin | git-committers | mkdocs-git-committers-plugin | 0.2.3 | 2018 | 2023 | >=3.5 | present-or-researched | byrnereese/mkdocs-git-committers-plugin |
| git-latest-release | plugin | git-latest-release | mkdocs-latest-release-plugin | 0.1.2 | 2019 | 2019 | >=3.4 | ignore-unless-needed | agarthetiger/mkdocs_latest_release_plugin |
| Github-Links | markdown | mdx_gh_links | mdx-gh-links | 0.4 | 2017 | 2023 |  | ignore-unless-needed | Python-Markdown/github-links |
| mkdocs-git-latest-changes-plugin | plugin | git-latest-changes | mkdocs-git-latest-changes-plugin | 0.0.23 | 2023 | 2025 | >=3.9 | ignore-unless-needed | tombreit/mkdocs-git-latest-changes-plugin |
| Github Releaase Changelog | plugin | mkdocs_github_changelog | mkdocs-github-changelog | 0.1.0 | 2023 | 2023 | >3.7 | ignore-unless-needed | djpugh/mkdocs_github_changelog |

## html-css (16)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| docstyler | plugin | docstyler |  |  |  |  |  | ignore-unless-needed | hfagerlund/mkdocs-docstyler-plugin |
| mkdocs-add-teaser | plugin | mkdocs-add-teaser | mkdocs-add-teaser | 0.9.1 | 2019 | 2022 | >=2.7 | ignore-unless-needed | wilhelmer/mkdocs-add-teaser |
| mkdocs_safe_text | plugin | mkdocs_safe_text | mkdocs-safe-text-plugin | 1.6.1 | 2018 | 2024 | >=3.9 | ignore-unless-needed | raimon49/mkdocs-safe-text-plugin |
| minify | plugin | minify | mkdocs-minify-plugin | 0.8.0 | 2018 | 2024 | >=3.8 | present-or-researched | byrnereese/mkdocs-minify-plugin |
| bootstrap-tables | plugin | bootstrap-tables | mkdocs-bootstrap-tables-plugin | 0.1.1 | 2018 | 2020 | >=3.5 | ignore-unless-needed | byrnereese/mkdocs-bootstrap-tables-plugin |
| add-number | plugin | add-number | mkdocs-add-number-plugin | 1.2.2 | 2019 | 2020 | >=3.5 | ignore-unless-needed | ignorantshr/mkdocs-add-number-plugin |
| enumerate-headings | plugin | enumerate-headings | mkdocs-enumerate-headings-plugin | 0.7.0 | 2020 | 2026 | >=3.7 | present-or-researched | timvink/mkdocs-enumerate-headings-plugin |
| minify-html | plugin | minify_html | mkdocs-minify-html-plugin | 0.3.10 | 2023 | 2026 | >=3.10 | ignore-unless-needed | monosans/mkdocs-minify-html-plugin |
| toggle-sidebar | plugin | toggle-sidebar | mkdocs-toggle-sidebar-plugin | 0.0.9 | 2023 | 2025 | >=3.9 | ignore-unless-needed | six-two/mkdocs-toggle-sidebar-plugin |
| mkdocs-extra-sass-plugin | plugin | extra-sass | mkdocs-extra-sass-plugin | 0.1.0 | 2021 | 2021 | >=3.6 | ignore-unless-needed | orzih/mkdocs-extra-sass-plugin |
| mkdocs-link-embeds | plugin | link-embeds | mkdocs-link-embeds-plugin | 0.2.0 | 2024 | 2024 | >=2.7 | ignore-unless-needed | Aetherinox/mkdocs-link-embeds |
| Publisher for MkDocs - social | plugin | pub-social | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | mkdocs-publisher/mkdocs-publisher |
| Publisher for MkDocs - minifier | plugin | pub-minifier | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | mkdocs-publisher/mkdocs-publisher |
| MkDocs Pygments | plugin | pygments |  |  |  |  |  | ignore-unless-needed | pawamoy/mkdocs-pygments |
| mkdocs-ai-summary | plugin | ai-summary | mkdocs-ai-summary | 0.2.6 | 2024 | 2024 | >=3.10 | ignore-unless-needed | AIboy996/mkdocs-ai-summary |
| mk-append-to-head | plugin | mk-append-to-head | mk-append-to-head | 0.0.1 | 2025 | 2025 | >=3.9 | ignore-unless-needed | marcelaodev/mk-append-to-head |

## integrations (13)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| swagger | plugin | swagger |  |  |  |  |  | ignore-unless-needed | allevo/mkdocs-swagger-plugin |
| mkdocs-render-swagger-plugin | plugin | render_swagger | mkdocs-render-swagger-plugin | 0.1.2 | 2020 | 2024 | >=3.8 | ignore-unless-needed | bharel/mkdocs-render-swagger-plugin |
| factsheet | plugin | factsheet |  |  |  |  |  | ignore-unless-needed | inuits/mkdocs-factsheet |
| mkdocs-coverage | plugin | coverage | mkdocs-coverage | 2.0.0 | 2021 | 2025 | >=3.9 | ignore-unless-needed | pawamoy/mkdocs-coverage |
| MkDocs Backend for Foliant | - |  | foliantcontrib.mkdocs | 1.0.15 | 2017 | 2022 |  | ignore-unless-needed | foliant-docs/foliantcontrib.mkdocs |
| MkDocs Swagger UI Tag | plugin | swagger-ui-tag | mkdocs-swagger-ui-tag | 0.8.0 | 2022 | 2026 | >=3.8 | ignore-unless-needed | blueswen/mkdocs-swagger-ui-tag |
| MkDocs Dependency License Information | plugin | mkdocs_licenseinfo | mkdocs-licenseinfo | 1.0.0 | 2023 | 2026 | >=3.9 | ignore-unless-needed | djpugh/mkdocs_licenseinfo |
| Publisher for MkDocs - obsidian | plugin | pub-obsidian | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | mkdocs-publisher/mkdocs-publisher |
| MkDocs asciinema-player | plugin | asciinema-player | mkdocs-asciinema-player | 1.1.0 | 2023 | 2026 | <4,>=3.10 | ignore-unless-needed | pa-decarvalho/mkdocs-asciinema-player |
| Vercel Password Protection | plugin | vercel_pw | mkdocs-vercel-pw-plugin | 0.1.0 | 2024 | 2024 | >=3.9 | reject-security-model | six-two/mkdocs-vercel-pw-plugin |
| mkdocs-llmstxt | plugin | llmstxt | mkdocs-llmstxt | 0.5.0 | 2025 | 2025 | >=3.10 | candidate-ai-docs | pawamoy/mkdocs-llmstxt |
| mkdocs-mcp | plugin | mcp | mkdocs-mcp | 0.1.3 | 2025 | 2025 | >=3.12 | candidate-ai-docs | ubaumann/mkdocs-mcp |
| mkdocs-copy-to-llm | plugin | copy-to-llm | mkdocs-copy-to-llm | 0.2.10 | 2025 | 2026 | >=3.9 | candidate-ai-docs | leonardocustodio/mkdocs-copy-to-llm |

## i18n-l10n (3)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| static-i18n | plugin | i18n | mkdocs-static-i18n | 1.3.1 | 2021 | 2026 | >=3.8 | present-or-researched | ultrabug/mkdocs-static-i18n |
| mkdocs-mdpo | plugin | mdpo | mkdocs-mdpo-plugin | 0.0.27 | 2021 | 2022 | >=3.6 | candidate-governance | mondeja/mkdocs-mdpo-plugin |
| Mkdocs translations plugin | plugin | translations | mkdocs-translations | 0.1.1 | 2021 | 2021 | >=3.8,<4.0 | candidate-governance |  |

## links-refs (24)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Autolink References | plugin | autolink_references | autolink-references-mkdocs-plugin | 0.2.2 | 2020 | 2023 | >=3.8 | present-or-researched | theskumar/autolink-references-mkdocs-plugin |
| ArgRef | plugin | argref | mkdocs-argref-plugin | 0.5.0 | 2024 | 2024 | >=3.8 | evaluate-if-needed | rhshadrach/mkdocs-argref-plugin |
| autorefs | plugin | autorefs | mkdocs-autorefs | 1.4.4 | 2021 | 2026 | >=3.9 | present-or-researched | mkdocstrings/autorefs |
| ezlinks | plugin | ezlinks | mkdocs-ezlinks-plugin | 0.1.14 | 2021 | 2022 | >=3.6 | evaluate-if-needed | orbikm/mkdocs-ezlinks-plugin |
| autolinks | plugin | autolinks | mkdocs-autolinks-plugin | 0.7.1 | 2020 | 2023 | >=3.4 | evaluate-if-needed | zachhannum/mkdocs-autolinks-plugin |
| ezglossary | plugin | ezglossary | mkdocs-ezglossary-plugin | 2.1.0 | 2023 | 2025 |  | evaluate-if-needed | realtimeprojects/mkdocs-ezglossary |
| roamlinks | plugin | roamlinks | mkdocs-roamlinks-plugin | 0.3.2 | 2020 | 2023 | >=3.6 | evaluate-if-needed | Jackiexiao/mkdocs-roamlinks-plugin |
| abs-to-rel | plugin | abs-to-rel | mkdocs-abs-rel-plugin | 0.2.4 | 2018 | 2019 |  | evaluate-if-needed | sander76/mkdocs-abs-rel-plugin |
| webcontext | plugin | webcontext | mkdocs-webcontext-plugin | 0.1.1 | 2021 | 2025 |  | evaluate-if-needed | Darrelk/mkdocs-webcontext-plugin |
| Mkdocs-Addresses | plugin | mkdocs-addresses | mkdocs-addresses | 0.5.6 | 2023 | 2026 | <4.0,>=3.8 | evaluate-if-needed | frederic-zinelli/mkdocs-addresses |
| emailprotect | plugin | emailprotect |  |  |  |  |  | evaluate-if-needed | rkoe/mkdocs-emailprotect |
| mkdocs-redirects | plugin | redirects | mkdocs-redirects | 1.2.3 | 2019 | 2026 | >=3.10 | present-or-researched | mkdocs/mkdocs-redirects |
| htmlproofer | plugin | htmlproofer | mkdocs-htmlproofer-plugin | 1.5.0 | 2018 | 2026 | >=3.10 | present-or-researched | manuzhang/mkdocs-htmlproofer-plugin |
| tooltipster-links | plugin | tooltipster-links | mkdocs-tooltipster-links-plugin | 0.1.0 | 2020 | 2020 | >=2.7 | evaluate-if-needed | zachhannum/mkdocs-tooltipster-links-plugin |
| alternate-link | plugin | alternate-link |  |  |  |  |  | evaluate-if-needed | cmitu/mkdocs-altlink-plugin |
| mkdocs-issues-plugin | plugin | mkdocs-issues-plugin | mkdocs-issues-plugin | 0.1.2 | 2024 | 2024 | >=3.8 | evaluate-if-needed | mihaigalos/mkdocs-issues-plugin |
| mkdocs-alias-plugin | plugin | alias | mkdocs-alias-plugin | 0.11.1 | 2022 | 2026 | >=3.0 | evaluate-if-needed | eddyluten/mkdocs-alias-plugin |
| Wikilink Plus | markdown | mdx_wikilink_plus | mdx-wikilink-plus | 1.4.1 | 2018 | 2022 |  | evaluate-if-needed | neurobin/mdx_wikilink_plus |
| unused-files | plugin | unused_files | mkdocs-unused-files | 0.2.0 | 2022 | 2023 | >=2.7 | evaluate-if-needed | wilhelmer/mkdocs-unused-files |
| link-marker | plugin | link-marker | mkdocs-link-marker | 0.3.0 | 2023 | 2026 | >=3.4 | evaluate-if-needed | timmeinerzhagen/mkdocs-link-marker |
| mkdocs-open-in-new-tab | plugin | open-in-new-tab | mkdocs-open-in-new-tab | 1.0.8 | 2023 | 2024 | >=3.7 | present-or-researched | JakubAndrysek/mkdocs-open-in-new-tab |
| mkdocs-site-urls | plugin | site-urls | mkdocs-site-urls | 0.3.1 | 2023 | 2025 | >=3.7 | evaluate-if-needed | OctoPrint/mkdocs-site-urls |
| bibtex | plugin | bibtex | mkdocs-bibtex | 4.4.0 | 2019 | 2025 | >=3.6 | present-or-researched | shyamd/mkdocs-bibtex |
| MkDocs Backlinks Section Plugin | plugin | backlinks_section | mkdocs-backlinks-section-plugin | 0.0.10 | 2024 | 2026 | >=3.9 | evaluate-if-needed | six-two/mkdocs-backlinks-section-plugin |

## markdown (28)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| markdown-callouts | markdown | callouts, github-callouts | markdown-callouts | 0.4.0 | 2021 | 2024 | >=3.8 | present-or-researched | oprypin/markdown-callouts |
| mkdocs-callouts | plugin | callouts | mkdocs-callouts | 1.16.0 | 2022 | 2025 | >=3.8 | evaluate-if-needed | sondregronas/mkdocs-callouts |
| PyMdown Extensions | markdown | pymdownx.arithmatex, pymdownx.b64, pymdownx.betterem, pymdownx.blocks.admonition, pymdownx.blocks.definition, pymdownx.blocks.details, pymdownx.blocks.html, pymdownx.blocks.tab, pymdownx.caret, pymdownx.critic, pymdownx.details, pymdownx.emoji, pymdownx.escapeall, pymdownx.extra, pymdownx.highlight, pymdownx.inlinehilite, pymdownx.keys, pymdownx.magiclink, pymdownx.mark, pymdownx.pathconverter, pymdownx.progressbar, pymdownx.saneheaders, pymdownx.smartsymbols, pymdownx.snippets, pymdownx.striphtml, pymdownx.superfences, pymdownx.tabbed, pymdownx.tasklist, pymdownx.tilde | pymdown-extensions | 10.21.2 | 2015 | 2026 | >=3.9 | present-or-researched | facelessuser/pymdown-extensions |
| Math extension | markdown | mdx_math | python-markdown-math | 0.9 | 2015 | 2025 | >=3.9 | evaluate-if-needed | mitya57/python-markdown-math |
| Mdx Truly Sane Lists | markdown | mdx_truly_sane_lists | mdx-truly-sane-lists | 1.3 | 2018 | 2022 |  | evaluate-if-needed | radude/mdx_truly_sane_lists |
| Breakless Lists | markdown | mdx_breakless_lists | mdx-breakless-lists | 1.0.1 | 2020 | 2020 |  | evaluate-if-needed | adamb70/mdx-breakless-lists |
| Tweetable quotes | markdown | tweetable.extension | markdown-tweetable | 1.4.0 | 2014 | 2019 |  | evaluate-if-needed | max-arnold/markdown-tweetable |
| markdown-del-ins | markdown | markdown_del_ins | markdown-del-ins | 1.0.0 | 2020 | 2020 |  | evaluate-if-needed | honzajavorek/markdown-del-ins |
| mkpatcher | markdown | mkpatcher | mkpatcher | 1.0.2 | 2020 | 2020 | >=3.6 | evaluate-if-needed | ofek/mkpatcher |
| YAML metadata | markdown | full_yaml_metadata | markdown-full-yaml-metadata | 2.2.1 | 2017 | 2023 | >=3.8.1,<4.0.0 | evaluate-if-needed | sivakov512/python-markdown-full-yaml-metadata |
| HEARTBEATS Flavored Markdown | markdown | hbfm.inline_coloring, hbfm.inline_list, hbfm.number_headers, hbfm.quote_uri_hash | hbfm | 1.0.0 | 2017 | 2018 |  | evaluate-if-needed | heartbeatsjp/markdown-extension-hbfm |
| Markdown Inline Graphviz | markdown | markdown_inline_graphviz | markdown-inline-graphviz-extension | 1.1.3 | 2019 | 2025 | >=3.6 | evaluate-if-needed | cesaremorel/markdown-inline-graphviz |
| markdown-katex | markdown | markdown_katex | markdown-katex | 202406.1035 | 2019 | 2024 | >=2.7 | evaluate-if-needed | mbarkhau/markdown-katex |
| python-asciimathml | markdown | mdx_asciimathml | asciimathml | 0.9.5.1 | 2010 | 2016 |  | evaluate-if-needed | ShadowKyogre/python-asciimathml |
| Django Static Image | markdown | django_static_image | markdown-djangostaticimage | 0.1 | 2017 | 2017 |  | evaluate-if-needed |  |
| markdown-icons | markdown | iconfonts | markdown-iconfonts | 3.0.0 | 2018 | 2018 |  | evaluate-if-needed | MadLittleMods/markdown-icons |
| MarkdownSuperscript | markdown | superscript | MarkdownSuperscript | 2.1.1 | 2014 | 2018 |  | evaluate-if-needed | jambonrose/markdown_superscript_extension |
| MarkdownSubscript | markdown | subscript | MarkdownSubscript | 2.1.1 | 2014 | 2018 |  | evaluate-if-needed | jambonrose/markdown_subscript_extension |
| markdown_sub_sup | markdown | markdown_sub_sup | markdown-sub-sup | 0.0.3 | 2023 | 2023 |  | evaluate-if-needed | alberic89/markdown_sub_sup |
| KBD Extension | markdown | kbdextension | kbdextension | 1.0.1 | 2020 | 2020 |  | evaluate-if-needed | RickTalken/kbdextension |
| markdown-emdash | markdown | mdx_emdash | markdown-emdash | 0.2.0 | 2018 | 2023 |  | evaluate-if-needed | czue/markdown-emdash |
| Semantic Data Extension | markdown | mdx_semanticdata | mdx-semanticdata | 1.1 | 2012 | 2012 |  | evaluate-if-needed | aleray/mdx_semanticdata |
| Semantic WikiLinks Extension | markdown | mdx_semanticwikilinks | mdx-semanticwikilinks | 1.1.1 | 2012 | 2012 |  | evaluate-if-needed | aleray/mdx_semanticwikilinks |
| Cite Extension | markdown | mdx_cite | mdx-cite | 1.0 | 2012 | 2012 |  | evaluate-if-needed | aleray/mdx_cite |
| Markdown Grid Tables | markdown | markdown_grid_tables | markdown-grid-tables | 0.6.0 | 2022 | 2025 | >=3.7 | evaluate-if-needed | WillDaSilva/markdown_grid_tables |
| Markdown Checklist | markdown | markdown_checklist.extension | markdown-checklist | 0.4.4 | 2013 | 2022 |  | evaluate-if-needed | FND/markdown-checklist |
| caption | markdown | caption, image_captions, table_captions |  |  |  |  |  | evaluate-if-needed | flywire/caption |
| Markdown PyCon | markdown | pycon |  |  |  |  |  | evaluate-if-needed | pawamoy/markdown-pycon |

## nav-pages (30)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exclude | plugin | exclude | mkdocs-exclude | 1.0.2 | 2019 | 2019 |  | ignore-unless-needed | apenwarr/mkdocs-exclude |
| select-files | plugin | select-files | mkdocs-select-files | 0.4.0 | 2019 | 2020 |  | ignore-unless-needed | supcik/mkdocs-select-files |
| awesome-nav | plugin | awesome-nav | mkdocs-awesome-nav | 3.3.0 | 2025 | 2025 | >=3.10 | present-or-researched | lukasgeiter/mkdocs-awesome-nav |
| mkdocs-nav-enhancements | plugin | mkdocs-nav-enhancements | mkdocs-nav-enhancements | 0.9.1 | 2019 | 2019 |  | ignore-unless-needed | Rylon/mkdocs-nav-enhancements |
| section-index | plugin | section-index | mkdocs-section-index | 0.3.12 | 2020 | 2026 | >=3.10 | candidate-navigation | oprypin/mkdocs-section-index |
| literate-nav | plugin | literate-nav | mkdocs-literate-nav | 0.6.3 | 2020 | 2026 | >=3.9 | present-or-researched | oprypin/mkdocs-literate-nav |
| encryptcontent | plugin | encryptcontent | mkdocs-encryptcontent-plugin | 3.1.0 | 2019 | 2025 | >=3.5 | present-or-researched | unverbuggt/mkdocs-encryptcontent-plugin |
| awesome-list | plugin | awesome-list |  |  |  |  |  | ignore-unless-needed | carlosperate/mkdocs-awesome-list-plugin |
| toc-sidebar | plugin | toc-sidebar | mkdocs-toc-sidebar-plugin | 0.1.0 | 2020 | 2020 | >=2.7 | ignore-unless-needed | zachhannum/mkdocs-toc-sidebar-plugin |
| mkdocs-simple-hooks | plugin | mkdocs-simple-hooks | mkdocs-simple-hooks | 0.1.5 | 2020 | 2022 |  | ignore-unless-needed | aklajnert/mkdocs-simple-hooks |
| schema-reader | plugin | schema_reader | mkdocs-schema-reader | 0.11.1 | 2020 | 2021 | >=3.6 | ignore-unless-needed | magicaljellybeans/mkdocs_schema_reader |
| pagenav-generator | plugin | pagenav-generator |  |  |  |  |  | ignore-unless-needed | Andre601/mkdocs-pagenav-generator |
| mkdocs-categories-plugin | plugin | categories | mkdocs-categories-plugin | 0.6.0 | 2022 | 2026 | >=3.10 | candidate-navigation | eddyluten/mkdocs-categories-plugin |
| filename-title | plugin | filename_title |  |  |  |  |  | ignore-unless-needed | mipro98/mkdocs-filename-title-plugin |
| mkdocs-title-casing-plugin | plugin | title-casing | mkdocs-title-casing-plugin | 0.2.0 | 2021 | 2021 | >=3.6 | ignore-unless-needed | mattchristopher314/mkdocs-title-casing-plugin |
| MkRefs | plugin | mkrefs | mkrefs | 0.2.0 | 2021 | 2021 | >=3.6 | ignore-unless-needed | DerwenAI/mkrefs |
| mkdocs-pug | - |  | mkdocs-pug | 0.0.2 | 2021 | 2021 | >3.7 | ignore-unless-needed | vzhong/mkdocs_pug |
| SWAN Gallery | plugin | swangallery | mkdocs-swangallery | 0.0.6 | 2020 | 2023 |  | ignore-unless-needed | swan-cern/mkdocs-swangallery |
| mkdocs-gallery | plugin | gallery | mkdocs-gallery | 0.10.4 | 2021 | 2024 |  | ignore-unless-needed | smarie/mkdocs-gallery |
| file-filter | plugin | file-filter | mkdocs-file-filter-plugin | 0.2.0 | 2023 | 2024 | >=3.9,<4.0 | ignore-unless-needed | DariuszPorowski/mkdocs-file-filter-plugin |
| mkdocs-nav-weight | plugin | mkdocs-nav-weight | mkdocs-nav-weight | 0.3.0 | 2022 | 2025 | >=3.7 | ignore-unless-needed | shu307/mkdocs-nav-weight |
| mkdocs-live-edit-plugin | plugin | live-edit | mkdocs-live-edit-plugin | 0.4.1 | 2023 | 2026 | >=3.10 | ignore-unless-needed | eddyluten/mkdocs-live-edit-plugin |
| include directory to navigation | plugin | include_dir_to_nav | mkdocs-include-dir-to-nav | 1.2.0 | 2021 | 2022 | >=3.6 | ignore-unless-needed | mysiki/mkdocs_include_dir_to_nav |
| mkdocs-breadcrumbs-plugin | plugin | mkdocs-breadcrumbs-plugin | mkdocs-breadcrumbs-plugin | 0.1.14 | 2024 | 2025 | >=3.8 | candidate-navigation | mihaigalos/mkdocs-breadcrumbs-plugin |
| mkdocs-pagetree-plugin | plugin | pagetree | mkdocs-pagetree-plugin | 0.0.17 | 2023 | 2025 | >=3.9 | ignore-unless-needed | tombreit/mkdocs-pagetree-plugin |
| vim-md-tags | plugin | vim-md-tags | mkdocs-vim-md-tags-plugin | 0.2.0 | 2020 | 2020 | >=2.7 | ignore-unless-needed | zachhannum/mkdocs-vim-md-tags-plugin |
| Publisher for MkDocs - meta | plugin | pub-meta | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | ignore-unless-needed | mkdocs-publisher/mkdocs-publisher |
| MkDocs Remove Sections Plugin | plugin | remove_sections | mkdocs-remove-sections-plugin | 0.1.0 | 2024 | 2024 | >=3.9 | ignore-unless-needed | six-two/mkdocs-remove-sections-plugin |
| mkdocs-navsorted-plugin | plugin | navsorted | mkdocs-navsorted-plugin | 1.0.0 | 2025 | 2025 | >=3.10 | ignore-unless-needed | idlesign/mkdocs-navsorted-plugin |
| authors | plugin | authors | mkdocs-authors-plugin | 0.1.0 | 2025 | 2025 | >=3.7 | ignore-unless-needed | thomaszwagerman/mkdocs-authors-plugin |

## quality (6)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mkdocs-spellcheck | plugin | spellcheck | mkdocs-spellcheck | 1.2.1 | 2022 | 2026 | >=3.10 | candidate-governance | pawamoy/mkdocs-spellcheck |
| mkdocs-code-validator | plugin | code-validator | mkdocs-code-validator | 0.2.1 | 2021 | 2026 | >=3.9 | candidate-governance | oprypin/mkdocs-code-validator |
| mkdocs-codecheck | - |  | mkdocs-codecheck | 0.9.5 | 2021 | 2021 | >=3.7 | candidate-governance | byrnereese/codechecker-mkdocs |
| Link Checker | - |  | mkdocs-linkcheck | 1.0.6 | 2021 | 2021 | >=3.7 | candidate-governance | byrnereese/linkchecker-mkdocs |
| mktestdocs | - |  | mktestdocs | 0.2.5 | 2020 | 2025 | >=3.8 | candidate-governance | koaning/mktestdocs |
| MkDocs-Test | plugin | test | mkdocs-test | 0.6.0 | 2024 | 2025 | >=3.8 | candidate-governance | fralau/mkdocs-test |

## search-toc (6)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mkdocs-task-collector | plugin | task-collector | mkdocs-task-collector | 0.1.14 | 2024 | 2024 | >=3.6 | ignore-unless-needed | costantinoai/mkdocs-task-collector |
| localsearch | plugin | localsearch | mkdocs-localsearch | 0.9.2 | 2019 | 2022 | >=3.5 | ignore-unless-needed | wilhelmer/mkdocs-localsearch |
| exclude-search | plugin | exclude-search | mkdocs-exclude-search | 0.6.6 | 2020 | 2023 | >=3.6 | present-or-researched | chrieke/mkdocs-exclude-search |
| tags | plugin | tags | mkdocs-plugin-tags | 1.0.2 | 2021 | 2021 | >=3.6 | ignore-unless-needed | jldiaz/mkdocs-plugin-tags |
| tags | plugin | autotag | mkdocs-auto-tag-plugin | 0.1.3 | 2022 | 2023 | >=3.9 | ignore-unless-needed | six-two/mkdocs-auto-tag-plugin |
| extract listings | plugin | extract_listings | mkdocs-extract-listings-plugin | 0.2.1 | 2023 | 2025 | >=3.9 | ignore-unless-needed | six-two/mkdocs-extract-listings-plugin |

## site-conversion (11)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mkdocs-with-pdf | plugin | with-pdf | mkdocs-with-pdf | 0.9.3 | 2020 | 2021 | >=3.6 | defer-heavy-export | orzih/mkdocs-with-pdf |
| mkpdfs | plugin | mkpdfs | mkpdfs-mkdocs | 1.0.1 | 2019 | 2019 | >=3.4 | defer-heavy-export | comwes/mkpdfs-mkdocs-plugin |
| pdf-export | plugin | pdf-export | mkdocs-pdf-export-plugin | 0.5.10 | 2018 | 2021 | >=3.5 | present-or-researched | zhaoterryy/mkdocs-pdf-export-plugin |
| print-site | plugin | print-site | mkdocs-print-site-plugin | 2.8 | 2020 | 2025 | >=3.8 | present-or-researched | timvink/mkdocs-print-site-plugin |
| mk2pdf-export | plugin | mk2pdf-export | mkdocs-mk2pdf-plugin | 0.1.5 | 2020 | 2020 | >=3.4 | defer-heavy-export | HaoLiuHust/mkdocs-mk2pdf-plugin |
| pdf-with-js | plugin | pdf-with-js | mkdocs-pdf-with-js-plugin | 0.1.3 | 2020 | 2021 | >=3.4 | defer-heavy-export | smaxtec/mkdocs-pdf-with-js-plugin |
| helm | plugin | helm-repo | mkdocs-helm | 1.0.2 | 2018 | 2018 |  | ignore-unless-needed | M00nF1sh/mkdocs-helm |
| mkdocs-pandoc | - |  | mkdocs-pandoc | 0.2.6 | 2015 | 2016 |  | defer-heavy-export | jgrassler/mkdocs-pandoc |
| mkdocs-autozip | plugin | autozip | mkdocs-autozip | 0.2.1 | 2020 | 2022 |  | present-or-researched | martinohanlon/mkdocs_autozip |
| mkdocs-zip-folders | plugin | zip_folders | mkdocs-zip-folders | 1.0.5 | 2023 | 2025 | >=3.7 | ignore-unless-needed | JakubAndrysek/mkdocs-zip-folders |
| mkdocs-exporter | plugin | exporter | mkdocs-exporter | 6.2.0 | 2023 | 2024 | <4,>=3.9 | defer-heavy-export | adrienbrignon/mkdocs-exporter |

## site-management (22)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| markdown-docs | project |  |  |  |  |  |  | candidate-governance | ldeluigi/markdown-docs |
| mkdocs-multirepo-plugin | plugin | multirepo | mkdocs-multirepo-plugin | 0.8.3 | 2022 | 2024 |  | candidate-governance | jdoiro3/mkdocs-multirepo-plugin |
| monorepo | plugin | monorepo | mkdocs-monorepo-plugin | 1.1.2 | 2019 | 2025 | >=3.9 | candidate-governance | backstage/mkdocs-monorepo-plugin |
| multirepo | - |  | mkdocs-multirepo | 0.5.2 | 2020 | 2024 | >=3.7,<4.0 | candidate-governance | wilhelmer/mkdocs-multirepo |
| multiple | plugin | multiple | mkdocs-multiple | 0.1 | 2019 | 2019 | >=3.5 | candidate-governance | experimaestro/mkdocs-multiple |
| simple | plugin | simple | mkdocs-simple-plugin | 4.0.0 | 2020 | 2026 | >=3 | candidate-governance | athackst/mkdocs-simple-plugin |
| mkdocs-versioning | plugin | mkdocs-versioning | mkdocs-versioning | 0.4.0 | 2019 | 2021 | >=3.6 | candidate-governance | zayd62/mkdocs-versioning |
| mike | plugin | mike | mike | 2.2.0 | 2017 | 2026 |  | present-or-researched | jimporter/mike |
| mkdocs-new-features-notifier | plugin | mkdocs-new-features-notifier | mkdocs-new-features-notifier | 0.1.6 | 2020 | 2020 | >=3.4 | candidate-governance | kevin-411/mkdocs-new-features-notifier |
| progress | plugin | progress |  |  |  |  |  | candidate-governance | rdilweb/mkdocs-plugin-progress |
| octadocs-adr | plugin | octadocs_adr | octadocs-adr | 0.1.1 | 2021 | 2021 | >=3.8,<3.10 | candidate-governance | octadocs/octadocs-adr |
| MkDocs Merge | - |  | mkdocs-merge | 0.11.0 | 2017 | 2025 |  | candidate-governance | ovasquez/mkdocs-merge |
| mkdocs-yamp | plugin | yamp | mkdocs-yamp | 0.1.2 | 2022 | 2022 | >=2.7 | candidate-governance | boozallen/mkdocs-yamp-plugin |
| mkdocs-exclude-unused-files | plugin | exclude-unused-files | mkdocs-exclude-unused-files | 1.4.1 | 2023 | 2025 | <4.0,>=3.8.1 | candidate-governance | JonasDoesThings/mkdocs-exclude-unused-files |
| mkdocs-exclude-tagged-files | plugin | mkdocs_exclude_tagged_files | mkdocs-exclude-tagged-files | 1.0.4 | 2022 | 2023 |  | candidate-governance | JonasDoesThings/mkdocs-exclude-tagged-files |
| no-sitemap | plugin | no-sitemap | mkdocs-no-sitemap-plugin | 0.0.1 | 2023 | 2023 |  | candidate-governance | leonardehrenfried/mkdocs-no-sitemap-plugin |
| techdocs-core | plugin | techdocs-core | mkdocs-techdocs-core | 1.6.2 | 2020 | 2026 | >=3.9 | candidate-governance | backstage/mkdocs-techdocs-core |
| same-dir | plugin | same-dir | mkdocs-same-dir | 0.1.5 | 2020 | 2026 | >=3.10 | candidate-governance | oprypin/mkdocs-same-dir |
| mkdocs-required-frontmatter-plugin | plugin | required-frontmatter | mkdocs-required-frontmatter-plugin | 0.0.2 | 2024 | 2024 | >=3.8 | candidate-governance | unmc-vcr/mkdocs-required-frontmatter-plugin |
| Publisher for MkDocs - debugger | plugin | pub-debugger | mkdocs-publisher | 1.4.8 | 2023 | 2025 | >=3.9 | candidate-governance | mkdocs-publisher/mkdocs-publisher |
| mkdocs-auto-refresh-build-pages | plugin | auto-refresh-build-pages | mkdocs-auto-refresh-build-pages | 1.0.3 | 2024 | 2025 | >=3.7 | candidate-governance | JakubAndrysek/mkdocs-auto-refresh-build-pages |
| mkdocs-note | plugin | mkdocs-note | mkdocs-note | 3.1.2 | 2025 | 2026 | >=3.12 | candidate-governance | virtualguard101/mkdocs-note |

## snippets-include (9)

| name | type | key | pypi | version | first | latest | py | decision | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| mkdocs-embed-external-markdown | plugin | external-markdown | mkdocs-embed-external-markdown | 3.0.2 | 2022 | 2024 | >=3.9 | evaluate-if-needed | fire1ce/mkdocs-embed-external-markdown |
| codeinclude | plugin | codeinclude | mkdocs-codeinclude-plugin | 0.3.1 | 2020 | 2026 | >=3.11 | evaluate-if-needed | rnorth/mkdocs-codeinclude-plugin |
| snippet | plugin | snippet | mkdocs-snippet-plugin | 1.0.2 | 2019 | 2020 | >=2.7.9,!=3.0.*,!=3.1.*,!=3.2.*,!=3.3.* | evaluate-if-needed | mprivat/mkdocs-snippet-plugin |
| git snippet | plugin | gitsnippet | mkdocs-gitsnippet-plugin | 1.2.0 | 2020 | 2020 | >=2.7.9,!=3.0.*,!=3.1.*,!=3.2.*,!=3.3.* | evaluate-if-needed | SamazoOo/mkdocs-gitsnippet-plugin |
| include-markdown | plugin | include-markdown | mkdocs-include-markdown-plugin | 7.2.2 | 2020 | 2026 | >=3.9 | present-or-researched | mondeja/mkdocs-include-markdown-plugin |
| meta-descriptions | plugin | meta-descriptions | mkdocs-meta-descriptions-plugin | 4.1.0 | 2021 | 2025 | >=3 | present-or-researched | prcr/mkdocs-meta-descriptions-plugin |
| Markdown-Include | markdown | markdown_include.include | markdown-include | 0.8.1 | 2015 | 2023 | >=3.7 | evaluate-if-needed | cmacmackin/markdown-include |
| Mdx Include | markdown | mdx_include | mdx-include | 1.4.2 | 2018 | 2022 |  | evaluate-if-needed | neurobin/mdx_include |
| markdown-version-annotations | markdown | markdown_version_annotations | markdown-version-annotations | 1.0.1 | 2024 | 2024 | <4.0,>=3.7 | evaluate-if-needed | glennmatthews/markdown-version-annotations |

