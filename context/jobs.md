# Old CP4CPP Archive Job Queue

Research date: 2026-04-19.

This file is the persistent job queue for future Codex work in this repository.
It exists because the project should never depend on one-off prompts. When the
user calls Codex again, this file gives the next useful work without waiting for
a blank instruction.

Current priority:

- This repository is the old CP4CPP archive site.
- The canonical public host is old.cp4cpp.com.
- The local path E:\Project\es.ac.vn is legacy.
- ESACVN is a legacy codename for this workspace and older saved notes.
- Object-detection research is archived context unless the user explicitly asks for it.
- Future autonomous work should prefer old CP4CPP archive, MkDocs, Cloudflare Pages, UI, README, content, search, navigation, and performance jobs.

## Improved Prompt

You are not idle. You are working inside the old CP4CPP archive project hosted
at old.cp4cpp.com.

Before starting a broad task, read `context/jobs.md`. If the user gives a
specific instruction, follow that instruction first. If the user asks for
progress, research, planning, or "continue", choose the highest-priority
unfinished job from this file and execute it.

Every serious job must use four phases:

1. Planning: define goal, scope, assumptions, inputs, outputs, and rejection
   rules.
2. Research: read local project context, inspect repository files, and use
   primary sources when current technical facts matter.
3. Analyze: compare evidence against project goals, risks, constraints, and
   practical cost.
4. Refine: verify correctness, remove weak claims, update this queue, and leave
   a concrete next job.

Do not stop after making a plan when the job can be executed safely. Do not
touch unrelated files. Do not rewrite `README.md` unless the user explicitly
asks. Do not copy credential-like URLs from config comments. Do not claim
unstable current facts without checking sources.

Legacy note:

- CP4CPP archive work is the default active track.
- Lightweight multi-object detection appeared in older context and stays parked
  unless the user names it directly.

The assistant should think like an author, researcher, maintainer, and builder:
record context, build stable tasks, run checks, create artifacts, and leave the
next worker with better ground than before.

## Operating Rules

- Research-phase boundary: until the user explicitly asks for implementation,
  Codex may only create or edit files under `./context/...`.
- `run.md` may be read as the operating prompt and job-loop guide, but the
  active write boundary remains `./context/...`.
- When the user says "continue", read `run.md`, then read this file, then choose
  the highest-priority unfinished research job that writes only under
  `./context/...`.
- If the `Next recommended job` section names an unfinished job, use that job
  before earlier same-priority TODO jobs. This lets completed research impose a
  safer dependency order.
- `P0` means do first when the user asks to continue.
- `P1` means high-value research or implementation work.
- `P2` means useful but not urgent.
- `P3` means archive or future exploration.
- `TODO` means not started.
- `DOING` means started and should be resumed before new related work.
- `DONE` means completed.
- `BLOCKED` means do not retry until the blocker is removed.

After every completed job:

- Add at least three new specific follow-up jobs if the project still has open
  research or implementation surface.
- Mark the completed job as `DONE` only if its output exists and was verified.
- Record the output path.
- Record any source links or local files used.
- Add a stricter next job if the completed work found weak assumptions.

## Current Project Assumptions

- The repository currently contains the old CP4CPP archive site, MkDocs research,
  and large context files from previous AI conversations.
- `context/2026/` through `context/2000/` now exist as yearly context folders.
- MkDocs stable is treated as `1.6.1` on 2026-04-19 unless re-verified.
- MkDocs 2.0 is treated as migration risk, not settled collapse.
- Zensical is a compatibility research path, not an automatic replacement.
- The lightweight multi-object detection track is new context from the user and
  needs its own professional research structure before code decisions.

## Job Intake Protocol

When a new user request arrives:

1. If the request names a file or task, do that first.
2. If the request says continue, deep research, expand, or do more, choose the
   first unfinished `P0` job.
3. If no `P0` job is available, choose the first unfinished `P1` job.
4. If the job needs current model, dataset, library, benchmark, license, or
   hardware facts, verify with primary sources.
5. If the job changes files, verify with searches and a short final summary.
6. Before finishing, add follow-up jobs based on what was learned.

