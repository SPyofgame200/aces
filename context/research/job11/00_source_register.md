# Source Register

## Local Evidence

- `context/research/job1.md`
- `context/research/job3.md`
- `context/research/job5.md`
- `context/research/job6.md`
- `context/research/job7.md`
- `context/research/job8.md`
- `context/research/job9.md`
- `context/research/job10.md`
- `context/research/job_context.md`
- `context/research/job_backlog.md`
- `yml/js.yml`
- `yml/css.yml`
- generated HTML under `site`
- `site/search/search_index.json`
- generated source maps under `site/assets`

## External Sources

- Material customization and `document$`: https://squidfunk.github.io/mkdocs-material/customization/
- Lighthouse resource summary: https://developer.chrome.com/docs/lighthouse/performance/resource-summary
- Lighthouse third-party code impact: https://developer.chrome.com/docs/lighthouse/performance/third-party-summary

## Command Evidence

- `Get-Content context\\research\\job_context.md -Tail 140`
- `Get-Content context\\research\\job_backlog.md -Tail 140`
- `Get-Content context\\research\\job10.md`
- `Get-Content yml\\js.yml`
- `Get-Content yml\\css.yml`
- `(Get-ChildItem site -Recurse -File -Filter *.html).Count`
- marker page-count loops using `Get-ChildItem ... | Where-Object { Select-String -Quiet }`
- external-domain page-count loops using `Select-String -SimpleMatch`
- `Get-ChildItem site -Recurse -File *.map`
- `Get-ChildItem site -Recurse -File -Filter *.html | Sort-Object Length -Descending`
- `Get-Item site\\search\\search_index.json`
