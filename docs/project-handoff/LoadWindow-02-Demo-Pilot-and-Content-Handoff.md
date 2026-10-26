# LoadWindow — demo, pilot and content handoff

Prepared 25 October 2026 • Companion to the IA • Specification only

All operational examples, organizations, names, dates, IDs, records and numerical values below are invented. **DEMO — SYNTHETIC DATA · CONCEPT PREVIEW · NO ACTUATION.** They are not a functioning power model, actual historical evidence, a customer relationship, an approved agreement or a validated product result.

## 1. Buyer-specific demo story

**Question:** Can a proposed 1.0 MW noncritical compute deferral be considered during a 30-minute simulated utility event when the facility's reserve requirement is not met?

**Answer in the default case:** No. A synthetic UPS input is below the assumed reserve threshold. The proposal is rejected for tabletop consideration, the facility operator records a veto, and no command is sent. A protected workload never becomes eligible merely because another stakeholder approves.

The workbench centers on a case and decision. A small companion pilot record supplies the required CRM context; five sellable offers are not reduced to five CRM tabs.

### Fictional account and responsibility model

| Entity | Synthetic example | Role and authority |
|---|---|---|
| Account | DEMO / Cedar Quay Compute | Fictional colo operator; not a real prospect or customer |
| Site | DEMO / CQ-01 | Illustrative single-site scope |
| Budget/accountability owner | DEMO / Mara Vale | Facility power-infrastructure lead; proposed evaluation sponsor |
| Day-to-day operator | DEMO / Ivo Chen | Facility constraints and facility veto |
| Compute owner | DEMO / Nia Rowe | Workload classification, protected SLOs and independent compute veto |
| Data/integration owner | DEMO / Ellis Noor | Input manifest, permission and provenance |
| Utility counterparty | DEMO / Rowan Pike, Harbor Municipal Energy | Fictional utility; validates example protocol assumptions, not facility budget |
| Independent evaluator | DEMO / Tess Arlen | Illustrative evaluator role; reviews retrospective comparisons |

No real emails, logos, asset identifiers, facility layouts or personal records are seeded. If email syntax is needed for visual testing, use reserved `example.com` addresses and never send messages.

### User flow

1. Enter through `/demo`; read the persistent concept/synthetic/no-actuation banner. No sign-in or operational upload required.
2. Open the ten-record queue. Counts and filters derive from the records, not decorative statistics.
3. Select **LW-DEMO-004**. Show one synchronized time axis, protected/noncritical classifications, proposed interval, reserve checks and source times.
4. Open source `SRC-UPS-004`; compare its **9.0 min** illustrative projected reserve with **10.0 min** minimum in `RULE-UPS-01`.
5. Read “Rejected for tabletop consideration: UPS reserve below the assumed minimum.” Facility veto and compute veto paths remain independent. A utility signal cannot override either.
6. Inspect the operator's veto, annotation, alternative explanations and next action. The initial state is already rejected; “Replay review locally” creates a separate transient review state rather than erasing the seed history.
7. Try “Record facility veto,” “Record compute veto,” or “Request revised evidence.” Require a reason. These update local demo state only and display “Saved in this demo session. No external action occurred.”
8. “Mark reviewed” acknowledges reading; it cannot approve a blocked proposal. For an eligible example, use the full label “Approve for tabletop review only.” It is never a control authorization.
9. Inspect/export the synthetic packet. Labels, sources, constraints, reviewer identity and absent live authorization survive export. Reset restores the canonical seed.

### Data and simulation boundary

This is an illustrative deterministic rules demonstration. Do not calculate physically meaningful UPS/cooling outcomes from arbitrary load shifts. For the specimen, the reserve values are authored scenario inputs; they are not outputs of a calibrated facility model. Any real evaluation requires a reviewed engineering model, appropriate operational expertise and approved traces.

In every case: `actuation_enabled = false`, `live_event_authorization = absent`, `external_writeback = none`. No HTTP action endpoint, scheduler token, utility dispatch channel, BMS/UPS/cooling write connection, payment request or sensitive-file upload exists in the demo design.

## 2. Canonical synthetic case and consistent numbers

**Case:** LW-DEMO-004 • **Illustrative event:** 12 October 2026, 14:00–14:30 UTC • **Site:** CQ-01.

Baseline facility demand: **12.0 MW**, composed of protected compute **7.0 MW**, potentially deferrable compute **3.0 MW**, facility/cooling/other load **2.0 MW**. These categories sum to 12.0 MW. They are specimen values, not measured telemetry.

Proposed change: defer **1.0 MW** of noncritical compute from 14:00–14:30 to 14:30–15:00 UTC. Simple illustrative energy bookkeeping is **0.5 MWh shifted**: 1.0 MW × 0.5 h. The nominal trace becomes 11.0 MW during the event and 13.0 MW during recovery, versus an assumed 12.0 MW baseline in each interval. This is **not energy saved**, a measured grid response, or a validated model of workload recovery.