## P0 Active Jobs

### J-P0-001: Build Object Detection Context Root

- Status: DONE
- Output: `context/object_detection/README.md`
- Planning: define the lightweight multi-object detection vision, constraints,
  users, risks, and expected artifacts.
- Research: inspect current repo structure and decide where AI research should
  live without damaging CP4CPP docs.
- Analyze: separate project thesis, product goal, model goal, dataset goal,
  deployment goal, and ethics goal.
- Refine: create a root context page with next-file links and acceptance
  criteria.

Completion note:

- Completed on 2026-04-19.
- Output created: `context/object_detection/README.md`.
- Follow-up job completed later: `J-P0-002: Create Object Detection Job Tree`.

### J-P0-002: Create Object Detection Job Tree

- Status: DONE
- Output: `context/object_detection/jobs.md`
- Planning: define the detection research backlog independent of the CP4CPP
  backlog.
- Research: collect tasks across data, models, compression, deployment,
  evaluation, privacy, docs, and product design.
- Analyze: rank by practical value for a lightweight system.
- Refine: write a queue that can be executed for weeks without going vague.

Completion note:

- Completed on 2026-04-19.
- Output created: `context/object_detection/jobs.md`.
- Follow-up job completed later: `J-P0-003: Define The Human Problem`.
- Next active object-detection job: `OD-P0-001: Human Problem Definition`.

### J-P0-003: Define The Human Problem

- Status: DONE
- Output: `context/object_detection/problem.md`
- Planning: decide who the detector helps and what "help the world" means in
  measurable terms.
- Research: list possible domains such as road safety, warehouse safety,
  agriculture, accessibility, disaster response, classroom labs, and low-cost
  robotics.
- Analyze: reject uses that create high privacy, surveillance, or harm risk.
- Refine: pick safe first use cases and define what must not be built.

Completion note:

- Completed on 2026-04-19.
- Output created: `context/object_detection/problem.md`.
- Recommended first public-good domain: plant-health and small-farm visual
  inspection.
- Recommended first technical sandbox: classroom-safe tabletop object detection
  and low-cost robotics scenes.
- Next safety-first job: `J-P0-013: Define Non-Goals And Prohibited Uses`.

### J-P0-004: Build A Model Family Research Matrix

- Status: TODO
- Output: `context/object_detection/model_matrix.md`
- Planning: define model classes to research without locking a model too early.
- Research: verify current sources for YOLO-family models, RT-DETR-style
  detectors, EfficientDet-style models, MobileNet-SSD-style models, NanoDet,
  PP-YOLOE, DETR variants, and edge-first detector families.
- Analyze: compare latency, accuracy, training cost, export support, license,
  community health, and deployment risk.
- Refine: recommend baseline candidates and reject candidates with weak
  deployment or license fit.

### J-P0-005: Build Dataset And License Matrix

- Status: TODO
- Output: `context/object_detection/dataset_matrix.md`
- Planning: define dataset requirements for a lightweight multi-object detector.
- Research: verify current license and structure for COCO, Open Images,
  Objects365, VisDrone, BDD100K, CrowdHuman, Wider Face, Pascal VOC, and any
  domain-specific datasets.
- Analyze: compare class coverage, annotation quality, license risk, size,
  domain mismatch, and training usefulness.
- Refine: recommend safe datasets for baseline, fine-tuning, and evaluation.

### J-P0-006: Define Metrics And Acceptance Criteria

- Status: TODO
- Output: `context/object_detection/metrics.md`
- Planning: define what "lightweight" means before choosing a model.
- Research: collect standard detection metrics and deployment metrics.
- Analyze: separate model quality metrics from system metrics.
- Refine: define minimum targets for mAP, recall, false positives, FPS, latency,
  memory, model size, energy, and offline behavior.

### J-P0-007: Build Deployment Target Matrix

- Status: TODO
- Output: `context/object_detection/deployment_matrix.md`
- Planning: list where the detector should run.
- Research: compare CPU laptop, low-end Android, Raspberry Pi class devices,
  Jetson class devices, browser/WebAssembly, ONNX Runtime, TensorRT, OpenVINO,
  NCNN, TFLite, CoreML, and WebNN where relevant.
