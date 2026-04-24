# Lightweight Multi-Object Detection Context

Research date: 2026-04-19.

This folder is the research root for the lightweight multi-object detection
track. It is separate from CP4CPP documentation work, but it follows the same
discipline: preserve context, verify claims, reject vague goals, and turn every
large idea into executable jobs.

## Planning

Project thesis:

Build a lightweight multi-object detection system that is useful under real
constraints: low compute, practical latency, explainable limitations, safe data
handling, and maintainable deployment.

The project should not start by chasing the newest model. It should start by
defining the human problem, target devices, acceptable errors, safety limits,
dataset rights, and evaluation rules.

Initial assumptions:

- The detector should support multiple object classes.
- The detector should be small enough for edge or low-cost hardware research.
- The detector should be useful without sending private data to a remote server
  by default.
- The detector should expose failures, not hide them behind demo images.
- The detector should separate research claims from measured results.

Rejection rules:

- Reject any plan that requires unclear dataset rights.
- Reject any plan that depends on identity recognition by default.
- Reject any model choice before export, latency, license, and evaluation risks
  are checked.
- Reject any benchmark that omits hardware, image size, batch size, precision,
  warmup, and measurement method.
- Reject any demo that encourages surveillance or unsafe deployment.

## Research

Research tracks to create:

- Human problem and use cases.
- Dataset and license matrix.
- Model family matrix.
- Metrics and acceptance criteria.
- Deployment target matrix.
- Privacy and safety policy.
- First experiment plan.
- Source register.
- Export and benchmark plan.
- Failure mode catalog.

Primary future source types:

- Official model repositories.
- Papers and technical reports.
- Dataset license pages.
- Framework documentation.
- Export runtime documentation.
- Hardware vendor documentation.
- Reproducible benchmark reports.

Source quality rules:

- Use primary sources for current model, dataset, license, and runtime facts.
- Treat blog benchmarks as leads, not proof.
- Record date checked for any fast-moving claim.
- Prefer sources that publish code, weights, license, and evaluation details.

## Analyze

The first danger is choosing a model too early.

A lightweight detector is not only a small neural network. It is a full system:

- data collection and legal use
- annotation quality
- class taxonomy
- model architecture
- training recipe
- compression strategy
- export path
- runtime target
- benchmark method
- safety policy
- documentation and maintenance

The second danger is confusing "public good" with "unbounded use." A detector
that helps in one context can become harmful in another. The project needs
explicit non-goals before it publishes demos or weights.

The third danger is fake efficiency. A small model file is not enough. The
system must measure latency, memory, power where possible, accuracy, failure
patterns, and stability across devices.

## Refine

Immediate next files:

- `context/object_detection/jobs.md`
- `context/object_detection/problem.md`
- `context/object_detection/model_matrix.md`
- `context/object_detection/dataset_matrix.md`
- `context/object_detection/metrics.md`
- `context/object_detection/deployment_matrix.md`
- `context/object_detection/safety_policy.md`
- `context/object_detection/sources.md`

Acceptance criteria for this folder:

- Every file uses Planning, Research, Analyze, and Refine phases.
- Every current technical claim gets source verification.
- Every model recommendation includes deployment and license checks.
- Every dataset recommendation includes rights and privacy checks.
- Every experiment plan includes reproducibility and failure reporting.

Current next job:

- `J-P0-013: Define Non-Goals And Prohibited Uses`
