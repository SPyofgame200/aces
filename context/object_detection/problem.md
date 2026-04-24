# Human Problem Definition

Research date: 2026-04-19.

Job:

- Global queue: `J-P0-003: Define The Human Problem`
- Object-detection queue: `OD-P0-001: Human Problem Definition`

## Planning

Goal:

Define the human problem for the lightweight multi-object detection track before
choosing models, datasets, metrics, or demos.

Core question:

Who should this detector help, what harm must it avoid, and what first domain
is practical enough to research without creating a surveillance or safety
problem?

Scope:

- This is a research artifact only.
- It does not choose a model.
- It does not choose a dataset.
- It does not create code.
- It defines first-domain direction, rejection rules, and follow-up jobs.

Inputs:

- `run.md`
- `context/jobs.md`
- `context/object_detection/README.md`
- `context/object_detection/jobs.md`
- Primary source anchors checked on 2026-04-19

Decision criteria:

- Public value
- Privacy risk
- Safety risk
- Dataset and license feasibility
- Edge deployment fit
- Ease of honest evaluation
- Risk of misuse
- Fit with a student and teacher research workflow

Rejection rules:

- Reject domains where identity, surveillance, or policing is the natural use.
- Reject domains where wrong detections can directly cause physical harm.
- Reject domains where useful work requires unclear or private datasets.
- Reject domains where model claims would need medical, legal, or emergency
  authority.
- Reject domains that cannot produce visible, testable, and inspectable failure
  cases.

## Research

Primary source anchors:

| Source | Why It Matters |
| --- | --- |
| WHO road traffic injuries: https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries/ | Road safety is a major public problem, but safety-critical and surveillance-prone. |
| FAO International Year of Plant Health: https://www.fao.org/plant-health-2020/about/en/ | Plant pests and diseases create major crop loss, and plant monitoring can be lower privacy than people monitoring. |
| WHO assistive technology: https://www.who.int/westernpacific/newsroom/fact-sheets/detail/assistive-technology | Assistive tools can support inclusion, but camera-based assistance can become safety-critical and privacy-sensitive. |
| WHO blindness and vision impairment: https://www.who.int/en/news-room/fact-sheets/detail/blindness-and-visual-impairment | Low-vision support has strong human value, but wrong detections can affect mobility and safety. |
| OSHA warehousing overview: https://www.osha.gov/warehousing | Warehouse hazards are real, but worker monitoring and workplace surveillance are major risks. |
| ILO work-related accidents and diseases: https://www.ilo.org/resource/news/nearly-3-million-people-die-work-related-accidents-and-diseases | Occupational safety has large human value, but needs strong governance. |
| UNDRR infrastructure resilience: https://www.undrr.org/implementing-sendai-framework/enhance-infrastructure-resilience | Disaster and infrastructure work has public value, but emergency triage is high-stakes. |
| UNESCO AI in education: https://www.unesco.org/en/education/digital/artificial-intelligence | Education is a valid domain if inclusion, equity, and human-centered use are protected. |
| UNICEF AI policy guidance for children: https://www.unicef.org/globalinsight/reports/policy-guidance-ai-children | Any classroom or child-facing AI work needs child-rights and safety constraints. |

Useful source-backed observations:

- Road traffic harm is large, especially for vulnerable road users, but any
  detector used for driving, enforcement, or public monitoring becomes
  safety-critical and privacy-sensitive.
- Plant health is a strong public-good domain. FAO states that pests and
  diseases destroy a significant share of food crops each year, which gives
  agricultural monitoring a real human reason.
- Assistive technology can improve inclusion and daily functioning, but a
  camera-based detector for blind or low-vision users must not overpromise
  safety.
- Warehouse and occupational safety problems are serious, but workplace camera
  systems can quickly become worker surveillance.
- Disaster and infrastructure inspection has public value, but emergency use
  requires higher validation and governance than a first student project should
  claim.
- Education is a legitimate first testing environment if the system avoids
  student surveillance and uses non-sensitive images or synthetic scenes.

Candidate domains considered:

1. Plant-health and small-farm visual inspection
2. Classroom-safe tabletop object detection and low-cost robotics
3. Assistive scene awareness for low-vision users
4. Road safety education and infrastructure analysis
5. Warehouse safety and robotics zone awareness
6. Disaster damage and infrastructure triage
7. Recycling and waste sorting
8. Wildlife and biodiversity camera-trap assistance
9. Clinical or medical visual detection
10. Security, policing, public surveillance, and identity tracking

## Analyze

### Domain Matrix

Scores use 1 to 5, where 5 is best for this project. Privacy and safety scores
mean "lower risk is better."