- Analyze: map each deployment target to model constraints.
- Refine: choose first target, second target, and rejected targets.

### J-P0-008: Build Privacy And Safety Policy

- Status: TODO
- Output: `context/object_detection/safety_policy.md`
- Planning: define privacy and harm boundaries before dataset or demo work.
- Research: list risks around surveillance, faces, children, public spaces,
  retention, identity inference, bias, and misuse.
- Analyze: decide what the project refuses to support.
- Refine: write rules for on-device processing, no identity recognition by
  default, data retention, consent, redaction, and evaluation reporting.

### J-P0-009: Create First Experiment Plan

- Status: TODO
- Output: `context/object_detection/experiment_001.md`
- Planning: define one baseline experiment that can run on normal hardware.
- Research: choose candidate model, dataset subset, training recipe, export
  format, and evaluation set.
- Analyze: estimate compute cost, expected failure modes, and time budget.
- Refine: write exact commands only after repository structure and dependencies
  are known.

### J-P0-010: Create Research Source Register

- Status: TODO
- Output: `context/object_detection/sources.md`
- Planning: define source quality rules.
- Research: collect official papers, project repos, docs, model cards, dataset
  licenses, and benchmark pages.
- Analyze: separate primary sources from blog summaries and benchmark claims.
- Refine: mark which sources are safe to cite, which need re-checking, and
  which are rejected.

## P1 Object Detection Research Jobs

### J-OD-001: Architecture Survey

- Status: TODO
- Output: `context/object_detection/architecture_survey.md`
- Work: compare one-stage detectors, two-stage detectors, anchor-free designs,
  transformer detectors, hybrid CNN-transformer designs, and edge-first
  detectors.

### J-OD-002: Lightweight Backbone Survey

- Status: TODO
- Output: `context/object_detection/backbones.md`
- Work: research MobileNet, ShuffleNet, EfficientNet-lite, RepVGG-style blocks,
  CSP-style blocks, Ghost modules, NAS backbones, and custom small backbones.

### J-OD-003: Detection Head Survey

- Status: TODO
- Output: `context/object_detection/heads.md`
- Work: compare anchor-based heads, anchor-free heads, decoupled heads,
  transformer decoders, small-object heads, and multi-scale feature fusion.

### J-OD-004: Loss Function And Assignment Survey

- Status: TODO
- Output: `context/object_detection/loss_assignment.md`
- Work: research IoU losses, distribution focal loss, task-aligned assignment,
  simOTA-like assignment, Hungarian matching, class imbalance, and small-object
  effects.

### J-OD-005: Data Augmentation Survey

- Status: TODO
- Output: `context/object_detection/augmentation.md`
- Work: compare mosaic, mixup, copy-paste, random crop, color jitter, blur,
  synthetic data, class balancing, and harmful augmentation cases.

### J-OD-006: Annotation Pipeline

- Status: TODO
- Output: `context/object_detection/annotation_pipeline.md`
- Work: compare COCO JSON, YOLO text, Pascal VOC XML, CVAT, Label Studio,
  Roboflow-style workflows, FiftyOne, quality checks, and reviewer rules.

### J-OD-007: Dataset Cleaning Plan

- Status: TODO
- Output: `context/object_detection/dataset_cleaning.md`
- Work: design duplicate detection, broken image detection, bbox sanity checks,
  class conflict checks, split leakage checks, and label drift checks.

### J-OD-008: Small Object Strategy

- Status: TODO
- Output: `context/object_detection/small_objects.md`
- Work: research tiling, high-resolution training, FPN choices, anchor/stride
  choices, super-resolution tradeoffs, and evaluation traps.

### J-OD-009: Multi-Class Long-Tail Strategy

- Status: TODO
- Output: `context/object_detection/long_tail.md`
- Work: analyze rare classes, sampling, class-aware loss, grouping, taxonomy,
  and whether some classes should be removed from the first product version.

### J-OD-010: Quantization Plan