| Check | Synthetic input / requirement | Result and UI language |
|---|---|---|
| Protected workload | 7.0 MW remains unchanged; protected workload alteration forbidden | Pass in this illustrative case; not a guarantee of real SLO protection |
| Noncritical deadline | Proposed completion 15:00 UTC; sample deadline 15:30 UTC | Pass for this specimen only |
| UPS reserve | Scenario-supplied 9.0 min minimum over the event; assumed required minimum 10.0 min | **Fail. Reject proposal for tabletop consideration** |
| Cooling reserve | Scenario-supplied 12% minimum headroom; assumed floor 10%, both defined against the same declared reference capacity | Pass for specimen; no claim this scalar captures thermal dynamics |
| Site cap | Sample 15.0 MW cap; proposed peak 13.0 MW | Pass for simple arithmetic; no electrical study implied |
| Core source coverage | All seven critical sources present with UTC timestamps | Available for illustrative review |
| Ancillary inventory evidence | Rack-label photograph not supplied; explicitly noncritical to this rules example | Record as missing; do not silently fill |
| Utility status | Simulated event request only | No commitment, measured delivery or dispatch authorization |
| Final state | Facility veto entered after source review | **VETO RECORDED · NO ACTUATION** |

### Source manifest

All timestamps use the same synthetic date, 2026-10-12. `observed_at`, `received_at` and event time must remain distinct.

| Source ID | Fictional source document | Observed / authored UTC | Received UTC | Important fields |
|---|---|---|---|---|
| SRC-GRID-004 | `demo-grid-event-004.json` | 13:35:00 | 13:35:02 | Event window, 1.0 MW requested reduction, simulated flag |
| SRC-LOAD-004 | `demo-site-load-004.csv` | 13:40:00 | 13:40:04 | 12.0 MW baseline and category breakdown |
| SRC-WORK-004 | `demo-workload-classes-004.csv` | 13:38:00 | 13:38:03 | Protected/noncritical classes; workload owner |
| SRC-SLO-004 | `demo-slo-exclusions-v3.json` | 12:00:00 | 12:00:01 | Protected change forbidden, noncritical deadline |
| SRC-UPS-004 | `demo-reserve-scenario-004.json` | 13:41:00 | 13:41:02 | Event reserve 9.0 min; scenario input, not a model output |
| SRC-COOL-004 | `demo-cooling-scenario-004.json` | 13:41:00 | 13:41:03 | Defined reference capacity and 12% reserve |
| SRC-TOPO-004 | `demo-topology-cq01-v2.json` | 12:15:00 | 12:15:01 | Declared scope and 15.0 MW sample cap |

Generation version: `lw-specimen-1.0`. No source is “live.” No freshness countdown uses the current clock; display absolute scenario timestamps. Do not reuse these filenames as evidence that files have actually been created or imported.

### Activity timeline

| UTC, 12 Oct 2026 | Synthetic activity |
|---|---|
| 13:35:02 | Simulated utility event added to local case manifest |
| 13:41:03 | Last required source received in the authored scenario |
| 13:42:00 | Proposed noncritical deferral assembled as illustrative candidate |
| 13:42:01 | Rule R-UPS-01 failed; proposed reserve 9.0 < minimum 10.0 min |
| 13:45:00 | Nia Rowe confirms protected workload classification for tabletop context |
| 13:46:00 | Ivo Chen records facility veto; reason and source linked |
| 13:47:00 | Ellis Noor assigned to review reserve assumptions; due 13 Oct 2026 at 10:00 UTC |
| 13:48:00 | Synthetic evidence packet version 1 prepared; no command sent |

Status is not dependent on wall-clock time or scroll position. All changes after reset are isolated local events with an explicit “local interaction” timestamp and a separate sequence number, never inserted into the fictional history as if they occurred in 2026.

## 3. Ten-record queue seed specification

Every rendered row includes **DEMO / SIMULATED**. Scope is fictional CQ-01. All case events last 30 minutes from 14:00 UTC on the listed date. Day-to-day case owner is Ivo Chen; compute review owner is Nia Rowe; data follow-ups belong to Ellis Noor. This is a specification for later seed data, not a claim that an operational dataset exists.

