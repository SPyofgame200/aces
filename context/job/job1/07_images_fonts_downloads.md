# Images, Fonts, And Downloads

## Finding

The asset set is not huge yet, but several files deserve a policy before growth.

Largest source media:

- Virgil.ttf: 151,008 bytes
- aces_favicon.png: 133,228 bytes
- aces_logo.png: 133,228 bytes
- aces_icon.png: 133,228 bytes
- up.png: 51,532 bytes
- down.png: 50,836 bytes
- catup.gif: 30,637 bytes
- catdown.gif: 30,347 bytes
- arrowdown.gif: 17,384 bytes
- arrowup.gif: 17,291 bytes

Largest generated download:

- site/home/download/ACES.zip: 949,595 bytes

## Source Research

web.dev lazy loading:

- lazy-loading offscreen images can reduce bandwidth.
- first viewport and LCP images should stay eager.
- width and height attributes should be present to prevent layout shifts.

Material optimize:

- can scan docs media and optimize PNG/JPG assets.
- supports caching so unchanged media avoids repeated optimization.
- needs image-processing dependencies.

## Why It Matters

The current image weight is manageable, but the project is moving toward more UI labs and visual teaching assets. Without a policy, the site can quietly accumulate:

- oversized PNGs
- animated GIFs where video or CSS would be cheaper
- duplicate logos at the same size
- TTF where WOFF2 is enough for web use
- downloadable archives in production paths

## Suggested Improvements

Image policy:

- Require width and height for content images where practical.
- Keep LCP images eager.
- Use loading="lazy" for offscreen content images only.
- Convert repeated large PNGs where visual quality allows.
- Prefer SVG for simple diagrams and logos if output is smaller.

Font policy:

- Prefer WOFF2 for web loading.
- Keep TTF only if it is needed for downloads, source preservation, or tools.
- Verify whether Virgil.ttf is actually referenced by generated HTML.

Download policy:

- Move large downloads into a deliberate downloads folder.
- Cache downloads with a policy separate from fingerprinted assets.
- Decide whether old source archives should be deployed from the site or from releases.

Optimize plugin policy:

- Keep disabled by default for local authoring.
- Enable in release CI only after dependencies are stable.
- Enable cache.
- Measure before and after output size.

## Edge Cases

- PNG optimization can alter visual fidelity.
- SVG optimization can break embedded metadata or interactivity.
- Animated GIF replacement may reduce compatibility if done carelessly.
- Lazy-loading images without dimensions can increase layout shift.
- Favicons and logos often have special browser caching behavior.

## Validation Plan

- Generate image inventory with dimensions and byte size.
- Check generated HTML for missing width and height on content images.
- Run before and after visual checks for optimized images.
- Compare total site image bytes before and after optimize.
- Test favicon, logo, dark/light theme behavior, and social cards if enabled later.