- Status: TODO
- Output: `context/object_detection/quantization.md`
- Work: research PTQ, QAT, INT8, INT4 where practical, calibration data,
  accuracy loss, export support, and device-specific traps.

### J-OD-011: Pruning And Sparsity Plan

- Status: TODO
- Output: `context/object_detection/pruning.md`
- Work: research structured pruning, channel pruning, unstructured sparsity,
  retraining, deployment support, and when pruning is worse than a small model.

### J-OD-012: Knowledge Distillation Plan

- Status: TODO
- Output: `context/object_detection/distillation.md`
- Work: design teacher-student training, feature distillation, logits
  distillation, bbox distillation, and data cost.

### J-OD-013: Export Compatibility Matrix

- Status: TODO
- Output: `context/object_detection/export_matrix.md`
- Work: compare PyTorch, ONNX, ONNX Runtime, TensorRT, OpenVINO, NCNN, TFLite,
  CoreML, and browser deployment support.

### J-OD-014: Edge Benchmark Harness Plan

- Status: TODO
- Output: `context/object_detection/benchmark_harness.md`
- Work: define a reproducible benchmark for latency, FPS, memory, warmup,
  batch size, resolution, CPU threads, GPU precision, and power.

### J-OD-015: Failure Mode Catalog

- Status: TODO
- Output: `context/object_detection/failure_modes.md`
- Work: catalog occlusion, motion blur, night scenes, tiny objects, overlapping
  boxes, class confusion, domain shift, background bias, and false alarms.

### J-OD-016: Bias And Domain Shift Audit

- Status: TODO
- Output: `context/object_detection/bias_domain_shift.md`
- Work: define checks for location, lighting, camera type, culture, device,
  weather, season, and scene distribution.

### J-OD-017: Human Review Workflow

- Status: TODO
- Output: `context/object_detection/human_review.md`
- Work: define how experts inspect false positives, false negatives, class
  confusion, and annotation disagreements.

### J-OD-018: Demo Design

- Status: TODO
- Output: `context/object_detection/demo_plan.md`
- Work: design a local demo that avoids privacy harm, supports sample images,
  reports metrics, and makes failures visible.

### J-OD-019: Product Scope One-Pager

- Status: TODO
- Output: `context/object_detection/product_scope.md`
- Work: define first public use case, non-goals, users, constraints, success
  criteria, and what must be rejected.

### J-OD-020: Research-To-Code Migration Plan

- Status: TODO
- Output: `context/object_detection/research_to_code.md`
- Work: decide when research is ready to become code, what repo layout to use,
  what tests are required, and how to avoid dependency chaos.

## P1 CP4CPP And Documentation Jobs

### J-CP-001: README Rewrite Plan

- Status: TODO
- Output: `context/readme_rewrite_plan.md`
- Work: merge `context/ai_readme.md`, `ai_readme/21_selection_T10_final_top10.md`,
  and current `README.md` into a safe patch plan.

### J-CP-002: Introduction Patch Candidate

- Status: TODO
- Output: `context/readme_introduction_patch_candidate.md`
- Work: draft the exact `I. INTRODUCTION` rewrite without modifying
  `README.md`.

### J-CP-003: Nav Boundary Specification

- Status: TODO
- Output: `context/nav_boundary_spec.md`
- Work: define exact acceptance and rejection rules for `cpp`, `doc`, `edu`,
  `fun`, `gen`, `sim`, `tag`, and `yps`.

### J-CP-004: CP4CPP Content Standard

- Status: TODO
- Output: `context/content_standard.md`
- Work: define page structure, source rules, examples, proofs, code style,
  failure notes, and review requirements.

### J-CP-005: CP4CPP Attribution And Influence Policy

- Status: TODO
- Output: `context/attribution_policy.md`
- Work: define citation, source memory, borrowed idea handling, license
  boundaries, and anti-extraction wording.

### J-CP-006: CP4CPP Glossary

- Status: TODO
- Output: `context/glossary.md`
- Work: define CP4CPP terms such as MICRO, negative-profit, controlled reuse,
  sustainable imperfection, canonical home, and source memory.