| Case | Event date | Proposed deferral | Final queue state | Decisive source / reason | Next action and due date (UTC) |
|---|---|---:|---|---|---|
| LW-DEMO-001 | 2026-10-09 | 0.4 MW | Completed — packet prepared | SRC-001; specimen rules pass; review recorded; no execution | Tess: review packet, Oct 10 10:00 |
| LW-DEMO-002 | 2026-10-10 | 0.6 MW | Pending — reviewer decision | SRC-002; required inputs present; reviewers have not decided | Nia: review exclusions, Oct 11 10:00 |
| LW-DEMO-003 | 2026-10-11 | 0.5 MW | Blocked — missing evidence | SRC-003; workload permission absent | Ellis: request permission review, Oct 12 10:00 |
| LW-DEMO-004 | 2026-10-12 | 1.0 MW | Rejected — facility veto | SRC-UPS-004; 9.0 min < 10.0 min required | Ellis: review reserve assumption, Oct 13 10:00 |
| LW-DEMO-005 | 2026-10-13 | 0.8 MW | Completed — packet prepared | SRC-005; illustrative review completed without dispatch | Tess: review report, Oct 14 10:00 |
| LW-DEMO-006 | 2026-10-14 | 0.7 MW | Pending — utility protocol review | SRC-006; local checks complete, counterparty assumptions unresolved | Rowan: examine protocol, Oct 15 10:00 |
| LW-DEMO-007 | 2026-10-15 | 0.9 MW | Rejected — compute veto | SRC-SLO-007; candidate includes a protected workload | Nia: remove protected workload, Oct 16 10:00 |
| LW-DEMO-008 | 2026-10-16 | 0.3 MW | Blocked — stale evidence | SRC-COOL-008; source age exceeds this specimen's declared freshness limit | Ellis: supply revised source, Oct 17 10:00 |
| LW-DEMO-009 | 2026-10-17 | 0.4 MW | Completed — packet prepared | SRC-009; specimen review recorded with uncertainty retained | Tess: inspect uncertainty note, Oct 18 10:00 |
| LW-DEMO-010 | 2026-10-18 | 0.6 MW | Pending — facility review | SRC-010; no facility decision recorded | Ivo: review case, Oct 19 10:00 |

Queue counts: **10 cases = 3 pending + 2 blocked + 2 rejected + 3 completed packets.** “Completed” never means load was curtailed. Total nominal proposed deferrals must not be added into delivered MW: they refer to different events and several were blocked/rejected. The default case is the fully specified record; additional cases need their own consistent source manifests before a future clickable build is accepted. Do not let a case link open LW-DEMO-004 while pretending to be another record.

## 4. Data dictionary

| Field / entity | Type and example | Rule / interpretation |
|---|---|---|
| `schema_version` | String `lw-specimen-1.0` | Export/reimport compatibility; reject unknown versions visibly |
| `is_synthetic` | Boolean `true` | Required on every record and export |
| `display_label` | String `DEMO — SYNTHETIC DATA` | Cannot be removed by filters, crop presets or export |
| `case_id` | String `LW-DEMO-004` | Stable ID; no real asset identifiers |
| `account_id`, `site_id` | `DEMO-CQ`, `CQ-01` | Foreign keys to explicitly fictional account/site |
| `offer_id` | Enum O1–O5 | Separately quotable module; primary example O3 |
| `stakeholder.role` | Facility buyer/operator/compute/data/utility/evaluator | Keep roles and organizations separate |
| `stakeholder.name` | Synthetic text | Clearly labeled fictional; no scraped real people |
| `event.start`, `event.end` | ISO 8601 UTC | End after start; visible timezone; no fake “now” |
| `event.signal_kind` | Enum `simulated_utility_request` | Never live |
| `source.source_id`, `source.document_ref` | Stable synthetic IDs | Every material value links to a source |
| `source.observed_at` | ISO 8601 UTC | When source observation/scenario input applies |
| `source.received_at` | ISO 8601 UTC | When source was received in fictional scenario; not substituted for observation time |
| `source.classification` | Synthetic / proposed restricted operational | Real records require explicit security classification and permission |
| `source.quality` | Present / stale / missing / conflicting | Unknown is not zero; required missing input blocks consideration |
| `source.permission_status` | Synthetic-only / absent / pending / approved for bounded use | Synthetic status does not stand in for real authorization |
| `source.version` | String | Retain version used in decision; changes supersede rather than silently overwrite |
| `load.baseline_mw` | Decimal 12.0 | Nonnegative; unit MW; nominal specimen total |
| `load.protected_mw` | Decimal 7.0 | Fixed lane in default candidate |
| `load.noncritical_mw` | Decimal 3.0 | Classification prerequisite; not automatically available flexibility |
| `load.facility_other_mw` | Decimal 2.0 | Together categories reconcile to baseline |
| `proposal.shift_mw` | Decimal 1.0 | No greater than eligible group under the illustrative rule |
| `proposal.from_window`, `to_window` | UTC interval pair | Explicit recovery interval and deadlines |
| `proposal.nominal_shift_mwh` | Derived decimal 0.5 | MW × hours; movement of energy, not savings |
| `workload.class` | Protected / conditional / noncritical / unknown | Unknown is excluded until reviewed |
| `workload.slo_rule_id` | `RULE-SLO-01` | Link to source and owner-approved rule; no external SLO imported |
| `workload.deadline` | ISO 8601 UTC | Must assess recovery as well as event window |
| `constraint.metric` | UPS minutes / cooling headroom % / site MW / SLO rule | Each has its own unit and basis; cannot aggregate unlike quantities |
| `constraint.minimum`, `maximum` | Decimal or null | Null means not provided, never permission to proceed |
| `constraint.scenario_value` | Decimal | Authored input; not evidence of physical modeling |
| `constraint.reference_basis` | Text/source ID | Required for percentages and reserve definitions |
| `constraint.result` | Pass / fail / unknown | Fail or required unknown blocks tabletop approval |
| `uncertainty.notes` | Text array | Limits, model assumptions and missingness; avoid invented confidence percentages |
| `analyst.annotation` | Text with source, author and timestamp | Explain rationale and competing interpretations |
| `review.facility`, `review.compute` | Pending / reviewed / veto / tabletop-only approval | Independent authority; veto cannot be overridden by other reviewer |
| `review.reason`, `review.source_ids` | Text and ID array | Required for rejection/veto and material exceptions |
| `utility.protocol_status` | Pending / reviewed for tabletop | Never live dispatch permission |
| `case.state` | Pending / blocked / rejected / completed-packet | “Complete” describes evidence work only |
| `task.owner`, `task.due_at` | Role/person + UTC timestamp | Named day-to-day accountability and dated next step |
| `pilot.nda_status`, `cyber_status`, `resilience_status`, `sow_status` | Absent / pending / synthetic example state | Labels prevent inference of real agreements |
| `live_event_authorization` | Enum `absent` | Fixed throughout demo |
| `actuation_enabled` | Boolean `false` | Fixed throughout demo |
| `audit.sequence`, `audit.event` | Integer + event record | Append-only illustrative history; local reset separate |
| `packet.version`, `packet.manifest` | Version + source ID array | Source linkage and labeling survive export |

