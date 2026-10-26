export const offers = [
  {
    id: "compute-desk",
    name: "Compute Desk",
    number: "01",
    scope: "Power-capacity and load-inventory audit",
    short: "Know what sits behind the load.",
    description:
      "Build a source-linked view of facility capacity, electrical topology and the workloads it supports. Make missing evidence visible before discussing flexibility.",
    price: "$10,000",
    unit: "per site",
    asset: "facility-drawing",
    icon: "Buildings",
    inputs: [
      "Approved capacity inventory",
      "Facility topology and load traces",
      "Declared reserve requirements",
    ],
    outputs: [
      "Source-linked capacity inventory",
      "Missing-evidence register",
      "Site scope and assumptions",
    ],
    steps: [
      "Map the declared site boundary",
      "Reconcile inventory with load records",
      "Review discrepancies with the operator",
    ],
    owner: "Facility power-infrastructure lead",
    boundary: "An inventory assessment is not a certified electrical study.",
  },
  {
    id: "compute-review",
    name: "Compute Review",
    number: "02",
    scope: "Workload flexibility classification with SLO exclusions",
    short: "Define what must stay protected.",
    description:
      "Separate protected work from candidates for a tabletop. Attach service commitments, deadlines and a named compute reviewer to every classification.",
    price: "$8,000",
    unit: "per workload group",
    asset: "rack-room",
    icon: "Stack",
    inputs: [
      "Permissioned scheduler traces",
      "Workload classes and deadlines",
      "Protected service-level objectives",
    ],
    outputs: [
      "Flexibility classification matrix",
      "Explicit SLO exclusions",
      "Compute-owner review record",
    ],
    steps: [
      "Identify workload classes",
      "Apply protected SLO exclusions",
      "Resolve uncertain classifications",
    ],
    owner: "Compute owner, with facility sponsor",
    boundary: "Classification never changes a workload or its scheduler.",
  },
  {
    id: "compute-proof",
    name: "Compute Proof",
    number: "03",
    scope: "Grid-event simulation and proposed curtailment plan",
    short: "Test the proposal against the limits.",
    description:
      "Bring a historical event, workload constraints and facility reserves onto one timeline. Examine a proposed noncritical shift in a bounded tabletop.",
    price: "$15,000",
    unit: "per site",
    asset: "power-stack",
    icon: "Waveform",
    inputs: [
      "Historical facility load",
      "Simulated or approved event protocol",
      "UPS, cooling and SLO constraints",
    ],
    outputs: [
      "Vetoable tabletop proposal",
      "Constraint comparison",
      "Alternative explanations and evidence",
    ],
    steps: [
      "Agree the baseline and comparator",
      "Construct a proposed event response",
      "Review each constraint and record a decision",
    ],
    owner: "Facility buyer, compute sponsor and utility counterparty",
    boundary:
      "Authored scenario inputs are not calibrated engineering predictions.",
  },
  {
    id: "compute-signal",
    name: "Compute Signal",
    number: "04",
    scope: "Operator-approved event coordination and audit trail",
    short: "Keep authority with the operator.",
    description:
      "Coordinate the review of a proposal with separate facility, compute and utility responsibilities. Preserve objections and the reason behind every decision.",
    price: "$3,000",
    unit: "per month / site",
    asset: "rack-room",
    icon: "GitBranch",
    inputs: [
      "Reviewed proposal and evidence",
      "Named reviewer responsibilities",
      "Event protocol and objections",
    ],
    outputs: [
      "Operator-reviewed coordination record",
      "Facility and compute veto trail",
      "Dated next actions",
    ],
    steps: [
      "Assign reviewers and authority",
      "Record review, exceptions and vetoes",
      "Prepare the coordination record",
    ],
    owner: "Named day-to-day facility operator",
    boundary:
      "This offer does not authorize a live event or send dispatch commands.",
  },
  {
    id: "compute-report",
    name: "Compute Report",
    number: "05",
    scope: "Contract/performance evidence for flexibility agreements",
    short: "Leave a decision you can explain.",
    description:
      "Assemble a traceable packet of inputs, assumptions, decisions and contract questions. Keep uncertainty beside the evidence a counterparty needs to review.",
    price: "$5,000",
    unit: "per quarter / site",
    asset: "facility-drawing",
    icon: "Files",
    inputs: [
      "Reviewed event record",
      "Agreement requirements",
      "Available comparison evidence",
    ],
    outputs: [
      "Exportable evidence packet",
      "Source and assumption index",
      "Contract question register",
    ],
    steps: [
      "Map agreement evidence needs",
      "Assemble provenance and reviewer decisions",
      "Export for human contractual review",
    ],
    owner: "Facility sponsor and agreement reviewers",
    boundary:
      "Evidence preparation is not legal advice, certification or verified performance.",
  },
];
export const sources = [
  [
    "SRC-GRID-004",
    "Simulated utility event",
    "13:35:00",
    "13:35:02",
    "Event window · 1.0 MW requested",
  ],
  [
    "SRC-LOAD-004",
    "Facility load specimen",
    "13:40:00",
    "13:40:04",
    "12 MW total · 7 protected / 3 noncritical / 2 facility",
  ],
  [
    "SRC-WORK-004",
    "Workload classification",
    "13:38:00",
    "13:38:03",
    "Protected and noncritical classes",
  ],
  [
    "SRC-SLO-004",
    "Protected SLO exclusions",
    "12:00:00",
    "12:00:01",
    "Protected changes forbidden · deadline 15:30",
  ],
  [
    "SRC-UPS-004",
    "UPS reserve scenario",
    "13:41:00",
    "13:41:02",
    "9 min scenario input · 10 min minimum",
  ],
  [
    "SRC-COOL-004",
    "Cooling reserve scenario",
    "13:41:00",
    "13:41:03",
    "12% headroom · 10% minimum",
  ],
  [
    "SRC-TOPO-004",
    "Declared topology",
    "12:15:00",
    "12:15:01",
    "CQ-01 scope · 15 MW sample cap",
  ],
];
export const trace = [
  { time: "13:30", baseline: 12, proposal: 12, protected: 7 },
  { time: "14:00", baseline: 12, proposal: 11, protected: 7 },
  { time: "14:30", baseline: 12, proposal: 13, protected: 7 },
  { time: "15:00", baseline: 12, proposal: 12, protected: 7 },
];
export const cases = [
  [
    "001",
    "09",
    "0.4",
    "Completed",
    "Packet prepared",
    "Tess Arlen",
    "Review packet",
    "10",
  ],
  [
    "002",
    "10",
    "0.6",
    "Pending",
    "Reviewer decision",
    "Nia Rowe",
    "Review exclusions",
    "11",
  ],
  [
    "003",
    "11",
    "0.5",
    "Blocked",
    "Workload permission absent",
    "Ellis Noor",
    "Request permission review",
    "12",
  ],
  [
    "004",
    "12",
    "1.0",
    "Rejected",
    "UPS reserve below minimum",
    "Ivo Chen",
    "Review reserve assumption",
    "13",
  ],
  [
    "005",
    "13",
    "0.8",
    "Completed",
    "Packet prepared",
    "Tess Arlen",
    "Review report",
    "14",
  ],
  [
    "006",
    "14",
    "0.7",
    "Pending",
    "Utility protocol review",
    "Rowan Pike",
    "Examine protocol",
    "15",
  ],
  [
    "007",
    "15",
    "0.9",
    "Rejected",
    "Protected workload included",
    "Nia Rowe",
    "Remove protected workload",
    "16",
  ],
  [
    "008",
    "16",
    "0.3",
    "Blocked",
    "Cooling evidence stale",
    "Ellis Noor",
    "Supply revised source",
    "17",
  ],
  [
    "009",
    "17",
    "0.4",
    "Completed",
    "Uncertainty retained",
    "Tess Arlen",
    "Inspect uncertainty note",
    "18",
  ],
  [
    "010",
    "18",
    "0.6",
    "Pending",
    "Facility review",
    "Ivo Chen",
    "Review case",
    "19",
  ],
].map(([num, day, mw, status, reason, owner, next, due]) => ({
  id: `LW-DEMO-${num}`,
  num,
  date: `2026-10-${day}`,
  mw: Number(mw),
  status,
  reason,
  owner,
  next,
  due: `2026-10-${due} 10:00 UTC`,
  synthetic: true,
}));
export const people = [
  ["Mara Vale", "Facility buyer / budget owner"],
  ["Ivo Chen", "Day-to-day facility operator"],
  ["Nia Rowe", "Compute owner"],
  ["Ellis Noor", "Data / integration owner"],
  ["Rowan Pike", "Utility counterparty"],
  ["Tess Arlen", "Independent evaluator"],
];
export const faq = [
  [
    "Is LoadWindow an operating product?",
    "LoadWindow is a research-stage concept with an isolated, synthetic demonstration. No customer outcomes, production connections, accepted pricing or live controls are represented.",
  ],
  [
    "Can the demo shift a workload or dispatch power?",
    "No. The demo has no operational connections. It cannot shift compute, respond to the grid, adjust cooling or UPS settings, or write back to an external system. Every proposal remains human-reviewed and vetoable.",
  ],
  [
    "Who should sponsor the first evaluation?",
    "A data-center power-infrastructure lead at a colo or hyperscale operator owns the budget and accountability. A named operator, compute sponsor and data/integration owner participate. The utility large-load team is a separate counterparty.",
  ],
  [
    "What data would a real tabletop need?",
    "Approved historical facility load, scheduler traces, workload SLOs, utility signals, reserve assumptions and topology. Real records require appropriate procurement, legal and security permissions before access. Do not upload records through this concept site.",
  ],
  [
    "Are these prices current offers?",
    "No. All five prices are high-uncertainty test hypotheses for interviews and conditional statements of work. They are not market benchmarks, vendor quotes or accepted rates.",
  ],
  [
    "What would justify moving beyond a demo?",
    "Facility and compute sponsors must sign a funded tabletop pilot, the utility counterparty must validate the event protocol, approved traces must exist, and cyber/resilience gates must be documented. Pause if permission, safety sign-off or a historical comparator is unavailable.",
  ],
];
export const researchLinks = [
  {
    title: "EPRI · DCFlex initiative",
    url: "https://dcflex.epri.com/",
    description:
      "A program studying data-center flexibility. Category activity does not establish LoadWindow safety, revenue or endorsement.",
  },
  {
    title: "Emerald AI · Silicon Valley Power pilot",
    url: "https://www.emeraldai.co/blog/silicon-valley-power-and-emerald-ai-launch-pilot-to-demonstrate-flexible-data-centers-in-santa-clara",
    description:
      "The April 2026 announcement describes a utility-linked pilot. It does not independently establish LoadWindow value or safety.",
  },
  {
    title: "NVIDIA · participant report",
    url: "https://blogs.nvidia.com/blog/from-megawatts-to-tokens-how-nvidia-maximizes-ai-factory-production/",
    description:
      "A September 2026 participant account reports Emerald AI Conductor production use at Eos. This is attributed operational context, not independent validation of LoadWindow.",
  },
  {
    title: "Schneider Electric · DCIM",
    url: "https://www.se.com/us/en/work/software/data-center-infrastructure-management-dcim/",
    description:
      "Facility management, power/cooling visibility and planning overlap with parts of this workflow.",
  },
  {
    title: "Google · demand response",
    url: "https://cloud.google.com/blog/products/infrastructure/using-demand-response-to-reduce-data-center-power-consumption",
    description:
      "An operator account of scheduling non-urgent compute around power-system needs.",
  },
];
export function packetFor(record = cases[3], localReviews = []) {
  return {
    schema_version: "lw-specimen-1.0",
    display_label: "DEMO — SYNTHETIC DATA · CONCEPT PREVIEW",
    is_synthetic: true,
    case_id: record.id,
    account: "DEMO / Cedar Quay Compute",
    site: "DEMO / CQ-01",
    event: {
      start: record.date + "T14:00:00Z",
      end: record.date + "T14:30:00Z",
    },
    proposal_mw: record.mw,
    state: record.status,
    reason: record.reason,
    actuation_enabled: false,
    live_event_authorization: "absent",
    external_writeback: "none",
    scenario_note:
      "Authored illustrative inputs, not calibrated model outputs.",
    ...(record.num === "004"
      ? {
          baseline_mw: 12,
          protected_mw: 7,
          noncritical_mw: 3,
          facility_mw: 2,
          proposed_event_mw: 11,
          recovery_mw: 13,
          energy_shifted_mwh: 0.5,
          energy_note: "Shifted, not saved or delivered.",
          ups_minutes: 9,
          required_ups_minutes: 10,
          cooling_percent: 12,
          required_cooling_percent: 10,
          sources: sources.map(([id, title, observed, received, fields]) => ({
            id,
            title,
            observed_at: record.date + "T" + observed + "Z",
            received_at: record.date + "T" + received + "Z",
            fields,
            is_synthetic: true,
          })),
          missingness: ["Ancillary rack-label photograph not supplied"],
          reviewer: "DEMO / Ivo Chen",
          decision: "Facility veto",
          alternative_explanation:
            "Reserve assumptions may be inconsistent or conservative; no exception can be inferred.",
          next_action:
            "DEMO / Ellis Noor: review reserve assumptions by 2026-10-13 10:00 UTC",
        }
      : {
          source: {
            id: `SRC-${record.num}`,
            summary: record.reason,
            is_synthetic: true,
          },
          detail_limit:
            "Queue specimen; no fully populated operational source manifest.",
          next_action: record.next,
          due: record.due,
        }),
    local_reviews: localReviews,
  };
}
export function downloadJson(data, name) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
