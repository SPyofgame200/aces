# Command Contract

## Canonical Count Commands

Count all generated HTML:

```powershell
(Get-ChildItem site -Recurse -File -Filter *.html).Count
```

Count content HTML only:

```powershell
(Get-ChildItem site -Recurse -File -Filter *.html | Where-Object { $_.FullName -notmatch '\\site\\assets\\' }).Count
```

Count pages with an exact feature marker:

```powershell
$marker = 'details class="comparify"'
(Get-ChildItem site -Recurse -File -Filter *.html |
  Where-Object { Select-String -Path $_.FullName -Pattern $marker -SimpleMatch -Quiet }).Count
```

List pages with an exact feature marker:

```powershell
$marker = 'mkdocs-markmap'
Get-ChildItem site -Recurse -File -Filter *.html |
  Where-Object { Select-String -Path $_.FullName -Pattern $marker -SimpleMatch -Quiet } |
  Select-Object -ExpandProperty FullName
```

Count pages using an external domain:

```powershell
$marker = 'https://kroki.io'
(Get-ChildItem site -Recurse -File -Filter *.html |
  Where-Object { Select-String -Path $_.FullName -Pattern $marker -SimpleMatch -Quiet }).Count
```

List public source maps:

```powershell
Get-ChildItem site -Recurse -File *.map | Select-Object FullName,Length
```

List largest generated HTML files:

```powershell
Get-ChildItem site -Recurse -File -Filter *.html |
  Sort-Object Length -Descending |
  Select-Object -First 10 Length,FullName
```

## Exploratory Commands

Fast exploratory scan with `rg`:

```powershell
rg -uu -n --fixed-strings 'mkdocs-markmap' site --glob '*.html'
```

Use this only after the canonical PowerShell counts are established.

## Rule

- PowerShell path enumeration is canonical for counts.
- `rg -uu` is optional for fast exploration and file discovery.
- Final counts should be reproducible with commands that include hidden paths and do not depend on shell quoting tricks.
