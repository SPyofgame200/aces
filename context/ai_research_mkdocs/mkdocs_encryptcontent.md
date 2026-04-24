# mkdocs-encryptcontent-plugin

Sources:

- https://pypi.org/project/mkdocs-encryptcontent-plugin/

## What It Does

`mkdocs-encryptcontent-plugin` password-protects MkDocs pages by encrypting
generated content during build and decrypting it in the browser.

Current documentation describes:

- AES encryption
- PyCryptodome on the Python side
- Crypto-JS, crypto-es, or Webcrypto on the browser side
- global passwords
- per-page passwords
- password inventories and levels
- optional search index handling

## Current CP4CPP Status

The plugin is commented out in `mkdocs.yml`.

The old commented config includes:

- a hardcoded global password
- old `use_secret` configuration
- custom UI strings
- search index behavior
- encrypted navigation/footer experiments

## Findings

The current plugin documentation says `use_secret` was discontinued. Newer
configuration should use MkDocs `!ENV` values for secrets.

Material search integration is not simple. The plugin documentation discusses
special handling and patching for dynamic encrypted search behavior.

This is not real server-side access control. Static encrypted files are still
publicly downloadable, and weak passwords can be attacked offline.

## Good Uses

- low-stakes early drafts
- internal preview pages where accidental reading should be discouraged
- temporary classroom material with limited sensitivity

## Bad Uses

- private keys
- paid content that must remain protected
- anything requiring real authorization
- content that must not be visible in page titles, nav, metadata, or URLs

## Risks

- false sense of security
- hardcoded passwords in config
- search index leakage or broken search
- browser compatibility issues
- maintenance cost around Material changes

## Decision

Keep disabled. Do not build truly private content into a public static site.
If CP4CPP needs restricted content later, solve access control at hosting or app
level, not with browser-side static-page encryption.