### State precedence

1. Any explicit facility/compute veto or known hard-constraint violation → rejected; preserve every reason.
2. Otherwise, missing/unauthorized/stale critical input → blocked; no positive conclusion.
3. Otherwise, missing reviewer/protocol decision → pending.
4. Otherwise, packet can be completed for tabletop review only.

The central case has a known reserve violation, so its state is rejected. A completed packet can document a rejected decision; queue display uses the decision status as primary and packet readiness as a separate field to avoid hiding a veto.

## 5. Copy-ready sample evidence packet

**Cover:** LoadWindow / LW-DEMO-004 / Evidence packet v1  
**Persistent label:** DEMO — SYNTHETIC DATA · CONCEPT PREVIEW · NO ACTUATION  
**Prepared:** 12 October 2026, 13:48 UTC — synthetic scenario time  
**Scope:** CQ-01; 14:00–14:30 UTC simulated grid event  
**Decision:** Rejected for tabletop consideration — facility veto  
**Control authority:** None. Live-event authorization absent.

### Question and proposed change

Evaluate a nominal 1.0 MW noncritical compute deferral for 30 minutes, followed by a 30-minute recovery interval. Protected compute remains unchanged in the candidate. A simple arithmetic trace shows 0.5 MWh moved between intervals; no savings or delivered response is established.

### Evidence used

The seven source IDs in the manifest support the event, baseline, workload classifications, exclusion rule, reserve inputs and site scope. Observed and received timestamps remain attached. An ancillary rack-label image is absent and listed as missing. This does not fill or validate any missing critical engineering evidence.

### Comparison

| Interval, UTC | Baseline MW | Nominal candidate MW | Difference MW | Meaning |
|---|---:|---:|---:|---|
| 14:00–14:30 | 12.0 | 11.0 | −1.0 | Hypothetical event interval |
| 14:30–15:00 | 12.0 | 13.0 | +1.0 | Hypothetical recovery interval |

The one-hour nominal baseline and candidate energy both total 12.0 MWh. Actual workload energy, recovery power, losses and cooling dynamics are not modeled by this illustration.

### Failed check

`RULE-UPS-01`: source `SRC-UPS-004` gives an illustrative 9.0-minute reserve during the event. The assumed minimum is 10.0 minutes. The proposal fails the rule. The interface must show the threshold and source together; passing another check cannot compensate for this failure.

### Analyst note and alternative explanations

“The example is rejected on the supplied reserve input. The reserve could reflect a conservative scenario assumption, a different reference load, or an input error. None can be dismissed without a reviewed source revision. The absence of a calibrated model prevents operational conclusions.”

### Reviewer record

**Ivo Chen — fictional facility operator — 13:46 UTC:** “Veto recorded. Review the reserve assumption before comparing another candidate. No operational instruction is authorized.”

**Nia Rowe — fictional compute owner — 13:45 UTC:** “Protected workload classification reviewed for this synthetic tabletop only.”

Utility status: simulated protocol context; no acceptance of delivery. Live authorization: absent. No data-center power, workload, UPS or cooling command was sent.

