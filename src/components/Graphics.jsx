import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  LockKey,
  Files,
  ShieldCheck,
} from "@phosphor-icons/react";
import { trace } from "../data";

// React owns the marks and labels; GSAP only reveals already-computed geometry.
// Every numeric figure describes the same authored LW-DEMO-004 fixture.
export function Figure({
  number = "01",
  title,
  children,
  className = "",
  note = "LW-DEMO-004 · 12 OCT 2026 · SYNTHETIC DATA",
}) {
  return (
    <figure className={`decision-figure ${className}`}>
      <figcaption>
        <span>
          FIG. {number} / {title}
        </span>
        <span className="figure-mode">DEMO</span>
      </figcaption>
      {children}
      <div className="figure-source">
        <span>{note}</span>
        <span>NO ACTUATION ↗</span>
      </div>
    </figure>
  );
}

export function LoadComposition({ compact = false }) {
  return (
    <Figure
      title="The load inventory"
      className={compact ? "compact-figure" : ""}
    >
      <div className="composition-title">
        <div>
          <span className="graphic-label">BASELINE FACILITY LOAD</span>
          <strong>
            12<small> MW</small>
          </strong>
        </div>
        <span className="window-stamp">
          ONE SITE
          <br />
          THREE CLASSES
        </span>
      </div>
      <div
        className="composition-bars"
        role="img"
        aria-label="12 MW baseline comprises 7 MW protected compute, 3 MW noncritical compute and 2 MW facility load."
      >
        {[
          ["Protected", 7, "protected"],
          ["Noncritical", 3, "flexible"],
          ["Facility", 2, "facility"],
        ].map(([label, value, c]) => (
          <div key={c} className={`composition-column ${c}`}>
            <div className="column-track">
              <i
                className="grow-y"
                style={{ height: `${(value / 7) * 100}%` }}
              />
              <b>
                {value}
                <small> MW</small>
              </b>
            </div>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="graphic-insight">
        <LockKey size={17} /> 7 MW stays protected in every proposed interval.
      </div>
    </Figure>
  );
}

export function EventWindow({ interactive = false, compact = false }) {
  const [mode, setMode] = useState("proposal");
  return (
    <Figure
      number="02"
      title="A shift, not a saving"
      className={compact ? "compact-figure" : ""}
    >
      <div className="event-summary">
        <div>
          <span className="graphic-label">PROPOSED DEFERRAL</span>
          <strong>
            1<small> MW / 30 MIN</small>
          </strong>
        </div>
        {interactive ? (
          <div className="graphic-tabs" aria-label="Load profile">
            {["baseline", "proposal"].map((m) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {m}
              </button>
            ))}
          </div>
        ) : (
          <span className="window-stamp">
            14:00—14:30
            <br />
            UTC
          </span>
        )}
      </div>
      <div
        className="window-plot"
        role="img"
        aria-label={`Synthetic ${mode} load. Baseline 12 MW. Proposal 11 MW during the event and 13 MW during recovery. Cap 15 MW. Protected compute 7 MW throughout.`}
      >
        <div className="plot-labels">
          <span>15 MW cap</span>
          <span>12 baseline</span>
          <span>7 protected</span>
        </div>
        <div className="plot-drawing">
          <div className="plot-window">
            <span>EVENT</span>
          </div>
          <svg
            viewBox="0 0 300 140"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[15, 12, 7].map((n) => (
              <line
                key={n}
                x1="0"
                x2="300"
                y1={140 - n * 8}
                y2={140 - n * 8}
                className="chart-guide"
              />
            ))}
            <path
              className="protected-path draw-path"
              pathLength="1"
              d="M0 84 H300"
            />
            <path className="baseline-path" d="M0 44 H300" />
            <path
              className="candidate-path draw-path"
              pathLength="1"
              d={
                mode === "baseline"
                  ? "M0 44 H300"
                  : trace
                      .map(
                        (d, i) =>
                          `${i === 0 ? "M" : "H"}${i * 100}${i === 0 ? " " + (140 - d.proposal * 8) : " V" + (140 - d.proposal * 8)}`,
                      )
                      .join(" ")
              }
            />
          </svg>
          <div className="plot-times">
            <span>13:30</span>
            <span>14:00</span>
            <span>14:30</span>
            <span>15:00</span>
          </div>
        </div>
      </div>
      <div className="event-values">
        <div>
          <b>
            {mode === "baseline" ? "12" : "11"}
            <small> MW</small>
          </b>
          <span>Event window</span>
        </div>
        <ArrowRight size={21} />
        <div>
          <b>
            {mode === "baseline" ? "12" : "13"}
            <small> MW</small>
          </b>
          <span>Recovery window</span>
        </div>
        <div>
          <b>
            0.5<small> MWh</small>
          </b>
          <span>Proposed energy moved</span>
        </div>
      </div>
      <div className="graphic-insight">
        Protected load unchanged. UPS reserve still fails.
      </div>
    </Figure>
  );
}

export function WorkloadMatrix() {
  return (
    <Figure number="03" title="Eligibility has boundaries">
      <div className="matrix-title">
        <strong>
          Classify.
          <br />
          <em>Then consider.</em>
        </strong>
        <LockKey size={32} weight="light" />
      </div>
      <div
        className="workload-matrix"
        role="table"
        aria-label="Synthetic workload classification"
      >
        <div role="row" className="matrix-head">
          <span role="columnheader">LOAD CLASS</span>
          <span role="columnheader">MW</span>
          <span role="columnheader">SHIFT SCOPE</span>
        </div>
        {[
          ["Protected compute", "7", "Excluded", "locked"],
          ["Noncritical compute", "3", "1 MW proposed", "candidate"],
          ["Facility systems", "2", "Excluded", "locked"],
        ].map(([l, v, s, c]) => (
          <div role="row" className={`matrix-row ${c}`} key={l}>
            <span role="cell">{l}</span>
            <b role="cell">{v}</b>
            <span role="cell">
              <i />
              {s}
            </span>
          </div>
        ))}
      </div>
      <div className="eligibility-cells" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i
            className={i < 7 ? "protected" : i < 10 ? "flexible" : "facility"}
            key={i}
          >
            <span>{i === 7 ? "↗" : "—"}</span>
          </i>
        ))}
      </div>
      <div className="graphic-insight">
        SLO exclusions stay fixed. Deadline: 15:30 UTC.
      </div>
    </Figure>
  );
}

