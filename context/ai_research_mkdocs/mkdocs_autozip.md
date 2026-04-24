# mkdocs-autozip

Sources:

- https://pypi.org/project/mkdocs-autozip/

## What It Does

Creates a zip file containing source content and optionally downloads images for
the zip bundle.

## Current CP4CPP Config

```yaml
autozip:
  source_zip_dir: home/download
  source_zip_file_name: ACES.zip
  add_source_zip_to_nav: False
  download_images: true
  download_image_zip_dir: ACES-images
  verbose: true
```

## CP4CPP Use

Good fit:

- offline learning bundles
- preserving educational material
- sharing CP4CPP content in classrooms or weak-network environments

## Risks

- package appears old and beta
- image downloading can add network dependency
- output still says `ACES.zip`, which may conflict with CP4CPP rename
- licensing and source distribution policy must be clear

## Decision

Keep only if offline/source bundle is a real project goal. Rename output to
CP4CPP when the domain/project rename is finalized.
