import { EventWindow } from "./components/Graphics";
import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Files,
  WarningCircle,
  DownloadSimple,
  ArrowCounterClockwise,
  Check,
  ShieldCheck,
  Clock,
} from "@phosphor-icons/react";
import { cases, sources, people, packetFor, downloadJson } from "./data";
import { Button, Eyebrow, Badge, LoadChart, Photo } from "./components/UI";
export function Demo({ reviews, setReviews }) {
  const { caseId } = useParams();
  const location = useLocation();
  const [filter, setFilter] = useState("All");
  const [source, setSource] = useState("SRC-UPS-004");
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState("");
  const rec = cases.find((c) => c.id === caseId) || cases[3];
  const isDetail = location.pathname.includes("/cases/");
  const isPacket = location.pathname.includes("/packet/");
  const isPilot = location.pathname === "/demo/pilot-record";
  const shown = cases.filter((c) => filter === "All" || c.status === filter);
  const canonical = rec.num === "004";
  const selectedSource = sources.find((s) => s[0] === source) || sources[4];
  useEffect(() => {
    setReason("");
    setFeedback("");
  }, [caseId]);
  if (caseId && !cases.some((c) => c.id === caseId))
    return (
      <section className="section legal-page">
        <Badge>DEMO · SYNTHETIC DATA</Badge>
        <h1>Case not found.</h1>
        <p>This case is not in the fictional inventory.</p>
        <Button to="/demo/cases">Return to the queue</Button>
      </section>
    );
  function record(kind) {
    if (!reason.trim()) {
      setFeedback("Add a review reason before recording an action.");
      return;
    }
    setReviews((v) => [
      ...v,
      {
        sequence: v.length + 1,
        case_id: rec.id,
        action: kind,
        reason: reason.trim(),
        local_interaction_at: new Date().toISOString(),
        synthetic: true,
      },
    ]);
    setReason("");
    setFeedback("Saved in this demo session. No external action occurred.");
  }
  return (
    <div className="demo-app">
      <div className="demo-banner">
        <span>
          <ShieldCheck size={17} /> DEMO · SYNTHETIC DATA · CONCEPT PREVIEW
        </span>
        <strong>NO ACTUATION</strong>
      </div>
      <div className="demo-layout">
        <aside className="demo-sidebar">
          <div className="demo-workspace">
            <Eyebrow>FICTIONAL WORKSPACE</Eyebrow>
            <h3>
              Cedar Quay <br />
              Compute
            </h3>
            <small>DEMO / CQ-01</small>
          </div>
          <nav aria-label="Demo navigation">
            <Link
              className={!isDetail && !isPacket && !isPilot ? "active" : ""}
              to="/demo/cases"
            >
              <Files size={19} />
              Case queue <span>10</span>
            </Link>
            <Link
              className={isDetail ? "active" : ""}
              to="/demo/cases/LW-DEMO-004"
            >
              <WarningCircle size={19} />
              Example event
            </Link>
            <Link
              className={isPacket ? "active" : ""}
              to="/demo/packet/LW-DEMO-004"
            >
              <DownloadSimple size={19} />
              Evidence packet
            </Link>
            <Link className={isPilot ? "active" : ""} to="/demo/pilot-record">
              <ShieldCheck size={19} />
              Pilot context
            </Link>
          </nav>
          <div className="sidebar-boundary">
            <LockIcon />
            <p>
              Read only. No production connection, dispatch or external
              writeback.
            </p>
            <Link to="/trust">
              Review boundaries <ArrowUpRight size={13} />
            </Link>
          </div>
        </aside>
        <div className="demo-main">
          {!isDetail && !isPacket && !isPilot && (
            <>
              <div className="demo-title">
                <div>
                  <Eyebrow>DECISION SUPPORT / CASE QUEUE</Eyebrow>
                  <h1>Every event has a context.</h1>
                  <p>
                    Fictional scenarios. Separate review states. No executed
                    events.
                  </p>
                </div>
                <Badge>DEMO / SIMULATED</Badge>
              </div>
              <div className="demo-stats">
                {[
                  ["10", "Synthetic cases"],
                  ["3", "Pending review"],
                  ["2", "Blocked"],
                  ["2", "Rejected"],
                  ["3", "Packets prepared"],
                ].map(([n, t]) => (
                  <div key={t}>
                    <strong>{n}</strong>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
              <div
                className="queue-composition"
                role="img"
                aria-label="10 synthetic cases: 3 pending, 2 blocked, 2 rejected, 3 completed packets. No executed events."
              >
                {["Pending", "Blocked", "Rejected", "Completed"].map(
                  (state) => (
                    <div
                      key={state}
                      className={state.toLowerCase()}
                      style={{
                        flex: cases.filter((c) => c.status === state).length,
                      }}
                    >
                      <span>
                        {cases.filter((c) => c.status === state).length}
                      </span>
                      <small>
                        {state === "Completed" ? "Packets prepared" : state}
                      </small>
                    </div>
                  ),
                )}
              </div>
              <div className="queue-toolbar">
                <h3>Case inventory</h3>
                <div
                  className="filter-tabs"
                  role="group"
                  aria-label="Filter cases"
                >
                  {["All", "Pending", "Blocked", "Rejected", "Completed"].map(
                    (s) => (
                      <button
                        key={s}
                        className={filter === s ? "selected" : ""}
                        onClick={() => setFilter(s)}
                        aria-pressed={filter === s}
                      >
                        {s}
                      </button>
                    ),
                  )}
                </div>
              </div>
              <div className="table-scroll">
                <table className="case-table">
                  <thead>
                    <tr>
                      <th>Case / synthetic event</th>
                      <th>Proposed deferral</th>
                      <th>State</th>
                      <th>Reason</th>
                      <th>Owner</th>
                      <th>Open</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <Link to={"/demo/cases/" + c.id}>
                            <strong>{c.id}</strong>
                          </Link>
                          <small>{c.date} · 14:00 UTC</small>
                          <small>DEMO / SIMULATED</small>
                        </td>
                        <td>{c.mw.toFixed(1)} MW</td>
                        <td>
                          <span className={"state " + c.status.toLowerCase()}>
                            {c.status}
                          </span>
                        </td>
                        <td>{c.reason}</td>
                        <td>DEMO / {c.owner}</td>
                        <td>
                          <Link
                            aria-label={"Open " + c.id}
                            to={"/demo/cases/" + c.id}
                          >
                            <ArrowUpRight size={20} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="fineprint">
                Completed means a packet was prepared. No load was curtailed. Do
                not add proposals from separate events into delivered MW.
              </p>
            </>
          )}
          {isDetail && (
            <>
              <Link className="text-link" to="/demo/cases">
                <ArrowLeft size={16} /> Case queue
              </Link>
              <div className="demo-title">
                <div>
                  <Eyebrow>{rec.id} · DEMO / SIMULATED</Eyebrow>
                  <h1>
                    {canonical ? "The reserve limit holds." : rec.reason + "."}
                  </h1>
                  <p>{rec.date} · 14:00–14:30 UTC · Fictional site CQ-01</p>
                </div>
                <span className={"state " + rec.status.toLowerCase()}>
                  {rec.status}
                </span>
              </div>
              {canonical ? (
                <>
                  <div className="decision-banner">
                    <WarningCircle size={26} />
                    <div>
                      <strong>VETO RECORDED · NO ACTUATION</strong>
                      <p>
                        UPS reserve 9.0 min &lt; assumed minimum 10.0 min.
                        Rejected for tabletop consideration.
                      </p>
                    </div>
                  </div>
                  <div className="demo-chart-grid">
                    <EventWindow interactive />
                    <div className="case-summary">
                      <Eyebrow>The proposed shift</Eyebrow>
                      <dl>
                        <div>
                          <dt>Baseline</dt>
                          <dd>12.0 MW</dd>
                        </div>
                        <div>
                          <dt>Protected compute</dt>
                          <dd>7.0 MW · unchanged</dd>
                        </div>
                        <div>
                          <dt>Noncritical / facility</dt>
                          <dd>3.0 / 2.0 MW</dd>
                        </div>
                        <div>
                          <dt>Proposed deferral</dt>
                          <dd>1.0 MW for 30 min</dd>
                        </div>
                        <div>
                          <dt>Energy shifted</dt>
                          <dd>0.5 MWh · not saved</dd>
                        </div>
                        <div>
                          <dt>Recovery peak</dt>
                          <dd>13.0 MW / 15.0 cap</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="demo-evidence-grid">
                    <section className="source-pane">
                      <div className="panel-heading">
                        <h3>Evidence sources</h3>
                        <span>7 synthetic records</span>
                      </div>
                      <div className="source-buttons">
                        {sources.map((s) => (
                          <button
                            key={s[0]}
                            className={source === s[0] ? "selected" : ""}
                            onClick={() => setSource(s[0])}
                          >
                            <Files size={17} />
                            <span>
                              {s[1]}
                              <small>{s[0]}</small>
                            </span>
                            <ArrowUpRight size={14} />
                          </button>
                        ))}
                      </div>
                      <div className="source-detail" aria-live="polite">
                        <Badge>DEMO / SIMULATED</Badge>
                        <h4>{selectedSource[1]}</h4>
                        <p>{selectedSource[4]}</p>
                        <dl>
                          <div>
                            <dt>Observed / authored</dt>
                            <dd>12 Oct · {selectedSource[2]} UTC</dd>
                          </div>
                          <div>
                            <dt>Received</dt>
                            <dd>12 Oct · {selectedSource[3]} UTC</dd>
                          </div>
                        </dl>
                        <small>
                          Source reference describes authored scenario content,
                          not an imported operational file.
                        </small>
                      </div>
                    </section>
                    <section className="review-pane">
                      <div className="panel-heading">
                        <h3>Constraint review</h3>
                        <Badge>ILLUSTRATIVE</Badge>
                      </div>
                      {[
                        ["Protected SLO", "7 MW unchanged", "Pass"],
                        [
                          "Noncritical deadline",
                          "15:00 / 15:30 deadline",
                          "Pass",
                        ],
                        ["UPS reserve", "9 min / 10 min minimum", "Fail"],
                        ["Cooling reserve", "12% / 10% minimum", "Pass"],
                        ["Site cap", "13 MW / 15 MW", "Pass"],
                      ].map(([t, v, s]) => (
                        <div
                          className={
                            "rule-row " + (s === "Fail" ? "failed" : "")
                          }
                          key={t}
                        >
                          <div>
                            <strong>{t}</strong>
                            <small>{v}</small>
                          </div>
                          <span>
                            {s === "Fail" ? <XIcon /> : <Check size={17} />} {s}
                          </span>
                        </div>
                      ))}
                      <div className="missing-note">
                        <strong>Missingness & uncertainty</strong>
                        <p>
                          Ancillary rack-label photograph not supplied. Reserve
                          values are authored scenario inputs, not calibrated
                          outputs. Assumptions may be inconsistent or
                          conservative; no exception is inferred.
                        </p>
                      </div>
                    </section>
                  </div>
                  <section className="local-review">
                    <div>
                      <Eyebrow>Try a local review action</Eyebrow>
                      <h3>Independent veto paths.</h3>
                      <p>
                        Actions add a separate local review note. They never
                        erase the seed veto or authorize control.
                      </p>
                      <label>
                        Reason for this review
                        <textarea
                          rows={3}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="Add a synthetic review note…"
                        />
                      </label>
                      <div className="review-actions">
                        <button onClick={() => record("Facility veto")}>
                          Record facility veto
                        </button>
                        <button onClick={() => record("Compute veto")}>
                          Record compute veto
                        </button>
                        <button
                          onClick={() => record("Request revised evidence")}
                        >
                          Request revised evidence
                        </button>
                        <button
                          onClick={() =>
                            record("Acknowledged reading; veto remains")
                          }
                        >
                          Mark reviewed
                        </button>
                      </div>
                      <div role="status" className="local-feedback">
                        {feedback}
                      </div>
                    </div>
                    <div>
                      <Eyebrow>Authored scenario timeline</Eyebrow>
                      <ol className="activity-list">
                        {[
                          ["13:35:02", "Simulated utility event added"],
                          ["13:41:03", "Last required source received"],
                          ["13:42:01", "UPS rule failed: 9 < 10 min"],
                          [
                            "13:45:00",
                            "DEMO / Nia Rowe confirms SLO classification",
                          ],
                          ["13:46:00", "DEMO / Ivo Chen records facility veto"],
                          [
                            "13:47:00",
                            "DEMO / Ellis Noor assigned reserve review",
                          ],
                        ].map(([t, b]) => (
                          <li key={t}>
                            <time>{t} UTC</time>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ol>
                      {reviews
                        .filter((r) => r.case_id === rec.id)
                        .map((r) => (
                          <div className="local-log" key={r.sequence}>
                            <strong>
                              Local action #{r.sequence} · {r.action}
                            </strong>
                            <p>{r.reason}</p>
                            <small>
                              {r.local_interaction_at} · session interaction
                            </small>
                          </div>
                        ))}
                      <button
                        className="text-link"
                        onClick={() => {
                          setReviews((v) =>
                            v.filter((r) => r.case_id !== rec.id),
                          );
                          setReason("");
                          setFeedback(
                            "Local notes cleared. Canonical facility veto retained.",
                          );
                        }}
                      >
                        <ArrowCounterClockwise />
                        Reset local review
                      </button>
                    </div>
                  </section>
                </>
              ) : (
                <section className="case-summary extended">
                  <Badge>QUEUE SPECIMEN · DEMO / SIMULATED</Badge>
                  <h2>{rec.reason}</h2>
                  <dl>
                    <div>
                      <dt>Proposal</dt>
                      <dd>{rec.mw} MW over 30 minutes</dd>
                    </div>
                    <div>
                      <dt>Source reference</dt>
                      <dd>SRC-{rec.num}</dd>
                    </div>
                    <div>
                      <dt>Owner</dt>
                      <dd>DEMO / {rec.owner}</dd>
                    </div>
                    <div>
                      <dt>Next action</dt>
                      <dd>{rec.next}</dd>
                    </div>
                    <div>
                      <dt>Due</dt>
                      <dd>{rec.due}</dd>
                    </div>
                  </dl>
                  <p>
                    This row illustrates a distinct workflow state. A fully
                    populated operational manifest is not simulated for this
                    case. Open LW-DEMO-004 to inspect the complete
                    source-and-constraint example.
                  </p>
                  <Button to="/demo/cases/LW-DEMO-004" secondary>
                    Open the detailed specimen
                  </Button>
                </section>
              )}
              <div className="demo-bottom-actions">
                <Button to={"/demo/packet/" + rec.id}>
                  View evidence packet
                </Button>
                <button
                  className="text-link"
                  onClick={() =>
                    downloadJson(
                      packetFor(
                        rec,
                        reviews.filter((r) => r.case_id === rec.id),
                      ),
                      rec.id + "-SYNTHETIC.json",
                    )
                  }
                >
                  Export labeled JSON <DownloadSimple />
                </button>
              </div>
            </>
          )}
          {isPacket && (
            <>
              <Link className="text-link" to={"/demo/cases/" + rec.id}>
                <ArrowLeft />
                Back to case
              </Link>
              <div className="demo-title">
                <div>
                  <Eyebrow>REPORT VIEW / {rec.id}</Eyebrow>
                  <h1>A decision you can explain.</h1>
                  <p>
                    DEMO / SIMULATED · Authored specimen · No control authority
                  </p>
                </div>
                <button
                  className="button"
                  onClick={() =>
                    downloadJson(
                      packetFor(
                        rec,
                        reviews.filter((r) => r.case_id === rec.id),
                      ),
                      rec.id + "-SYNTHETIC-packet.json",
                    )
                  }
                >
                  Export packet <DownloadSimple />
                </button>
              </div>
              <article className="report-paper">
                <div className="report-title">
                  <span>LOADWINDOW / EVIDENCE RECORD</span>
                  <Badge>DEMO · SYNTHETIC DATA</Badge>
                </div>
                <h2>{rec.reason}</h2>
                <div className="report-meta">
                  <span>{rec.id}</span>
                  <span>{rec.date} · 14:00 UTC</span>
                  <span>DEMO / CQ-01</span>
                </div>
                <h3>Question & proposal</h3>
                <p>
                  Can a {rec.mw.toFixed(1)} MW noncritical deferral be
                  considered during this 30-minute simulated utility event?
                </p>
                <h3>Reviewer decision</h3>
                <p>
                  {rec.status}: {rec.reason}. No command sent. Live event
                  authorization is absent.
                </p>
                {canonical && (
                  <>
                    <LoadChart />
                    <h3>Evidence and uncertainty</h3>
                    <p>
                      Seven synthetic sources have distinct observed and
                      received timestamps. Ancillary rack-label evidence is
                      absent. The UPS value is an authored input, not an output
                      of a calibrated model.
                    </p>
                    <div className="table-scroll">
                      <table>
                        <thead>
                          <tr>
                            <th>Source</th>
                            <th>Authored UTC</th>
                            <th>Received UTC</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sources.map((s) => (
                            <tr key={s[0]}>
                              <td>{s[0]} · DEMO</td>
                              <td>{s[2]}</td>
                              <td>{s[3]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
                <h3>Local review notes</h3>
                {reviews.filter((r) => r.case_id === rec.id).length ? (
                  reviews
                    .filter((r) => r.case_id === rec.id)
                    .map((r) => (
                      <div className="local-log" key={r.sequence}>
                        <strong>{r.action}</strong>
                        <p>{r.reason}</p>
                        <small>
                          {r.local_interaction_at} · local session only
                        </small>
                      </div>
                    ))
                ) : (
                  <p>
                    No additional local notes. The authored reviewer decision
                    remains unchanged.
                  </p>
                )}
                <h3>Next action</h3>
                <p>
                  {canonical
                    ? "DEMO / Ellis Noor: review the reserve assumption."
                    : `DEMO / ${rec.owner}: ${rec.next}.`}{" "}
                  Due {rec.due}.
                </p>
                <div className="report-boundary">
                  SYNTHETIC RECORD · NO ACTUATION · NO EXTERNAL WRITEBACK
                </div>
              </article>
            </>
          )}
          {isPilot && (
            <>
              <div className="demo-title">
                <div>
                  <Eyebrow>SYNTHETIC ACCOUNT / PILOT CONTEXT</Eyebrow>
                  <h1>Ownership before action.</h1>
                  <p>
                    DEMO / Cedar Quay Compute · Illustrative discovery stage
                  </p>
                </div>
                <Badge>NOT A PIPELINE CLAIM</Badge>
              </div>
              <div className="stakeholder-grid">
                {people.map(([n, r]) => (
                  <article key={n}>
                    <Eyebrow>{r}</Eyebrow>
                    <h3>{n}</h3>
                    <Badge>DEMO / SYNTHETIC PERSON</Badge>
                  </article>
                ))}
              </div>
              <div className="case-summary extended">
                <h3>Pilot-stage record</h3>
                <dl>
                  {[
                    ["Budget owner", "DEMO / Mara Vale"],
                    ["Proposed module", "Compute Proof"],
                    ["NDA", "Required · not signed"],
                    ["Cybersecurity review", "Required · not completed"],
                    ["Bounded tabletop agreement", "Draft scope only"],
                    ["Funded SOW", "Not signed · no revenue"],
                    ["Live event authorization", "ABSENT"],
                    [
                      "Next action",
                      "Confirm owners and permissioned retrospective scope",
                    ],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  Fictional utility: DEMO / Harbor Municipal Energy. Utility,
                  compute and facility stakeholders remain separate; no actual
                  customer or agreement is represented.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
function LockIcon() {
  return <ShieldCheck size={24} weight="light" />;
}
function XIcon() {
  return <WarningCircle size={17} />;
}