### J-CP-007: Yearly Context Follow-Up Plan

- Status: TODO
- Output: `context/yearly_followup_plan.md`
- Work: decide how `context/2026/` through `context/2000/` should be used,
  updated, and linked from future research.

### J-CP-008: MkDocs 2.0 Risk Register

- Status: TODO
- Output: `context/mkdocs_2_risk_register.md`
- Work: list every config feature, plugin, extension, and theme behavior that
  could break under MkDocs 2.0 or Zensical.

### J-CP-009: MkDocs Dependency Pin Plan

- Status: TODO
- Output: `context/mkdocs_dependency_pin_plan.md`
- Work: propose exact dependency pinning strategy for current stable builds and
  future migration experiments.

### J-CP-010: MkDocs Plugin Owner Matrix

- Status: TODO
- Output: `context/mkdocs_plugin_owner_matrix.md`
- Work: assign every plugin category to a project reason, owner role, risk
  class, and removal condition.

## P1 Engineering Jobs

### J-ENG-001: Repository Structure Audit

- Status: TODO
- Output: `context/repo_structure_audit.md`
- Work: inspect repo folders, identify generated artifacts, source artifacts,
  docs, tests, config files, and cleanup risks.

### J-ENG-002: Test And Validation Map

- Status: TODO
- Output: `context/test_validation_map.md`
- Work: inspect tests and scripts, define what should be tested before any
  README, MkDocs, or future AI code changes.

### J-ENG-003: Local Build Workflow Audit

- Status: TODO
- Output: `context/local_build_workflow_audit.md`
- Work: audit `run.py`, `run.bat`, `requirements.txt`, `mkdocs.yml`, and `yml/`
  files for reliable local setup.

### J-ENG-004: CI And Deployment Audit

- Status: TODO
- Output: `context/ci_deployment_audit.md`
- Work: inspect `.github`, `.gitlab-ci.yml`, `wrangler.toml`, and site build
  outputs; document risks and safe next steps.

### J-ENG-005: Secret Hygiene Audit

- Status: TODO
- Output: `context/secret_hygiene_audit.md`
- Work: search for credential-like strings, classify real risks versus false
  positives, and propose cleanup without copying secrets.

### J-ENG-006: Generated Artifact Policy

- Status: TODO
- Output: `context/generated_artifact_policy.md`
- Work: define which context files are generated, which are source records, and
  how future agents should avoid overwriting important work.

### J-ENG-007: File Naming And Folder Policy

- Status: TODO
- Output: `context/file_naming_policy.md`
- Work: define naming rules for context, research fragments, yearly folders,
  AI object detection files, and future docs.

### J-ENG-008: Large File Strategy

- Status: TODO
- Output: `context/large_file_strategy.md`
- Work: inspect large HTML exports and generated site files, then propose what
  should stay tracked, be ignored, compressed, or summarized.

### J-ENG-009: Source Extraction Tool Plan

- Status: TODO
- Output: `context/source_extraction_tool_plan.md`
- Work: plan a tool that extracts useful text from saved ChatGPT HTML exports
  into stable Markdown records.

### J-ENG-010: Project Dashboard Plan

- Status: TODO
- Output: `context/project_dashboard_plan.md`
- Work: design a human-readable dashboard that links README work, MkDocs work,
  yearly context, and object detection work.

## P2 Research Expansion Jobs

### J-RS-001: Competitive Programming Ecosystem Refresh

- Status: TODO
- Output: `context/cp_ecosystem_refresh.md`
- Work: refresh CP resource research with current sources and map each resource
  to CP4CPP navs.

### J-RS-002: Documentation Framework Comparison

- Status: TODO
- Output: `context/docs_framework_comparison.md`
- Work: compare MkDocs, Zensical, Docusaurus, VitePress, Sphinx, Astro/Starlight,
  and static custom builds for CP4CPP.

### J-RS-003: Educational Platform Failure Study

- Status: TODO
- Output: `context/education_platform_failure_study.md`
- Work: analyze why learning platforms decay: stale content, weak ownership,
  poor search, unclear paths, and community drift.