### Next action and uncertainty

Ellis Noor reviews the reserve reference basis by 13 October 2026 at 10:00 UTC in the fictional chronology. Unknowns include calibration, source permission outside synthetic use, topology completeness for a real site, recovery behavior, liability allocation and real counterparty requirements.

### Export contract

Future demo supports a local printable packet and versioned JSON manifest; no server upload. Both retain synthetic labels, units, timestamps, source versions, uncertainties, decision state and absent authority. Reimport of a supported labeled packet restores only the local review view; it must not create a production connection. Sanitized source text is treated as data. Export/reset controls state their actual effects.

## 6. Synthetic CRM/pilot record

Show a fictional account summary, not a sales dashboard with invented ARR.

**Deal label:** DEMO / CQ-01 tabletop design — illustrative stage only.  
**Selected module:** O3 Compute Proof.  
**Commercial hypothesis:** $15,000/site; not a quote accepted or revenue booked.  
**Stage:** Pilot design review — simulated.  
**Facility/compute/utility stakeholders:** three distinct role entries.  
**Other owners:** day-to-day operator and data/integration owner.  
**NDA:** synthetic checklist placeholder; no real agreement.  
**Cybersecurity/resilience:** pending in the synthetic pilot record.  
**Bounded-tabletop agreement:** draft example only.  
**Live-event authorization:** absent.  
**Next task:** facility sponsor to confirm evaluation question; illustrative owner/date only.

Illustrative stages: discovery → owner alignment → NDA/data permission → approved retrospective scope → signed paid tabletop SOW → evaluation → go/no-go. Every stage is labeled illustrative and must not imply the current record passed it. No manufactured signature images, partner badges or fake closed-won metrics.

## 7. Paid pilot ask and qualification

### Copy-ready ask

**Start with one funded tabletop question.**

“Request a scoped evaluation for one site or workload group. Bring a facility budget owner, a named operator, a compute sponsor and a data owner; include the utility counterparty for event-protocol review. We will first discuss scope and permissions. Any historical traces are handled only through an agreed legal, procurement, cybersecurity and resilience process.”

Button: **Request a paid evaluation**.  
Price note: **Compute Proof: $15,000/site is a test hypothesis for discussion. Final scope and commercial terms require a conditional SOW.**  
Boundary: **Please do not submit operational traces, credentials, SLO documents, topology files or sensitive records through this form.**

First-pilot recommendation: O3 Compute Proof, because it tests the central decision-support claim. O1/O2 prerequisites may be quoted separately where required; O4/O5 remain distinct offers, not bundled automatically or removed from the site.

### Intake fields and behavior

Required: name, work email, organization, role, organization type (colo / hyperscale / utility / consultant / compute partner / other), offer interest, pilot timeframe, brief non-sensitive evaluation question, permission to follow up. Optional: approximate site-count band, current workflow category, whether a facility budget owner/operator/data owner has been identified. Ask for role availability rather than colleagues' personal details in the public form. Utility submissions route to counterparty interest, not facility buyer count.

Follow-up consent: **“You may contact me about this evaluation request.”**  
Separate unchecked marketing consent: **“Send me occasional LoadWindow research and product updates.”**

Notice: **“Do not include operational, confidential or sensitive information. This request does not authorize data access or control.”**

Connected success state later: **“Your request was received for manual review. No pilot or data access has been authorized.”** Use only after a confirmed successful submission. Do not promise a response time until operations can support it. Disconnected prototype state: **“Preview only. Your information has not been sent.”** No fake meeting-booked confirmation. Do not collect real data into a purely local prototype; use prefilled synthetic examples for form QA.

Optional waitlist retains the brief's work email, role, organization, sector/site count, current workflow, pilot timeframe and explicit follow-up preference; separate marketing consent. It is a weak signal, not proof of willingness to pay.

### Staged protocol

| Gate | Required evidence | Failure / pause condition |
|---|---|---|
| 1. Accountable participants | Named facility budget owner, operator, compute sponsor, data owner and utility counterparty | Utility interest without a facility sponsor is not a qualified paid pilot |
| 2. Permission | NDA, appropriate procurement/legal approval, trace access rights, security classification and handling plan | No real records until authorized |
| 3. Pilot design | One selected module, approved traces, historical comparator, baseline, evaluator, observation window, failure thresholds and reversible outputs | Missing comparator or undefined scope pauses work |
| 4. Funded commitment | Facility and compute sponsorship; signed conditional paid SOW and pilot design | Waitlist/traffic/verbal enthusiasm alone does not pass |
| 5. Cyber/resilience | Documented reviews and no-actuation boundary for tabletop; utility validates event protocol | Missing resilience/security sign-off pauses work |
| 6. Retrospective tabletop | Manually assisted evaluation of approved historical evidence, source-linked decisions and exceptions | Constraint breach fails candidate; missing critical evidence blocks it |
| 7. Go/no-go | Evaluator findings, operational acceptance, commercial willingness and documented unresolved risks | No autonomous-control shortcut to manufacture value |
| Separate future live-test gate | New bounded test authorization, reviewed control architecture, staged certification as applicable, named authority and contractual liability allocation | A tabletop approval never authorizes a live test |