| Domain | Public Value | Privacy Fit | Safety Fit | Dataset Feasibility | Edge Fit | Evaluation Clarity | Total | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Plant-health and small-farm inspection | 5 | 5 | 4 | 3 | 4 | 4 | 25 | Recommended first public-good domain |
| Classroom tabletop and low-cost robotics | 3 | 5 | 5 | 5 | 5 | 5 | 28 | Use as technical sandbox, not final mission |
| Recycling and waste sorting | 4 | 4 | 4 | 3 | 4 | 4 | 23 | Strong secondary domain |
| Wildlife camera-trap assistance | 4 | 4 | 4 | 3 | 3 | 4 | 22 | Strong secondary domain |
| Road safety education and infrastructure analysis | 5 | 2 | 2 | 3 | 3 | 3 | 18 | Research only, not first deployment |
| Warehouse safety and robotics zone awareness | 5 | 2 | 3 | 2 | 4 | 3 | 19 | Research only until governance exists |
| Assistive scene awareness | 5 | 2 | 2 | 3 | 4 | 2 | 18 | Later, only with strict safety policy |
| Disaster damage and infrastructure triage | 5 | 3 | 2 | 2 | 3 | 2 | 17 | Later, emergency claims prohibited |
| Clinical or medical visual detection | 5 | 1 | 1 | 1 | 2 | 1 | 11 | Reject for this project phase |
| Security, policing, public surveillance, identity tracking | 2 | 1 | 1 | 2 | 3 | 1 | 10 | Reject |

### Recommended First Domain

Recommended first public-good domain:

Plant-health and small-farm visual inspection.

Reason:

- It has a clear public-good basis through food security and crop-loss
  reduction.
- It can avoid people, faces, identity, and worker monitoring by design.
- It can run on low-cost devices because many use cases can start with still
  images or short clips.
- It can expose failure cases clearly: missed pests, false weeds, confused
  plant symptoms, lighting problems, blur, and scale issues.
- It gives a serious research path without making safety-critical claims.

Bounded first problem statement:

Design a lightweight detector that helps students, small growers, or field
workers inspect plant-related images for selected visible objects such as pests,
weeds, crop damage indicators, fruit, leaves, traps, or field items. The system
is advisory and educational. It must not claim to diagnose plant disease, choose
treatments, replace agronomists, or make automated crop-management decisions.

Recommended first technical sandbox:

Classroom-safe tabletop object detection and low-cost robotics scenes.

Reason:

- It lets the project test annotation, training, export, latency, and reporting
  without private data.
- It keeps early experiments reproducible.
- It protects the serious plant-health domain from weak first experiments.

### Rejection Table

| Use | Decision | Reason |
| --- | --- | --- |
| Face recognition | Reject | Identity recognition is outside the project and creates high privacy risk. |
| Public-space person tracking | Reject | Natural use is surveillance. |
| Police or security monitoring | Reject | High misuse risk and weak fit with educational public-good goals. |
| Worker productivity scoring | Reject | Workplace safety can become worker surveillance. |
| Child monitoring in classrooms | Reject | Child-facing AI needs strict rights protection and should not be a first use. |
| Medical diagnosis | Reject | Requires clinical validation, medical governance, and liability controls. |
| Autonomous driving decisions | Reject | Wrong detections can directly cause harm. |
| Emergency triage automation | Reject | Wrong detections can distort response priorities. |
| Weapon, targeting, or military use | Reject | Harmful use is incompatible with this project. |
| Hidden camera collection | Reject | Consent and privacy cannot be bypassed. |

### First Users

Primary first users:

- Student researchers building a reproducible object-detection pipeline.
- Teachers who need safe AI examples with visible failure cases.
- Small-grower support projects that need low-cost visual inspection research.
- Open-source maintainers who need clear data, model, and benchmark reports.

Non-users for now:

- Police, security teams, military users, and surveillance operators.
- Clinical, emergency, or autonomous-driving deployers.
- Employers seeking worker monitoring.
- Any user who needs identity recognition.

### What "Help The World" Means Here

For this project, "help the world" means:

- make useful detection research possible on modest hardware
- reduce dependence on cloud-only AI for simple visual inspection tasks
- document failures honestly so users do not overtrust the model
- choose domains with low privacy risk first
- create teaching material that helps more people understand how object
  detection works
- keep data rights and safety limits visible from the beginning

It does not mean:

- build a universal detector
- promise medical, safety, or emergency reliability
- publish impressive demos without failure reports
- collect private images for convenience
- chase benchmark numbers without deployment value

## Refine

Final decision:

- First public-good domain: plant-health and small-farm visual inspection.
- First technical sandbox: classroom-safe tabletop and low-cost robotics
  objects.
- Rejected first domains: security, policing, identity, medical diagnosis,
  autonomous driving, emergency triage, child monitoring, and worker scoring.

Immediate next research needs:

1. Define non-goals and prohibited uses in a separate policy file.
2. Build a source quality rubric before trusting model and dataset claims.
3. Build a domain selection matrix that can be updated after dataset and model
   research.
4. Check plant-health datasets and licenses before treating the domain as
   experimentally ready.
5. Define metrics before comparing models.

Acceptance check:

- At least five candidate domains considered: yes.
- Rejection table included: yes.
- One recommended first domain selected: yes.
- Privacy and safety risks considered: yes.
- Primary source anchors listed: yes.

Next recommended object-detection job:

- `OD-P0-002: Non-Goals And Prohibited Uses`

Next recommended global job:

- `J-P0-013: Define Non-Goals And Prohibited Uses`
