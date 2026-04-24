# Validation Matrix

| Concern | Current evidence | False-positive risk | Validation rule |
| --- | --- | --- | --- |
| Total generated HTML count | 68 from PowerShell enumeration | fast file listers can skip hidden paths | use PowerShell path enumeration for canonical counts |
| Content-page counts | 66 after excluding `site/assets` HTML | asset-side HTML can distort distributions | split content HTML from asset HTML |
| Mermaid pages | 3 pages with `pre class="mermaid"` | markup shape may change if plugin output changes | keep exact marker and file-list sample together |
| Markmap pages | 5 pages with `mkdocs-markmap` | class name can vary; literal marker still present | keep literal marker plus file list |
| Comparify pages | 3 pages with `details class="comparify"` | broad `comparify` hits are polluted by asset names | use details signature, not substring |
| Sliderify usage | 0 pages with `details class="sliderify"` | asset name still appears globally | treat usage as absent until a real markup signature appears |
| Global third-party footprint | unpkg, jsdelivr, fonts, and gtag on 68 pages | domain can exist in inline config or comments | keep page-level counts and one sample page read |
| Public source maps | 4 `.map` files | counts can drift after rebuild | rescan every release wave |
| Historical blocker reuse | `.tmp_check` absent now | old reports can be repeated without recheck | revalidate any old blocker before carrying it forward |