This task does not run a tabletop or obtain signatures. Those instructions in the research brief are future execution requirements needing actual owners, permissions and records.

## 8. Pilot scorecard and pre-registration

**Primary technical question:** Does the proposed decision-support method identify constraint-violating candidates and produce inspectable flexibility estimates against an approved historical comparator?

**Primary commercial question:** Will the distinct facility budget owner commit to a paid, bounded evaluation?

Suggested starting protocol for negotiation: one permissioned site; a frozen four-week retrospective window; 20 preselected event/candidate windows including ineligible and missing-data cases. This sample design is a planning hypothesis, not evidence that 20 windows establish reliability. The independent evaluator and facility/compute owners must approve sample sufficiency, event selection and thresholds in the SOW before any real comparison.

| Metric | Definition and comparator | Proposed precommitted rule | Evidence / current state |
|---|---|---|---|
| Constraint-violating accepted proposals | Count accepted candidates with any reserved UPS/cooling/SLO breach, compared with evaluator-adjudicated traces | **Fail on any violation; target zero** | Synthetic rule example only; no real result |
| Known critical violations missed | Critical failures identified by evaluator but not flagged by method | **Zero permitted in evaluation set** | Requires reviewed labels and complete historical evidence |
| Required evidence coverage | Required fields with permitted, timestamped, source-linked values / all required fields | **100% for any candidate advanced to review; otherwise blocked** | Specimen shows core coverage and separately records ancillary missingness |
| Reproducibility | Same approved inputs/rules/version → same decision and packet fields | Exact match for deterministic checks | No nondeterministic “confidence” generation |
| Flexibility estimate agreement | Proposed feasible MW/MWh versus independent historical reconstruction under identical constraints | Proposed discussion threshold: absolute energy-error / nonzero comparator energy ≤10%; report zero-comparator cases separately | Hypothesis only; evaluator must accept/change before pilot. Rebound and excluded cases reported, not hidden |
| Operator acceptance | Documented facility and compute assessment of usefulness and feasibility | Both reviewers explicitly conclude acceptable for stated planning use; dissent preserved | No automatic “approved” inference from absence of veto |
| Review usability | Time to find source/reason plus evidence-navigation errors in observed tasks | Record distribution and errors; exploratory, no invented promised time saving | Inform later usability criteria |
| Commercial conversion | Distinct qualified facility buyers signing paid SOW / distinct qualified facility buyers | Record actual counts and denominator; no assumed conversion rate | Currently unmeasured |
| Willingness to pay | Tested amount, scope, buyer authority and signed conditional commitment | Written paid commitment, not page engagement | All supplied prices remain hypotheses |

The “feasible” label is conditional on evidence and model validity. Zero observed breaches in a small retrospective set does not prove production reliability. Preserve the brief's evidence grading: category activity is well supported; LoadWindow's monetization and reliability under control are unproven.

## 9. Disclaimers and claims language

**Global footer / concept notice:**

“LoadWindow is a research-stage concept for data-center flexibility decision support. Product visuals use synthetic records. No operating product, customer results, production integrations, demand validation or accepted pricing is represented.”

**Demo banner:**

“DEMO — SYNTHETIC DATA · CONCEPT PREVIEW. No grid response, workload shift, cooling change or UPS adjustment can be executed here. Review actions change local demo state only.”

**Pricing notice:**

“Prices are proposed test hypotheses for interviews and a conditional paid evaluation. They are not market benchmarks, vendor quotes or active checkout offers.”

**Source attribution:**

“EPRI DCFlex and Emerald AI/Silicon Valley Power are cited as examples of category activity. No affiliation, endorsement, certification or evidence of LoadWindow performance is implied.”

**Uncertainty:**

“Source timestamps, missing evidence, assumptions and reviewer disagreements are part of the result. A proposal is not an operational instruction.”

**Screenshot caption:**

“LoadWindow concept demo using invented records. This is a capture of a locally built prototype only when such a prototype has actually been built and captured; it does not demonstrate a live integration.”

Before a build exists, captions must instead read **“Planned screenshot composition — no implementation capture yet.”** Never call generated UI art a real product screenshot.

### Claims allowed / withheld

Allowed: proposed scope; specific questions; evidence the demo is designed to expose; accurately attributed category research; transparent hypotheses; inspectable synthetic examples.

Withheld until evidence exists: actual customers, funding, partnerships, certifications, live status, connected systems, saved money, reduced risk, measured accuracy, guaranteed SLO protection, delivered MW, product deployment, signed revenue and domain ownership. Do not publish testimonials from fictional people. A small “Customer evidence not yet available” note fulfills the proof gap honestly; use methodology and specimens as the substantive evidence section.

