# Lightweight Multi-Object Detection Job Tree

Research date: 2026-04-19.

This file is the dedicated job queue for the lightweight multi-object detection
track. It extends the global queue in `context/jobs.md` and gives future Codex
sessions enough work to continue without waiting for a new broad prompt.

## Planning

Goal:

Build a professional research and implementation backlog for a lightweight
multi-object detection project that can help real users under low-compute,
privacy-aware, maintainable constraints.

Scope:

- Research artifacts live in `context/object_detection/`.
- Code is not created until research, safety, metrics, and dependency strategy
  are ready.
- Current technical facts must be checked from primary sources before final
  recommendations.
- Every artifact must use Planning, Research, Analyze, and Refine phases.

Rejection rules:

- Do not choose a model only because it is popular.
- Do not choose a dataset without license and privacy checks.
- Do not publish claims without benchmark conditions.
- Do not build demos that encourage surveillance.
- Do not mix object detection research into CP4CPP docs without a clear link.

## Research

Priority levels:

- `P0`: required before code decisions.
- `P1`: required before serious experiments.
- `P2`: useful research expansion.
- `P3`: archive, polish, or future exploration.

Status values:

- `TODO`: not started.
- `DOING`: started and should be resumed.
- `DONE`: completed and verified.
- `BLOCKED`: waiting on user, data, hardware, source access, or policy.

## Analyze

### P0 Foundation Jobs

#### OD-P0-001: Human Problem Definition

- Status: DONE
- Output: `context/object_detection/problem.md`
- Work: define who the detector helps, what harm it avoids, what use cases are
  safe, and what uses are rejected.
- Acceptance: includes at least five candidate domains, a rejection table, and
  one recommended first domain.

Completion note:

- Completed on 2026-04-19.
- Output created: `context/object_detection/problem.md`.
- Recommended first public-good domain: plant-health and small-farm visual
  inspection.
- Recommended first technical sandbox: classroom-safe tabletop object detection
  and low-cost robotics scenes.

#### OD-P0-002: Non-Goals And Prohibited Uses

- Status: TODO
- Output: `context/object_detection/non_goals.md`
- Work: define what the project refuses to build or support.
- Acceptance: covers surveillance, identity recognition, private data,
  misleading demos, unsafe deployment, and unsupported performance claims.

#### OD-P0-003: Metrics And Acceptance Criteria

- Status: TODO
- Output: `context/object_detection/metrics.md`
- Work: define model metrics, system metrics, safety metrics, and reporting
  format.
- Acceptance: includes mAP, recall, precision, false positives, latency, FPS,
  memory, model size, power where possible, and failure reporting.

#### OD-P0-004: Dataset And License Matrix

- Status: TODO
- Output: `context/object_detection/dataset_matrix.md`
- Work: compare dataset candidates by license, domain, class coverage,
  annotation quality, size, privacy, and training value.
- Acceptance: includes COCO, Open Images, Pascal VOC, Objects365, VisDrone,
  BDD100K, CrowdHuman, Wider Face, and domain-specific candidates.

#### OD-P0-005: Model Family Matrix

- Status: TODO
- Output: `context/object_detection/model_matrix.md`
- Work: compare model families before choosing a baseline.
- Acceptance: includes YOLO-family models, RT-DETR-style detectors,
  EfficientDet-style models, MobileNet-SSD-style models, NanoDet-style models,
  PP-YOLOE-style models, DETR variants, and edge-first detectors.

#### OD-P0-006: Deployment Target Matrix

- Status: TODO
- Output: `context/object_detection/deployment_matrix.md`
- Work: compare target runtimes and devices.
- Acceptance: includes CPU laptop, low-end Android, Raspberry Pi class devices,
  Jetson class devices, browser, ONNX Runtime, TensorRT, OpenVINO, NCNN, TFLite,
  CoreML, and WebNN where relevant.

#### OD-P0-007: Privacy And Safety Policy

- Status: TODO
- Output: `context/object_detection/safety_policy.md`
- Work: define privacy, consent, retention, redaction, and harm rules.
- Acceptance: states default on-device posture, data handling rules, prohibited
  identity use, and review requirements.

#### OD-P0-008: Source Register

- Status: TODO
- Output: `context/object_detection/sources.md`
- Work: collect primary sources for models, datasets, runtimes, metrics,
  hardware, and safety.
- Acceptance: every source has purpose, source type, date checked, and trust
  level.

#### OD-P0-009: First Experiment Plan

- Status: TODO
- Output: `context/object_detection/experiment_001.md`
- Work: define a baseline experiment that can be run later on normal hardware.
- Acceptance: includes dataset subset, model candidate, image size, training
  budget, metrics, export target, expected failures, and stop conditions.

#### OD-P0-010: Artifact Map

- Status: TODO
- Output: `context/object_detection/artifact_map.md`
- Work: define all expected artifacts across research, data, models,
  experiments, exports, demos, reports, and releases.
- Acceptance: includes file layout proposal and ownership rules.

### P1 Research Jobs

#### OD-P1-001: Architecture Survey

- Status: TODO
- Output: `context/object_detection/architecture_survey.md`
- Work: compare one-stage, two-stage, anchor-free, transformer, hybrid, and
  edge-first detector architectures.

#### OD-P1-002: Backbone Survey

- Status: TODO
- Output: `context/object_detection/backbones.md`
- Work: compare MobileNet, ShuffleNet, EfficientNet-lite, CSP-style blocks,
  Ghost modules, RepVGG-style blocks, and small custom backbones.

#### OD-P1-003: Detection Head Survey

