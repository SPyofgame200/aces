# mkdocs-video

Sources:

- https://pypi.org/project/mkdocs-video/

## What It Does

`mkdocs-video` embeds video in MkDocs pages through a Markdown image-like
syntax. The plugin can output HTML video tags and supports configuration for
autoplay, controls, loop, mute, type, and styling.

## Current CP4CPP Status

The plugin is commented out:

```yaml
mkdocs-video:
  is_video: True
  video_muted: True
  video_controls: True
  video_autoplay: False
  video_loop: True
  video_type: ogg
```

The local note says it had incompatibility and possibly crashed on empty pages.

## Good Uses

- screencasts
- interactive tool demos
- short explanation clips

## Risks

- browser media policies
- page weight
- accessibility requirements such as captions and transcripts
- old compatibility issue already noted locally
- videos often age faster than written docs

## Decision

Keep disabled. Use plain HTML embeds or carefully reviewed Markdown for rare
videos. Require captions or text alternatives before adding video-heavy content.