export function ConstraintGauges() {
  return (
    <Figure number="04" title="The constraint envelope">
      <div className="constraint-head">
        <span className="veto-tag">VETO</span>
        <p>
          One breached limit
          <br />
          <strong>stops the proposal.</strong>
        </p>
      </div>
      <div className="constraint-gauges">
        {[
          ["UPS reserve", 9, 10, 15, "min", "Below minimum", "fail"],
          [
            "Cooling headroom",
            12,
            10,
            20,
            "%",
            "Above assumed minimum",
            "within",
          ],
          ["Recovery load", 13, 15, 18, "MW", "Below assumed cap", "within"],
        ].map(([label, value, limit, max, unit, state, c]) => (
          <div className={`constraint-row ${c}`} key={label}>
            <div>
              <span>{label}</span>
              <strong>
                {value}
                <small> {unit}</small>
              </strong>
            </div>
            <div className="gauge-track">
              <i
                className="grow-x"
                style={{ width: `${(value / max) * 100}%` }}
              />
              <b style={{ left: `${(limit / max) * 100}%` }} />
            </div>
            <small>
              {state}
              <span>
                {limit} {unit} {c === "fail" || unit === "%" ? "min" : "cap"}
              </span>
            </small>
          </div>
        ))}
      </div>
      <div className="graphic-insight">
        Authored inputs. Assumed limits. No safety certification.
      </div>
    </Figure>
  );
}

export function EvidenceNetwork({ protocol = false }) {
  const nodes = protocol
    ? ["Facility sponsor", "Compute sponsor", "Utility counterpart"]
    : ["Facility trace", "Workload classes", "Simulated signal"];
  return (
    <Figure
      number={protocol ? "06" : "05"}
      title={
        protocol ? "Separate owners. Shared review." : "From source to decision"
      }
      note={
        protocol ? "PROPOSED EVALUATION PROTOCOL · CONCEPT PREVIEW" : undefined
      }
    >
      <div className="evidence-network">
        <div className="network-inputs">
          {nodes.map((n, i) => (
            <div className="network-node" key={n}>
              <span>0{i + 1}</span>
              <strong>{n}</strong>
              <small>
                {protocol ? "Named owner required" : "DEMO · linked source"}
              </small>
            </div>
          ))}
        </div>
        <svg
          className="network-lines"
          viewBox="0 0 300 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            pathLength="1"
            className="draw-path"
            d="M50 0 V25 H150 V60 M150 0 V60 M250 0 V25 H150"
          />
        </svg>
        <div className="network-core">
          <div className="window-icon" aria-hidden="true" />
          <span>
            {protocol ? "Permissioned tabletop" : "LW-DEMO-004"}
            <strong>
              {protocol ? "Agree the test first." : "A reviewable case."}
            </strong>
          </span>
          <span className="network-count">
            {protocol ? "NDA" : "7"}
            <small>{protocol ? "SOW" : "SOURCES"}</small>
          </span>
        </div>
        <div className="network-branches">
          <div>
            <ShieldCheck size={18} />
            <strong>Facility veto</strong>
          </div>
          <div>
            <LockKey size={18} />
            <strong>Compute veto</strong>
          </div>
        </div>
        <div className="network-output">
          <Files size={20} />
          <span>
            {protocol
              ? "Pre-register comparator, evaluator and failure threshold."
              : "Timestamped evidence → human review → reversible export."}
          </span>
        </div>
      </div>
      <div className="graphic-insight">
        {protocol
          ? "No real records before permission and cyber/resilience review."
          : "Source gap retained: ancillary rack-label photograph absent."}
      </div>
    </Figure>
  );
}

