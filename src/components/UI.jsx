import { useState } from "react";
import { PageGraphic, MiniGraphic, EvidenceNetwork } from "./Graphics";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Plus,
  Minus,
  Buildings,
  Stack,
  Waveform,
  GitBranch,
  Files,
  ShieldCheck,
  DownloadSimple,
} from "@phosphor-icons/react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
} from "recharts";
import { offers, trace, faq, packetFor, downloadJson } from "../data";
export const icons = { Buildings, Stack, Waveform, GitBranch, Files };
export function Icon({ name, ...props }) {
  const I = icons[name] || Files;
  return <I weight="light" {...props} />;
}
export function Button({ to, children, secondary = false, ...props }) {
  const cl = "button " + (secondary ? "secondary" : "");
  return to ? (
    <Link className={cl} to={to} {...props}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  ) : (
    <button className={cl} {...props}>
      {children}
      <ArrowUpRight size={17} />
    </button>
  );
}
export function Eyebrow({ children, light = false }) {
  return <div className={"eyebrow " + (light ? "light" : "")}>{children}</div>;
}
export function Badge({ children = "DEMO · SYNTHETIC DATA", dark = false }) {
  return (
    <span className={"badge " + (dark ? "badge-dark" : "")}>{children}</span>
  );
}
export function SectionHead({ number, kicker, title, body, children }) {
  return (
    <div className="section-head reveal">
      <div>
        <Eyebrow>
          {number && <span className="section-number">{number}</span>}
          {kicker}
        </Eyebrow>
        <h2>{title}</h2>
      </div>
      {body && <p>{body}</p>}
      {children}
    </div>
  );
}
export function Photo({
  name,
  alt = "",
  className = "",
  eager = false,
  ...props
}) {
  return (
    <img
      className={className}
      src={"/assets/" + name + ".webp"}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...props}
    />
  );
}
export function LoadChart({ compact = false }) {
  return (
    <div className={"load-chart " + (compact ? "compact" : "")}>
      <div className="chart-heading">
        <span>
          Proposed load profile <small>MW</small>
        </span>
        <Badge />
      </div>
      <div
        className="chart-canvas"
        role="img"
        aria-label="Synthetic load: baseline 12 megawatts; proposal 11 during event and 13 during recovery; protected compute remains 7. No actuation."
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={trace}
            margin={{ top: 20, right: 18, left: -28, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#ddd6cc"
              vertical={false}
              strokeDasharray="3 5"
            />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#766a60" }}
            />
            <YAxis
              domain={[6, 15]}
              ticks={[7, 9, 12, 15]}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "#766a60" }}
            />
            <Tooltip
              contentStyle={{
                fontSize: 12,
                background: "#faf7f0",
                border: "1px solid #d6cbbd",
              }}
            />
            <ReferenceArea
              x1="14:00"
              x2="14:30"
              fill="#683e3c"
              fillOpacity={0.07}
            />
            <Line
              name="Baseline"
              type="stepAfter"
              dataKey="baseline"
              stroke="#a5a097"
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive={false}
            />
            <Line
              name="Proposal only"
              type="stepAfter"
              dataKey="proposal"
              stroke="#683e3c"
              strokeWidth={2}
              dot={{ r: 3 }}
              isAnimationActive={false}
            />
            <Line
              name="Protected compute"
              type="stepAfter"
              dataKey="protected"
              stroke="#69766c"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="chart-key">
        <span className="key-proposal">Proposal only</span>
        <span className="key-baseline">Baseline</span>
        <span className="key-protected">Protected compute</span>
      </div>
      <small className="chart-foot">
        12 OCT 2026 · UTC · Authored illustration, not measured telemetry
      </small>
    </div>
  );
}
export function OfferCards({ all = true }) {
  return (
    <div className="offer-grid">
      {offers.map((o, i) => (
        <Link className="offer-card reveal" to={"/products/" + o.id} key={o.id}>
          <div className="offer-top">
            <span>{o.number} / PROPOSED OFFER</span>
            <Icon name={o.icon} size={32} />
          </div>
          <div className="offer-image"><Photo name={o.asset} alt="Original illustrative infrastructure"/><MiniGraphic index={i} /></div>
          <h3>{o.name}</h3>
          <p>{o.scope}.</p>
          <div className="offer-bottom">
            <span>Explore the offer</span>
            <ArrowUpRight size={20} />
          </div>
        </Link>
      ))}
    </div>
  );
}
export function EvidenceCard() {
  return (
    <div className="evidence-card">
      <div className="evidence-top">
        <Files weight="light" size={28} />
        <span>
          EVENT RECORD
          <br />
          <small>LW-DEMO-004 · READ ONLY</small>
        </span>
        <Badge />
      </div>
      <h3>The decision, with its sources.</h3>
      <ol className="packet-list">
        <li>
          <span>01</span>
          <div>
            <strong>Event window</strong>
            <p>12 Oct 2026 · 14:00–14:30 UTC</p>
          </div>
        </li>
        <li>
          <span>02</span>
          <div>
            <strong>Source timestamps</strong>
            <p>7 synthetic inputs, independently dated</p>
          </div>
        </li>
        <li>
          <span>03</span>
          <div>
            <strong>Missing evidence</strong>
            <p>Ancillary rack-label photograph absent</p>
          </div>
        </li>
        <li>
          <span>04</span>
          <div>
            <strong>Reviewer decision</strong>
            <p>Facility veto · UPS reserve below minimum</p>
          </div>
        </li>
        <li>
          <span>05</span>
          <div>
            <strong>Next action</strong>
            <p>Review reserve assumptions · Ellis Noor</p>
          </div>
        </li>
      </ol>
      <button
        className="text-link"
        onClick={() =>
          downloadJson(packetFor(), "LoadWindow-DEMO-LW-DEMO-004.json")
        }
      >
        Export synthetic packet <DownloadSimple size={18} />
      </button>
    </div>
  );
}
export function FAQ() {
  return (
    <section className="section faq-section">
      <SectionHead
        kicker="Before we begin"
        title={
          <>
            Good questions.
            <br />
            Clear boundaries.
          </>
        }
        body="A useful evaluation starts with a shared understanding of what is—and isn’t—being tested."
      />
      <div className="faq-list">
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus className="plus" size={20} />
              <Minus className="minus" size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta decision-cta section" id="next-window">
      <Photo className="cta-background" name="rack-room" alt=""/>
      <div className="cta-copy reveal">
        <Eyebrow>The next window / your evaluation</Eyebrow>
        <h2>
          Put the assumptions
          <br />
          <em>on the table.</em>
        </h2>
        <p>
          One site. One question. The people accountable for the answer. Begin
          with a bounded, human-reviewed tabletop.
        </p>
        <div className="cta-actions">
          <Button to="/pilot#request">Request a paid evaluation</Button>
          <Link className="text-link" to="/demo">
            Explore the synthetic case <ArrowRight size={18} />
          </Link>
        </div>
        <div className="cta-boundary">
          RESEARCH-STAGE · READ-ONLY · HUMAN AUTHORITY
        </div>
      </div>
      <div className="cta-invitation graphic-reveal">
        <div className="invitation-heading">
          <span>EVALUATION BRIEF</span>
          <ArrowUpRight size={26} />
        </div>
        <div className="invitation-number">
          01
          <span>
            SITE.
            <br />A DEFINED QUESTION.
          </span>
        </div>
        <div className="invitation-row">
          <span>01</span>
          <strong>Name the owners</strong>
          <small>Facility · Compute · Utility</small>
        </div>
        <div className="invitation-row">
          <span>02</span>
          <strong>Agree the boundary</strong>
          <small>NDA · Approved traces · Review</small>
        </div>
        <div className="invitation-row">
          <span>03</span>
          <strong>Define the decision</strong>
          <small>Comparator · Threshold · Go/no-go</small>
        </div>
        <p>
          Proposed paid evaluation.
          <br />
          Scope and pricing require validation.
        </p>
      </div>
    </section>
  );
}
export function BoundaryStrip() {
  return (
    <div className="boundary-strip">
      <span>
        <ShieldCheck size={18} /> Human review required
      </span>
      <span>Read-only by design</span>
      <span>No production connections</span>
      <span>CONCEPT PREVIEW</span>
    </div>
  );
}
export function PageHero({
  eyebrow,
  title,
  body,
  asset = "power-stack",
  children,
}) {
  return (
    <>
    <section className={"page-hero section asset-" + asset}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{body}</p>
        {children || <Button to="/pilot#request">Discuss an evaluation</Button>}
        <div className="hero-status">
          <Badge>CONCEPT PREVIEW</Badge>
          <span>No actuation. Human review.</span>
        </div>
      </div>
      <div className="page-hero-graphic graphic-reveal">
        <PageGraphic />
        <div className="page-figure-caption">
          <span>THE LOADWINDOW DECISION SYSTEM</span>
          <span>CONCEPT / 38</span>
        </div>
      </div>
    </section>
    <CinematicBand asset={asset} compact/>
    </>
  );
}

export function CinematicBand({asset="grid-landscape",compact=false}) {
  const drawing=asset==="facility-drawing"||asset==="power-stack";
  return <section className={`cinematic-band ${compact?"compact-band":""} ${drawing?"drawing-band":""}`}>
    <Photo name={asset} alt={drawing?"Original architectural illustration of data-center infrastructure":"Original cinematic illustration of energy infrastructure"}/>
    <div className="scene-copy"><Eyebrow>{compact?"THE PHYSICAL CONTEXT":"THE GRID MEETS THE FACILITY"}</Eyebrow><h2>{drawing?<>Every layer.<br/><em>Part of the decision.</em></>:<>A window of possibility.<br/><em>A boundary that holds.</em></>}</h2><p>Power, workloads and reserve constraints belong in the same conversation.</p></div>
    <div className="scene-tags"><span>01 / POWER CAPACITY</span><span>02 / PROTECTED WORKLOADS</span><span>03 / HUMAN REVIEW</span></div>
    <small className="scene-provenance">ORIGINAL CONCEPT ILLUSTRATION · NOT A REAL FACILITY</small>
  </section>;
}
