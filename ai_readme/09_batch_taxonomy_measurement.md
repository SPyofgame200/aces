# Batch 09 - Taxonomy And Measurement

These headers support `tag`, analytics, content indexing, and the graph-like
model of CP knowledge.

## 081. I. INPUTS

- Major: Define the data and material the system consumes.
- Minor: Include problems, tags, editorials, code, attempts, notes, examples,
  and user feedback.
- What: Inputs are the raw material for learning and organization.
- Why: Bad inputs lead to bad taxonomy and misleading guidance.
- How: Validate source, format, scope, and intended use.
- MUST: Record where important inputs came from.
- SHOULD: Normalize repeated fields such as tags and difficulty.
- MAY: Accept rough inputs into research areas before cleanup.

## 082. I. ITEMS

- Major: Define the smallest useful units CP4CPP manages.
- Minor: Include concept nodes, problem entries, snippets, diagrams, templates,
  examples, and lessons.
- What: Items are addressable units of knowledge.
- Why: Reuse requires knowing what can be linked, moved, reviewed, or tested.
- How: Give each item a purpose, type, source, and relation.
- MUST: Avoid mixing unrelated item types without metadata.
- SHOULD: Keep items small enough to reuse.
- MAY: Combine items into larger pages when the path is clear.

## 083. I. INCIDENCE

- Major: Explain relationships between concepts and problems in graph terms.
- Minor: Include nodes, edges, weights, costs, clarity, prerequisites, and
  problem-to-skill relations.
- What: Incidence records which things touch or depend on each other.
- Why: CP4CPP's learning model treats problems as connections between knowledge
  units.
- How: Mark what concept a problem requires, trains, or reveals.
- MUST: Distinguish weak association from true prerequisite.
- SHOULD: Use incidence to improve paths and practice sets.
- MAY: Visualize incidence graphs later.

## 084. I. INTERSECTION

- Major: Identify where topics, navs, or problem families overlap.
- Minor: Include shared techniques, dual interpretations, repeated templates,
  and cross-nav examples.
- What: Intersection is meaningful overlap.
- Why: Overlap can teach relation or create confusion depending on handling.
- How: Explain why the same material appears in two places.
- MUST: Avoid silent duplicate pages with different claims.
- SHOULD: Use intersections to guide cross-links.
- MAY: Build "compare these topics" sections.

## 085. I. ISOMORPHISM

- Major: Capture cases where different-looking problems share the same
  structure.
- Minor: Include transformations, reductions, equivalent states, and template
  reuse.
- What: Isomorphism is same structure under different surface form.
- Why: Recognizing it is a high-value CP skill.
- How: Show mapping from one problem model to another.
- MUST: State the mapping and its limits.
- SHOULD: Include examples that look different at first.
- MAY: Use this as a `tag` or advanced `edu` concept.

## 086. I. INTERVALIZATION

- Major: Organize continuous or ordered material into meaningful intervals.
- Minor: Include difficulty bands, review periods, version ranges, topic ranges,
  and skill stages.
- What: Intervalization is grouping by ranges.
- Why: Learners and maintainers need manageable levels instead of infinite
  gradients.
- How: Define interval boundaries and explain what changes across them.
- MUST: Avoid arbitrary bands with no educational meaning.
- SHOULD: Revisit intervals when evidence changes.
- MAY: Use interval metadata for practice recommendations.

## 087. I. INDEXABILITY

- Major: Define whether material can be found, searched, linked, and referenced
  reliably.
- Minor: Include titles, slugs, tags, summaries, aliases, and metadata.
- What: Indexability is readiness for discovery.
- Why: Great material is weak if search and navigation cannot find it.
- How: Require stable naming and short descriptions.
- MUST: Make canonical material linkable.
- SHOULD: Add aliases for common names and misspellings.
- MAY: Generate index pages later.

## 088. I. INSPECTABILITY

- Major: Ensure readers and maintainers can examine how a conclusion was made.
- Minor: Include proof steps, source links, generated data, test cases, and
  revision notes.
- What: Inspectability is transparent reasoning.
- Why: CP learners need to trust both result and method.
- How: Show enough evidence to audit a page.
- MUST: Make non-obvious claims explainable.
- SHOULD: Keep generated or analyzed data traceable.
- MAY: Add expandable details for advanced readers.

## 089. I. INTERLINKING

- Major: Define how pages connect across topics and navs.
- Minor: Include prerequisites, next steps, variants, references, tools, and
  personal review links.
- What: Interlinking is explicit connection.
- Why: CP4CPP fights fragmented knowledge through links with purpose.
- How: Add links that answer why the reader should go there next.
- MUST: Avoid link dumping.
- SHOULD: Label link roles such as prerequisite, variant, proof, practice, or
  tool.
- MAY: Use graph views when link metadata becomes mature.

## 090. I. INTERPRETABILITY

- Major: Define whether project data, tags, dashboards, and analytics are
  understandable to humans.
- Minor: Include tag meaning, score meaning, difficulty estimates, progress
  signals, and model explanations.
- What: Interpretability is understandable output.
- Why: Analytics can mislead if users cannot explain what a number means.
- How: Pair metrics with plain-language definitions and limitations.
- MUST: Explain what each metric does and does not mean.
- SHOULD: Prefer transparent heuristics over impressive black boxes.
- MAY: Add advanced analysis only after basic meaning is stable.
