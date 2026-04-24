# CP4CPP README Research Sources

This fragment records the research anchors used for the I-header plan. It is
not meant to be pasted directly into `README.md`; it is background for future
README and contributor-document writing.

## Source Anchors

### GitHub README expectations

GitHub says a repository README should tell visitors why a project is useful,
what they can do with it, and how they can use it. GitHub also names typical
README concerns: what the project does, why it is useful, how to get started,
where to get help, and who maintains or contributes.

Use for CP4CPP:

- The top-level README should keep the first screen clear.
- Long research and planning should stay in context files and docs, not bloat
  the root README.
- CP4CPP's README should explain expectations around use, contribution,
  maintenance, and license instead of only listing navs.

Source:

- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes

### GitHub contribution guidelines

GitHub recommends contribution guidelines because they help contributors submit
better issues and pull requests, and they save maintainers time by reducing
badly formed submissions.

Use for CP4CPP:

- "Negative-profit" belongs partly in contributor expectations, not only in the
  TL;DR.
- A future `CONTRIBUTING.md` should define what contributors MUST, SHOULD, and
  MAY do before adding content.
- README should point to standards instead of carrying every rule inline.

Source:

- https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors

### Diataxis documentation model

Diataxis separates documentation by user needs: tutorials, how-to guides,
reference, and explanation. The main lesson for CP4CPP is that one format
cannot serve every educational need well.

Use for CP4CPP:

- `doc`, `edu`, `fun`, `gen`, `sim`, `tag`, `yps`, and `cpp` should have
  different roles.
- Repetition across navs can be valid when the user need changes.
- Nav boundaries should be explained as role boundaries, not as arbitrary
  folders.

Source:

- https://diataxis.fr/

### RFC 2119 requirement language

RFC 2119 defines MUST, SHOULD, and MAY as requirement levels. It also warns
that imperative words should be used carefully and sparingly.

Use for CP4CPP:

- MUST should protect structure, trust, correctness, attribution, and
  maintainability.
- SHOULD should define strong defaults that can be overridden with a real reason.
- MAY should define optional freedom that does not damage interoperability or
  project clarity.

Source:

- https://www.rfc-editor.org/rfc/rfc2119

### Licensing and anti-extraction constraints

GitHub's license guidance says open source licenses enable others to use,
change, and distribute a repository. The OSI Open Source Definition says open
source licenses must not prohibit business use or other fields of endeavor.
Creative Commons BY-NC-SA allows sharing and adaptation with attribution,
non-commercial use, and share-alike terms. GNU AGPLv3 is designed for software
where modified network-server versions should provide source to users.

Use for CP4CPP:

- If CP4CPP wants to forbid commercial extraction of educational content, do not
  describe that restriction as OSI open source.
- Separate content license, code license, trademark/identity policy, and
  contributor expectations.
- Use README language to define culture, but use license files for legal
  permissions.
- Prefer "anti-extraction" and "forking with responsibility" over hostile
  anti-leech phrasing.

Sources:

- https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository
- https://opensource.org/osd
- https://creativecommons.org/licenses/by-nc-sa/4.0/
- https://www.gnu.org/licenses/agpl-3.0.en.html

### Competitive-programming documentation patterns

CP-Algorithms demonstrates a broad algorithm-reference structure with topic
navigation and contributor paths. USACO Guide demonstrates guided learning,
curated resources, problemsets, progress tracking, and community support.
KACTL demonstrates compact contest templates with explicit testing and source
tracing concerns.

Use for CP4CPP:

- CP4CPP should not copy one existing model; it should explain how its navs
  cover different jobs.
- `doc` can learn from algorithm reference projects.
- `edu` can learn from roadmap and module projects.
- `fun` and template material need test confidence, author/source tracing, and
  context to avoid misuse.

Sources:

- https://cp-algorithms.com/
- https://usaco.guide/
- https://github.com/kth-competitive-programming/kactl

## Research Conclusions For Header Design

1. A README header should answer a reader need, not only sound impressive.
2. CP4CPP should keep `I.` headers when they clarify structure, but should not
   force a word if the section does not earn its place.
3. The first ten `I` words already form a strong project spine:
   Introduction, Insight, Intent, Issues, Impact, Implementation, Interaction,
   Integration, Identity, Influence.
4. The extra ninety candidates are best treated as a controlled vocabulary for
   future sections, not as a command to create a 100-section README.
5. Each candidate header should specify What, Why, How, MUST, SHOULD, and MAY so
   it can become a real section later without vague filler.