- Status: TODO
- Output: `context/object_detection/heads.md`
- Work: compare anchor-based, anchor-free, decoupled, transformer decoder, and
  small-object detection heads.

#### OD-P1-004: Loss And Assignment Survey

- Status: TODO
- Output: `context/object_detection/loss_assignment.md`
- Work: compare IoU losses, focal-style losses, task-aligned assignment,
  simOTA-like assignment, Hungarian matching, and class imbalance handling.

#### OD-P1-005: Augmentation Plan

- Status: TODO
- Output: `context/object_detection/augmentation.md`
- Work: compare mosaic, mixup, copy-paste, crop, resize, color, blur, synthetic
  data, and cases where augmentation harms real use.

#### OD-P1-006: Annotation Pipeline

- Status: TODO
- Output: `context/object_detection/annotation_pipeline.md`
- Work: compare COCO JSON, YOLO text, Pascal VOC XML, CVAT, Label Studio,
  FiftyOne, and reviewer workflows.

#### OD-P1-007: Dataset Cleaning Plan

- Status: TODO
- Output: `context/object_detection/dataset_cleaning.md`
- Work: define broken image checks, bbox sanity checks, duplicate checks, class
  conflict checks, split leakage checks, and label drift checks.

#### OD-P1-008: Quantization Plan

- Status: TODO
- Output: `context/object_detection/quantization.md`
- Work: compare PTQ, QAT, INT8, calibration data, accuracy loss, runtime
  support, and device traps.

#### OD-P1-009: Distillation Plan

- Status: TODO
- Output: `context/object_detection/distillation.md`
- Work: define teacher-student training, logits distillation, feature
  distillation, bbox distillation, and evaluation.

#### OD-P1-010: Export Compatibility Matrix

- Status: TODO
- Output: `context/object_detection/export_matrix.md`
- Work: compare PyTorch, ONNX, ONNX Runtime, TensorRT, OpenVINO, NCNN, TFLite,
  CoreML, browser runtimes, and parity checks.

#### OD-P1-011: Benchmark Harness Plan

- Status: TODO
- Output: `context/object_detection/benchmark_harness.md`
- Work: define reproducible latency, memory, FPS, warmup, precision, image size,
  batch, CPU thread, and power measurement.

#### OD-P1-012: Failure Mode Catalog

- Status: TODO
- Output: `context/object_detection/failure_modes.md`
- Work: catalog occlusion, motion blur, lighting, tiny objects, overlapping
  boxes, class confusion, domain shift, and false alarms.

### P2 Expansion Jobs

#### OD-P2-001: Public Good Domain Study

- Status: TODO
- Output: `context/object_detection/public_good_domains.md`
- Work: compare road safety, agriculture, low-cost robotics, accessibility,
  disaster response, classroom labs, and infrastructure inspection.

#### OD-P2-002: Edge Hardware Study

- Status: TODO
- Output: `context/object_detection/edge_hardware.md`
- Work: compare realistic target hardware and decide what the first benchmark
  should support.

#### OD-P2-003: Model License Risk Study

- Status: TODO
- Output: `context/object_detection/model_license_risks.md`
- Work: compare code licenses, weight licenses, dataset licenses, pretrained
  model restrictions, and commercial use traps.

#### OD-P2-004: Data Governance Plan

- Status: TODO
- Output: `context/object_detection/data_governance.md`
- Work: define provenance, consent, retention, redaction, audit trail, and
  dataset release policy.

#### OD-P2-005: Failure-First Demo Plan

- Status: TODO
- Output: `context/object_detection/failure_first_demo.md`
- Work: design demos that show false positives, false negatives, and uncertain
  cases as first-class output.

### P3 Future Jobs

#### OD-P3-001: Research Paper Template

- Status: TODO
- Output: `context/object_detection/paper_template.md`
- Work: create a paper-style report template for future results.

#### OD-P3-002: Demo UI Requirements

- Status: TODO
- Output: `context/object_detection/demo_ui_requirements.md`
- Work: define a local demo interface that makes settings, outputs, and failures
  visible.

#### OD-P3-003: Release Checklist

- Status: TODO
- Output: `context/object_detection/release_checklist.md`
- Work: define what must be true before publishing any model, demo, dataset, or
  benchmark claim.

## Refine

Default next job:

- `OD-P0-002: Non-Goals And Prohibited Uses`

Execution rule:

When the user asks to continue object detection work, start with the first
unfinished `OD-P0` job. When a job is completed, update this file and the global
`context/jobs.md` file.

Queue expansion rule:

Every completed object-detection job must add at least three new concrete jobs
if it discovers new models, datasets, metrics, deployment targets, risks, or
research gaps.

Follow-up jobs created by `OD-P0-001`:

#### OD-P0-011: Plant-Health Dataset Feasibility

- Status: TODO
- Output: `context/object_detection/plant_health_dataset_feasibility.md`
- Work: identify plant, pest, weed, crop-damage, trap, and field-object
  datasets; verify license, annotation type, class fit, privacy risk, and
  baseline usefulness.

#### OD-P0-012: Classroom Sandbox Dataset Plan

- Status: TODO
- Output: `context/object_detection/classroom_sandbox_dataset.md`
- Work: define a non-sensitive tabletop-object dataset plan for early pipeline
  testing without people, faces, private rooms, or child data.

#### OD-P0-013: Public-Good Domain Scorecard

- Status: TODO
- Output: `context/object_detection/domain_scorecard.md`
- Work: turn the first domain matrix into a reusable scorecard that future
  domains must pass before becoming experiments.