## 10. Analytics event plan

This is a proposed future implementation. No tracker or campaign is configured here. Test events must carry an environment flag and be excluded from production reporting. Consent rules and retention depend on the actual implementation and approved privacy notice; nonessential analytics should remain off until the appropriate consent choice is obtained.

| Event | Trigger | Allowed properties | Verification / counting |
|---|---|---|---|
| `page_view` | Actual route view after consent where required | Sanitized route, environment, allowlisted UTM source/campaign, referrer domain | One per route view; no full query string or form values |
| `offer_card_view` | ≥50% card visible for ≥1 s | Offer ID, route | Once per offer per page view; horizontal tour must not inflate repeated views |
| `demo_open` | Demo entry or case actually opens | Entry route, synthetic case ID, environment | Separate from paid intent |
| `pilot_cta` | Paid-evaluation CTA click | Route, offer ID, placement, UTM allowlist | Intent only, not submission |
| `form_start` | First meaningful form interaction | Form type, route, offer ID | Once per form session; no typed contents |
| `form_submit` | Server confirms accepted submission | Form type, offer ID, environment, non-identifying transaction token | Never fire success on click or local preview; distinguish waitlist and pilot |
| `meeting_booked` | Confirmed actual booking from approved scheduling process | Form type, offer interest, coarse channel | Verified booking only; no fake calendar state |
| Optional `demo_veto` | Explicit local veto action | Synthetic case ID and role category | Product comprehension metric; no operational intent or real free-text reason |

Exclude names, email addresses, organization names, operational traces, asset IDs, source-document text, free-text questions, credentials and personal information from analytics. Avoid fingerprinting and hashed-email identifiers. Dedupe contacts within authorized lead handling, using contact details there—not in event payloads. Keep deletion/unsubscribe handling and retention limits in the future operational process. UTM values must be allowlisted/sanitized and may not carry emails or sensitive identifiers.

**Demand dashboard fields:** distinct facility budget owner; named operator; compute sponsor; utility counterparty availability; authorized dataset; paid willingness/amount; SOW status. Report each separately. A utility meeting, consultant referral and facility lead about the same pilot are not three customers. Site-count expansion is a hypothesis until verified purchasing scope exists.

## 11. Acquisition and ad variants

Channels: utility large-load programs, data-center power consultants, colo operators and compute-platform partners. LinkedIn targeting centers on the facility power-infrastructure buyer; separate campaigns/labels for counterparty or referral outreach. Dual-sided pilot sponsorship is required. This is copy and planning, not authorization to send messages, purchase ads or create accounts.

### Variant A — buyer job / constraint conflict

**Headline:** A grid signal is not a dispatch decision.

**Primary text:** Grid-event opportunities meet protected workload SLOs, UPS reserve and cooling constraints. LoadWindow is exploring read-only tabletop evaluations that put those limits beside a proposed compute shift. For power-infrastructure leads at colo and hyperscale operators.

**CTA:** Discuss a paid tabletop.

**Destination:** `/solutions/facility-power-teams` with O3 selected in the pilot link.

**Visual:** Original time-window diagram; fixed protected workload lane; visible rejected proposal; “Concept preview · Simulated data · No actuation.”

### Variant B — human-reviewed artifact

**Headline:** Bring the evidence to the review.

**Primary text:** Inspect one simulated proposal with its source timestamps, reserve constraints, reviewer decision and unresolved questions. LoadWindow's proposed evaluation gives facility, compute and utility participants a shared case to examine—without connecting to production controls.

**CTA:** View the sample evidence packet.

**Destination:** `/resources/evidence-packet` → paid-evaluation CTA.

**Visual:** Original packet excerpt with source manifest and veto rationale; no competitor screenshot or customer logo.

### Proposed capped experiment

Design hypothesis: 14 days, **$600 total cap**, $300 per variant, no automatic budget increase. This is a recommended experiment budget, not approved spending. Compare the two messages within the same facility-buyer audience and keep utility/partner interest in a separate cohort. Record targeting, daily spend, actual clicks, consented requests, qualified facility conversations and confirmed meetings. CPC = actual spend / actual clicks; cost per qualified meeting = actual spend / actual qualified meetings. With zero outcomes report “no observed outcome,” not a misleading zero cost.

Pause a variant after its $300 cap, or after $150 with zero qualified facility conversations for manual review; also pause on tracking failure or mismatch between ad and destination. Small samples are directional, not statistical proof. Do not invent sample campaign results. The substantive commitment is a funded three-party tabletop with a facility owner, not impressions or delivered-megawatt claims.

## 12. Responsive screenshot and product-preview brief

**Required later:** real browser captures of the built deterministic prototype at **1440 px desktop width** and **390 px mobile width**. No capture is produced or claimed by this spec-only task.

