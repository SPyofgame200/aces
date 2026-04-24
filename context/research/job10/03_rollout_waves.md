# Rollout Waves

## Wave 0 - Deploy Safety And Measurement Guardrails

Scope:

- deploy guard for forbidden paths under `site`
- representative-page list
- source-map policy decision for default production output
- baseline measurement checklist

Why first:

- performance work is unsafe if deploy output can still contain duplicate sites or accidental debug artifacts

Completion rule:

- no fatal forbidden paths under `site`
- measurement pages are fixed and reusable
- source-map policy is explicit

## Wave 1 - Global JavaScript And Third-Party Scope Reduction

Scope:

- detector-first loading for Mermaid, Markmap, MathJax, Vega, and Tablesort
- remove global Vega stack from plain pages
- quarantine sliderify until authored content exists
- keep jQuery only until the progress-bar path is replaced

Why second:

- current global runtime scope is the broadest network and execution cost

Completion rule:

- plain production pages stop requesting unused diagram, chart, and sort libraries
- feature pages still render correctly

## Wave 2 - CSS Scope Reduction

Scope:

- remove empty configured CSS
- bundle custom admonition CSS
- split rare feature and lab CSS away from plain pages
- keep selector rewrites out of scope unless browser evidence proves need

Why third:

- current request-count problem is proven, while selector micro-tuning is not

Completion rule:

- stylesheet count drops materially on plain pages
- admonition, lab, and feature pages still render acceptably

## Wave 3 - Content Governance And Public Output Cleanup

Scope:

- classify testing pages
- shrink public nav and sitemap noise
- keep search and tag surfaces deliberate
- move raw fixtures out of the default public experience

Why fourth:

- content policy currently drives a large share of public weight

Completion rule:

- testing content has explicit policy
- search and sitemap match that policy

## Wave 4 - Runtime Chrome And Motion Cleanup

Scope:

- gate cursorify, footer bubble, parallax, and heavy tooltips
- add reduced-motion coverage
- repair listener ownership and lifecycle issues

Why fifth:

- motion cleanup matters, but broad feature loading and content governance are bigger first wins

Completion rule:

- decorative runtime is no longer the default baseline for plain pages
- reduced-motion behavior is coherent

## Wave 5 - Delivery Hardening

Scope:

- explicit HTML and `.map` cache policy if still needed
- production canonical redirect timing
- preview-alias policy
- final Pages and custom-domain hardening

Why last:

- delivery rules should follow content and runtime cleanup, not outrun them

Completion rule:

- hosting policy is explicit
- canonical and preview behavior are intentional