### J-RS-004: Lightweight AI For Public Good Study

- Status: TODO
- Output: `context/object_detection/public_good_study.md`
- Work: research practical uses of lightweight detection that minimize harm and
  help low-resource users.

### J-RS-005: Edge AI Hardware Survey

- Status: TODO
- Output: `context/object_detection/edge_hardware.md`
- Work: compare target hardware classes and decide realistic first targets.

### J-RS-006: Model License Risk Study

- Status: TODO
- Output: `context/object_detection/model_license_risks.md`
- Work: classify model code, pretrained weights, dataset licenses, and demo
  assets.

### J-RS-007: Data Governance Study

- Status: TODO
- Output: `context/object_detection/data_governance.md`
- Work: define dataset provenance, consent, retention, redaction, and audit
  trails.

### J-RS-008: Benchmark Reproducibility Study

- Status: TODO
- Output: `context/object_detection/reproducible_benchmarks.md`
- Work: define how to make detection benchmark results repeatable and honest.

### J-RS-009: Failure-First Demo Study

- Status: TODO
- Output: `context/object_detection/failure_first_demo.md`
- Work: design demos that show failure cases, not only successful detections.

### J-RS-010: Maintenance Cost Model

- Status: TODO
- Output: `context/maintenance_cost_model.md`
- Work: estimate maintenance burden for docs, research, datasets, models,
  dependencies, and builds.

## P2 Implementation Preparation Jobs

### J-IMP-001: Create Object Detection Folder Structure

- Status: TODO
- Output: `src/object_detection/` plan only unless user approves code.
- Work: design code layout for data, models, training, evaluation, export, and
  demos.

### J-IMP-002: Define Python Environment Strategy

- Status: TODO
- Output: `context/python_environment_strategy.md`
- Work: decide how documentation dependencies and future ML dependencies should
  stay separated.

### J-IMP-003: Define Experiment Tracking Strategy

- Status: TODO
- Output: `context/object_detection/experiment_tracking.md`
- Work: compare plain CSV/JSON logs, MLflow, Weights and Biases, DVC, and local
  artifact folders.

### J-IMP-004: Define Data Versioning Strategy

- Status: TODO
- Output: `context/object_detection/data_versioning.md`
- Work: decide whether data is tracked, ignored, referenced, downloaded, or
  versioned externally.

### J-IMP-005: Define Model Export Test Plan

- Status: TODO
- Output: `context/object_detection/export_test_plan.md`
- Work: define tests that ensure exported models match original predictions
  within tolerances.

### J-IMP-006: Define Inference API Contract

- Status: TODO
- Output: `context/object_detection/inference_api.md`
- Work: define input image formats, output bbox format, confidence, class ids,
  NMS behavior, batch behavior, and error handling.

### J-IMP-007: Define Demo Asset Policy

- Status: TODO
- Output: `context/object_detection/demo_asset_policy.md`
- Work: define what demo images can be used, where they come from, and what must
  never be included.

### J-IMP-008: Define Performance Report Template

- Status: TODO
- Output: `context/object_detection/performance_report_template.md`
- Work: create a template for every model result with hardware, data, metrics,
  latency, memory, errors, and limitations.

### J-IMP-009: Define Regression Test Plan

- Status: TODO
- Output: `context/object_detection/regression_tests.md`
- Work: plan image-level golden tests, export parity tests, metric smoke tests,
  and dependency checks.

### J-IMP-010: Define Release Criteria

- Status: TODO
- Output: `context/object_detection/release_criteria.md`
- Work: define what must be true before publishing any model, demo, article, or
  claim.

## P3 Archive And Future Jobs

### J-AR-001: Archive Old Chat Exports Into Summaries

- Status: TODO
- Output: `context/archive_summary.md`
- Work: convert large HTML exports into smaller stable summaries while keeping
  originals untouched.

### J-AR-002: Build Cross-Index Of Context Files

- Status: TODO
- Output: `context/index.md`
- Work: create a table of all context files, their purpose, status, and next
  use.

### J-AR-003: Build Topic Graph

