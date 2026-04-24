---
tags:
  - Template
  - DP
  - Bitmask
  - Tutorial
title: DP SOS
license: Public domain
---

# Quy hoạch động tổng tập con

<br> <br> <br>
 
{{{!include-markdown './main_figure.md'!}}}

---
## Thông tin cơ bản

{{{!include-markdown './introduction.md'!}}}

---
## Cách cày trâu

{{{!include-markdown './bruteforce_guide.md'!}}}

???+ checkpoint "Tổng quan về trâu"

    {{{!include-markdown './bruteforce_overview.md'!}}}

??? code "Cày trâu bằng đệ quy"
    
    {{{!include-markdown './bruteforce_recursive.md'!}}}

??? code "Cày trâu bằng vòng lặp"

    {{{!include-markdown './bruteforce_iterative.md'!}}}

---
### Độ phức tạp

??? time "Độ phức tạp thời gian: $O(4^k)$"

    ===+ ":material-repeat: Đệ quy"

    === ":material-reiterate: Vòng lặp"

??? space "Độ phức tạp bộ nhớ: $O(2^k)$"

    ===+ ":material-repeat: Đệ quy"

    === ":material-reiterate: Vòng lặp"