### Desktop frames

1. **Queue:** ten cases, counts 3/2/2/3, status reasons, fictional owner, due date, labels on every row. Show data-dense but legible UI.
2. **Opened LW-DEMO-004:** persistent global badges, time-synced event, protected/noncritical lanes, SLO deadline, UPS/cooling reserve check, proposal, source pane and veto state. Reserve source and failed threshold visible together.
3. **Review interaction:** required reason, local-only action feedback and explicit no-control boundary. No green “live” dot or operating-system integration badge.
4. **Report:** packet cover, comparison, failure reason, source index, uncertainty, reviewer and local export. Include page watermark and concept status.
5. **Pilot record:** fictional account and separate facility/compute/utility stakeholders; NDA, cyber and tabletop gates; live authorization absent.

Suggested desktop opened-record geometry: 64 px banner/header, 220 px queue/sidebar, ~780 px main case, ~360 px evidence pane within a 1440 px viewport, adapting gutters as needed. Validate actual fit; no 9 px labels to force density. The visible no-actuation boundary belongs in the main header, not only the footer.

### Mobile frames

At 390 px, show persistent two-line status banner, case ID/event timezone, decision summary, a vertically reformatted chart summary, source time and failed reserve check before deeper panels. Source pane becomes a labeled full-width drawer or section with keyboard focus handling. Reviewer buttons sit below evidence with no overlay hiding provenance. Keep product copy ≥16 px and timestamp/caption text ≥13 px. Provide two captures if one screen cannot hold both decision and evidence; do not shrink the whole desktop UI into one image.

**Desktop alt text:** “LoadWindow synthetic case LW-DEMO-004. A proposed 1.0 MW noncritical deferral is rejected because the illustrative UPS reserve is 9 minutes against a 10-minute minimum. Source timestamps, facility veto and no-actuation state are visible.”

**Mobile alt text:** “Mobile LoadWindow concept preview showing the same synthetic reserve violation, linked source time and facility veto. No systems are connected.”

Capture the homepage hero separately at both widths once built. Review at 100% zoom for correct numbers, units, chronology, readable labels, consistent typography, no proprietary logos, no real customer identifiers, and watermark retention. The unavailable old preview cannot substitute for implementation evidence.

## 13. Parent-managed tracking and unresolved decisions

Preserve these future Notion fields without accessing Notion now: **idea number; working title; buyer/budget owner; operator; hypothesis; five offer IDs; price hypotheses; source links; contact consent; interview date; permissioned dataset status; baseline/evaluator/threshold; paid SOW status; integration owner; safety boundary; regulatory review; demo URL; screenshot verification; name/domain verification; traffic cohort/spend; qualified meetings; decision; next action.**

Historical metadata: Concept 38, original working concept Data Center Power Orchestrator, prior proposed brand Compute Waypoint, employee handoff category D. Use LoadWindow publicly; do not recycle prior domain availability claims.

Outstanding before implementation/launch: chosen visual territory, original approved logo/assets, verified brand/domain, real legal entity and privacy contact, authorized lead destination, retention policy, actual social URLs and repository/deployment target. Before any real pilot: named sponsors/owners, permissioned trace access, reviewed model/comparator, scoped funded SOW, cyber/resilience review, utility protocol and liability allocation. These are open dependencies, not omitted website content.

Expansion hypothesis: individual-site planning/evidence could extend to cross-site scheduling and utility flexibility programs if control becomes appropriately safe and economically contracted. Estimate potential revenue later from **verified distinct buyer count × tested annual contract value × reachable share**, and assess services/integration cost separately. Sector demand, equipment capex and projected electricity consumption are not addressable software revenue.

## 14. Acceptance before future pushing or publishing

- Five offers remain distinct on home, menu, portfolio, dedicated pages, pricing and intake.
- Every price and value claim has the correct hypothesis/evidence status; no $100,000 sale claim is introduced.
- DEMO/SIMULATED DATA appears in hero visual, workflow, every demo frame, chart/report and export.
- Every decision links to source times, rule versions, uncertainties, responsible reviewer and next action.
- Facility and compute vetoes remain independent. No route, control or connector permits actuation.
- Seed arithmetic, chronological events, counts and statuses reconcile; protected-workload and missing-data failures are visible.
- Data permissions, physical/control boundaries and commercial barriers are explained separately.
- Forms have consent, visible labels, honest delivery states and no operational uploads; auth does not collect credentials while disconnected.
- Analytics does not contain operational/personal data and distinguishes real verified events from previews/tests.
- Source attributions, original text/diagrams, asset licenses, privacy notices and human sign-off requirements are visible.
- Desktop/mobile captures are from an actual built demo; reduced motion, keyboard, touch and short-screen layouts work.
- Actual pilot success and paid commitment are measured separately; nothing is marked successful from traffic alone.
