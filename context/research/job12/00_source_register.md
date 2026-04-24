# Source Register

## Local Evidence

- `context/research/job10.md`
- `context/research/job11.md`
- `context/research/job_context.md`
- `context/research/job_backlog.md`
- generated HTML under `site`
- `site/search/search_index.json`
- `site/assets/javascripts/lunr`

## External Sources

- web.dev performance budgets: https://web.dev/articles/performance-budgets-101?hl=en
- Lighthouse resource summary: https://developer.chrome.com/docs/lighthouse/performance/resource-summary
- Lighthouse third-party code impact: https://developer.chrome.com/docs/lighthouse/performance/third-party-summary

## Command Evidence

- `Test-Path site\\search\\index.html; Test-Path site\\tags\\index.html; Test-Path site\\wiki\\lab\\index.html`
- `Get-ChildItem site -Recurse -File -Filter *.html | Where-Object { $_.FullName -notmatch '\\site\\assets\\' } | Select-Object FullName,Length`
- page-class aggregation command for bytes, scripts, styles, and known remote resource hosts
- representative-page detail command for home, article, lab, testing, fixture, and tag pages
- `Get-Item site\\search\\search_index.json`
- `Get-ChildItem site\\assets\\javascripts\\lunr -Recurse -File | Measure-Object Length -Sum`
- `Get-ChildItem site -Recurse -File -Filter *.html | Sort-Object Length -Descending | Select-Object -First 12 Length,FullName`
- outlier page listing for 35-script pages and 63-style pages