- Status: TODO
- Output: `context/topic_graph.md`
- Work: connect CP4CPP, MkDocs, yearly context, object detection, research
  sources, and jobs into one graph.

### J-AR-004: Build A Future-Agent Onboarding File

- Status: TODO
- Output: `context/agent_onboarding.md`
- Work: explain how future AI sessions should work in this repository without
  losing continuity.

### J-AR-005: Build A Decision Record Index

- Status: TODO
- Output: `context/decisions.md`
- Work: record major decisions, dates, evidence, consequences, and reversal
  conditions.

## First Self-Applied Result

This file itself completes the first queue-building job.

- Completed output: `context/jobs.md`
- Created active P0 jobs: 10
- Created object detection research jobs: 20
- Created CP4CPP documentation jobs: 10
- Created engineering jobs: 10
- Created research expansion jobs: 10
- Created implementation preparation jobs: 10
- Created archive and future jobs: 5

Next recommended job:

- `J-P0-013: Define Non-Goals And Prohibited Uses`

Reason:

- The object detection root and dedicated object-detection job tree now exist.
- The human problem is now defined.
- The project must define prohibited uses before choosing datasets, models,
  metrics, or demos.
- This prevents the AI track from becoming a model chase without safety
  boundaries.

Additional follow-up jobs created by `J-P0-001`:

### J-P0-011: Define Object Detection Artifact Map

- Status: TODO
- Output: `context/object_detection/artifact_map.md`
- Work: define every expected research, data, model, experiment, benchmark,
  demo, and release artifact before any implementation work.

### J-P0-012: Define Detector Input And Output Contract

- Status: TODO
- Output: `context/object_detection/io_contract.md`
- Work: define supported image inputs, preprocessing, class ids, bbox format,
  confidence, NMS behavior, errors, and versioning.

### J-P0-013: Define Non-Goals And Prohibited Uses

- Status: TODO
- Output: `context/object_detection/non_goals.md`
- Work: define what this project refuses to support, including unsafe privacy,
  surveillance, identity, and unsupported deployment claims.

Additional follow-up jobs created by `J-P0-002`:

### J-P0-014: Align Global And Object Detection Queues

- Status: TODO
- Output: `context/object_detection/queue_alignment.md`
- Work: map every global object-detection job to the dedicated object-detection
  queue and remove ambiguity about which queue controls next work.

### J-P0-015: Build Object Detection Source Quality Rubric

- Status: TODO
- Output: `context/object_detection/source_quality_rubric.md`
- Work: define how to trust or reject papers, repositories, model cards,
  dataset pages, benchmarks, and blog posts.

### J-P0-016: Build First Domain Selection Matrix

- Status: TODO
- Output: `context/object_detection/domain_selection_matrix.md`
- Work: compare first-use domains by public value, privacy risk, dataset
  availability, deployment feasibility, and measurable success.

Additional follow-up jobs created by `J-P0-003`:

### J-P0-017: Build Plant-Health Dataset Feasibility Study

- Status: TODO
- Output: `context/object_detection/plant_health_dataset_feasibility.md`
- Work: verify candidate plant-health, pest, weed, crop-damage, and field-object
  datasets before the first domain becomes experiment-ready.

### J-P0-018: Build Classroom Sandbox Dataset Plan

- Status: TODO
- Output: `context/object_detection/classroom_sandbox_dataset.md`
- Work: define a non-sensitive dataset plan for early pipeline tests without
  people, faces, private rooms, or child data.

### J-P0-019: Build Public-Good Domain Scorecard

- Status: TODO
- Output: `context/object_detection/domain_scorecard.md`
- Work: create a reusable scoring rubric for future domains based on public
  value, privacy, safety, dataset feasibility, edge fit, and evaluation clarity.

## Queue Expansion Rule

Every future job must end by adding new work here when it discovers:

- a missing source
- a missing test
- a missing artifact
- an unverified current fact
- a dependency risk
- a privacy or safety risk
- a documentation gap
- a model or dataset alternative
- a contradiction between project vision and implementation

This queue should grow with the project. It should also stay disciplined: more
jobs are useful only when they are concrete enough to execute.