export const moduleGraphics = {
  "compute-desk": LoadComposition,
  "compute-review": WorkloadMatrix,
  "compute-proof": EventWindow,
  "compute-signal": ConstraintGauges,
  "compute-report": EvidenceNetwork,
};
export function ModuleGraphic({ id, ...props }) {
  const G = moduleGraphics[id] || EvidenceNetwork;
  return <G {...props} />;
}
export function PageGraphic() {
  const { pathname } = useLocation();
  const slug = pathname.split("/").pop();
  if (moduleGraphics[slug]) return <ModuleGraphic id={slug} />;
  if (/trust/.test(pathname)) return <ConstraintGauges />;
  if (/pricing|products$/.test(pathname)) return <LoadComposition />;
  if (/evaluation|pilot|contact|request-demo|checklist|company/.test(pathname))
    return <EvidenceNetwork protocol />;
  if (/compute|data-readiness|dictionary/.test(pathname))
    return <WorkloadMatrix />;
  if (/utility|solutions/.test(pathname)) return <EventWindow />;
  return <EvidenceNetwork />;
}

export function MiniGraphic({ index }) {
  const names = ["Inventory", "Classify", "Simulate", "Review", "Evidence"];
  return (
    <div className={`mini-graphic mini-${index}`} aria-hidden="true">
      <span>{names[index]}</span>
      <svg viewBox="0 0 180 80">
        {index === 0 &&
          [7, 3, 2].map((v, i) => (
            <g key={i}>
              <rect
                className="mini-mark"
                x={12 + i * 57}
                y={72 - v * 8}
                width="37"
                height={v * 8}
              />
              <text x={30 + i * 57} y={67 - v * 8}>
                {v}
              </text>
            </g>
          ))}
        {index === 1 &&
          Array.from({ length: 12 }, (_, i) => (
            <rect
              className={i < 7 ? "mini-protected" : i < 10 ? "mini-flexible" : "mini-facility"}
              key={i}
              x={14 + (i % 6) * 27}
              y={20 + Math.floor(i / 6) * 28}
              width="19"
              height="15"
              rx="2"
            />
          ))}
        {index === 2 && (
          <>
            <path className="mini-rule" d="M5 40 H175" />
            <path
              className="mini-stroke"
              d="M5 40 H55 V60 H110 V20 H150 V40 H175"
            />
          </>
        )}
        {index === 3 && (
          <>
            {[[9,10,15], [12,10,20], [13,15,18]].map(([value, limit, max], i) => (
              <g key={i}>
                <rect
                  className="mini-muted"
                  x="8"
                  y={10 + i * 25}
                  width="164"
                  height="8"
                />
                <rect
                  className="mini-mark"
                  x="8"
                  y={10 + i * 25}
                  width={value / max * 164}
                  height="8"
                />
                <path className="mini-stroke" d={`M${8 + limit / max * 164} ${5 + i * 25}v18`} />
              </g>
            ))}
          </>
        )}
        {index === 4 && (
          <>
            <path
              className="mini-rule"
              d="M25 10 V40 H90 V65 M90 10V65 M155 10V40H90"
            />
            {[25, 90, 155].map((x) => (
              <rect
                className="mini-mark"
                x={x - 10}
                y="5"
                width="20"
                height="16"
                key={x}
              />
            ))}
            <rect className="mini-mark" x="60" y="55" width="60" height="20" />
          </>
        )}
      </svg>
    </div>
  );
}

export function DecisionStory() {
  return (
    <section className="section decision-story" id="decision-window">
      <div className="decision-story-heading">
        <span className="eyebrow">
          THE DECISION WINDOW / AN AUTHORED SCENARIO
        </span>
        <h2>
          Make the possibility visible.
          <br />
          <em>Keep the limits in view.</em>
        </h2>
        <p>
          Follow one proposal from the load inventory to the point where a human
          says no.
        </p>
      </div>
      <div className="decision-story-grid">
        <div className="story-aside">
          <span className="big-figure-number">01—04</span>
          <h3>
            The numbers
            <br />
            tell one story.
          </h3>
          <p>
            12 MW at the site. A 1 MW proposal. A reserve limit that cannot be
            ignored.
          </p>
          <Link className="text-link" to="/demo/cases/LW-DEMO-004">
            Inspect the whole case <ArrowUpRight size={18} />
          </Link>
          <div className="story-key">
            <i /> SYNTHETIC SCENARIO
            <br />
            12 OCT 2026 · UTC
          </div>
        </div>
        <div className="story-figures">
          <div className="graphic-reveal">
            <LoadComposition />
          </div>
          <div className="graphic-reveal">
            <EventWindow interactive />
          </div>
          <div className="graphic-reveal">
            <WorkloadMatrix />
          </div>
          <div className="graphic-reveal">
            <ConstraintGauges />
          </div>
        </div>
      </div>
    </section>
  );
}
