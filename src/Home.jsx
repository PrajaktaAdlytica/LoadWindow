import { Team } from "./Team";
import { Intro } from "./components/Intro";
import {
  DecisionStory,
  EventWindow,
  ConstraintGauges,
  WorkloadMatrix,
  EvidenceNetwork,
} from "./components/Graphics";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  LockKey,
  Timer,
  Files,
  WarningCircle,
  Check,
  Buildings,
  Stack,
  Plugs,
  GitBranch,
} from "@phosphor-icons/react";
import {
  Button,
  Eyebrow,
  Badge,
  SectionHead,
  Photo,
  LoadChart,
  OfferCards,
  EvidenceCard,
  FAQ,
  FinalCTA,
  BoundaryStrip,
  CinematicBand,
} from "./components/UI";
import { offers } from "./data";
export function Home({ paused = false }) {
  return (
    <>
      <Intro motionPaused={paused}/>
      <StoryRail />
      <section className="home-hero" id="question">
        <Photo
          name="campus"
          className="hero-photo"
          alt="Illustrative warm-stone data-center campus at dusk"
          eager
        />
        <div className="hero-content">
          <Eyebrow>POWER. COMPUTE. HUMAN AUTHORITY.</Eyebrow>
          <h1 tabIndex={-1}>
            Simulate flexible
            <br />
            compute.
          </h1>
          <div className="hero-thesis">
            Without putting uptime
            <br />
            in an agent’s hands.
          </div>
          <p>
            For data-center power-infrastructure leads.
            <br />A clearer view of flexibility. A firm hold on the limits.
          </p>
          <div className="hero-buttons">
            <Button to="/pilot#request">Request an evaluation</Button>
            <Link className="text-link" to="/demo">
              Explore the demo <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-decision-card">
          <EventWindow compact />
          <div className="hero-card-verdict">
            <span>FACILITY REVIEW</span>
            <strong>VETO / NO ACTUATION</strong>
          </div>
        </div>
        <div className="hero-concept-label">
          CONCEPT PREVIEW · SYNTHETIC DATA
          <br />
          <span>Illustrative facility. No production connections.</span>
        </div>
        <div className="hero-bottom">
          <a href="#inside">
            <ArrowDown size={27} weight="thin" />
            <span>
              SCROLL TO
              <br />
              EXPLORE
            </span>
          </a>
          <div className="hero-event">
            <span>
              12 OCT 2026
              <br />
              <strong>14:00 UTC</strong>
            </span>
            <span>Facility</span>
            <span>Compute</span>
            <span>Utility</span>
          </div>
          <span className="hero-boundary">NO ACTUATION</span>
        </div>
      </section>
      <BoundaryStrip />
      <section className="section problem-section">
        <div className="problem-number">01 / THE QUESTION</div>
        <div>
          <h2>
            A grid signal is only
            <br />
            the beginning.
          </h2>
          <p className="lead">
            The opportunity arrives in one system.
            <br />
            The constraints live in many.
          </p>
        </div>
        <div className="problem-copy">
          <p>
            Workload SLOs. UPS reserve. Cooling headroom. Different clocks,
            different owners—and one consequential decision.
          </p>
          <p>
            LoadWindow brings the proposal and its evidence into a shared
            review. The authority stays with the people accountable.
          </p>
          <Link className="text-link" to="/platform">
            Understand the approach <ArrowUpRight />
          </Link>
        </div>
      </section>
      <DecisionStory />
      <CinematicBand/>
      <section className="stack-scene section" id="inside">
        <div className="stack-copy">
          <Eyebrow>02 / INSIDE THE FACILITY</Eyebrow>
          <h2>
            Every layer
            <br />
            has a limit.
          </h2>
          <p>
            Compute flexibility depends on more than a workload’s schedule. Make
            each physical and service constraint visible.
          </p>
          <a className="text-link" href="#perspectives">
            Follow the event <ArrowDown size={17} />
          </a>
          <Badge>ILLUSTRATIVE ARCHITECTURE</Badge>
        </div>
        <div
          className="stack-visual"
          aria-label="Three separated architectural levels: protected workloads, cooling and UPS reserve"
        >
          <Photo
            name="stack-electrical"
            className="stack-base"
            alt="Original exploded data-center model with rack, cooling and electrical layers"
          />
          <Photo
            name="stack-cooling"
            className="stack-middle"
            aria-hidden="true"
          />
          <Photo
            name="stack-workload"
            className="stack-top"
            aria-hidden="true"
          />
        </div>
        <div className="stack-labels">
          <div className="layer-note">
            <span>01 — WORKLOAD</span>
            <h3>Protected work.</h3>
            <p>SLO exclusions are a boundary, not a suggestion.</p>
            <LockKey size={23} weight="light" />
          </div>
          <div className="layer-note">
            <span>02 — COOLING</span>
            <h3>Thermal headroom.</h3>
            <p>Declared reserve and missing assumptions stay visible.</p>
            <Plugs size={23} weight="light" />
          </div>
          <div className="layer-note">
            <span>03 — ELECTRICAL</span>
            <h3>UPS reserve.</h3>
            <p>A proposal stops when a required minimum is not met.</p>
            <ShieldCheck size={23} weight="light" />
          </div>
        </div>
      </section>
      <section className="perspective-section" id="perspectives">
        <div className="section journey-heading">
          <SectionHead
            number="03"
            kicker="Follow the event"
            title={
              <>
                One event.
                <br />
                Three perspectives.
              </>
            }
            body="A shared timeline. Separate responsibilities. The utility signal never overrides a facility or compute veto."
          />
          <div className="journey-guidance">
            <span>
              SCROLL TO FOLLOW THE EVENT <ArrowRight size={17} />
            </span>
            <a href="#offers">
              Skip to the five offers <ArrowDown size={15} />
            </a>
          </div>
        </div>
        <div className="journey-pin">
          <div className="journey-track">
            {[
              {
                n: "01",
                title: "Facility",
                desc: "What can the site support?",
                text: "Capacity, reserve and uptime constraints—reviewed by the facility operator.",
                img: "campus",
                role: "BUDGET & ACCOUNTABILITY OWNER",
                icon: Buildings,
              },
              {
                n: "02",
                title: "Compute",
                desc: "Which work must stay protected?",
                text: "Service commitments, workload classes and an independent compute veto.",
                img: "rack-room",
                role: "WORKLOAD & SLO OWNER",
                icon: Stack,
              },
              {
                n: "03",
                title: "Utility",
                desc: "What does the event require?",
                text: "An agreed event protocol and a separate counterparty. No dispatch authority is inferred.",
                img: "grid-landscape",
                role: "SEPARATE UTILITY COUNTERPARTY",
                icon: Plugs,
              },
            ].map((p) => (
              <article className="perspective-panel" key={p.n}>
                <Photo className="perspective-backdrop" name={p.img} alt="Original concept infrastructure illustration"/>
                <div className="perspective-graphic">
                  {p.n === "01" ? (
                    <ConstraintGauges />
                  ) : p.n === "02" ? (
                    <WorkloadMatrix />
                  ) : (
                    <EventWindow />
                  )}
                </div>
                <div className="perspective-top">
                  <span>{p.n}</span>
                  <p.icon weight="light" size={30} />
                </div>
                <div className="perspective-text">
                  <Eyebrow>{p.role}</Eyebrow>
                  <h3>{p.title}</h3>
                  <h4>{p.desc}</h4>
                  <p>{p.text}</p>
                </div>
                <div className="perspective-time">
                  <span>12 OCT 2026 / 14:00 UTC</span>
                  <span>PROPOSAL ONLY</span>
                </div>
              </article>
            ))}
          </div>
          <div className="journey-meter" aria-hidden="true">
            <span />
          </div>
        </div>
      </section>
      <section className="section offers-section" id="offers">
        <SectionHead
          number="04"
          kicker="Five proposed offers"
          title={
            <>
              Different questions.
              <br />
              One evidence trail.
            </>
          }
          body="Start with the question your team needs to answer. Each offer has a distinct scope, deliverable and quoting unit."
        />
        <OfferCards />
        <div className="offers-foot">
          <span>
            Proposed modules · Separately quotable · Pricing is a test
            hypothesis
          </span>
          <Link to="/pricing" className="text-link">
            Explore evaluation pricing <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section className="review-scene section" id="authority">
        <Photo
          name="rack-room"
          alt="Illustrative dark data-center rack room"
          className="review-background"
        />
        <div className="review-copy">
          <Eyebrow light>05 / HUMAN AUTHORITY</Eyebrow>
          <h2>
            The limit
            <br />
            holds.
          </h2>
          <p>
            A proposed shift encounters a reserve constraint. The facility
            operator records a veto.
          </p>
          <p>No command is sent.</p>
          <Link to="/demo/cases/LW-DEMO-004" className="text-link">
            Inspect this synthetic case <ArrowUpRight />
          </Link>
          <div className="review-badges">
            <Badge dark />
            <Badge dark>NO ACTUATION</Badge>
          </div>
        </div>
        <div className="review-timeline">
          <div className="review-event-line" />
          <div>
            <span>12 OCT 2026 · 14:00 UTC</span>
            <p>Simulated grid event</p>
          </div>
          <div>
            <span>UPS RESERVE · SCENARIO INPUT</span>
            <strong>
              9 <small>min</small>
            </strong>
          </div>
          <div>
            <span>ASSUMED REQUIRED MINIMUM</span>
            <strong>
              10 <small>min</small>
            </strong>
          </div>
          <div className="veto-event">
            <WarningCircle size={31} weight="light" />
            <span>VETO RECORDED</span>
            <p>
              Below the declared reserve limit.
              <br />
              No actuation.
            </p>
          </div>
        </div>
        <div className="review-owners">
          <article>
            <Buildings size={28} weight="light" />
            <h3>Facility review</h3>
            <p>Power constraints and reserve requirements.</p>
            <span>INDEPENDENT VETO PATH</span>
          </article>
          <article>
            <Stack size={28} weight="light" />
            <h3>Compute review</h3>
            <p>Protected workloads and service commitments.</p>
            <span>INDEPENDENT VETO PATH</span>
          </article>
          <small>Authored scenario. Not a calibrated facility model.</small>
        </div>
      </section>
      <section className="section artifact-section">
        <div>
          <Eyebrow>A closer look / LW-DEMO-004</Eyebrow>
          <h2>
            Put the evidence
            <br />
            beside the proposal.
          </h2>
          <p>
            The hypothetical 1 MW deferral keeps protected compute unchanged.
            But the authored UPS reserve falls below the assumed minimum. That
            is enough to stop the proposal.
          </p>
          <div className="specimen-stats">
            <div>
              <strong>
                12 <small>MW</small>
              </strong>
              <span>Baseline facility load</span>
            </div>
            <div>
              <strong>
                0.5 <small>MWh</small>
              </strong>
              <span>Proposed energy shifted—not saved</span>
            </div>
          </div>
          <Button to="/demo/cases/LW-DEMO-004" secondary>
            Open the case workbench
          </Button>
        </div>
        <div className="artifact-chart reveal">
          <LoadChart />
          <div className="constraint-table">
            <div>
              <span>Protected compute</span>
              <b>7 MW · unchanged</b>
            </div>
            <div>
              <span>Cooling headroom</span>
              <b>12% / 10% min</b>
            </div>
            <div className="fail">
              <span>UPS reserve</span>
              <b>9 min / 10 min min · FAIL</b>
            </div>
          </div>
        </div>
      </section>
      <section className="evidence-section section" id="evidence">
        <SectionHead
          number="06"
          kicker="The evidence"
          title={
            <>
              A decision you
              <br />
              can explain.
            </>
          }
          body="What was known. What was missing. Who reviewed it. What happens next. All in one source-linked record."
        />
        <div className="evidence-layout">
          <div className="drawing-wrap">
            <Photo
              name="facility-drawing"
              alt="Original architectural drafting illustration of the sample facility"
            />
            <div className="drawing-label">
              <span>FACILITY → WORKLOAD → CONSTRAINT → REVIEW</span>
              <p>Every conclusion retains its context.</p>
            </div>
          </div>
          <EvidenceCard />
        </div>
      </section>
      <section className="section process-section">
        <SectionHead
          number="07"
          kicker="A bounded evaluation"
          title={
            <>
              Define the test.
              <br />
              Before the opportunity.
            </>
          }
          body="The first commitment is a permissioned retrospective tabletop, with agreed evidence and failure criteria."
        />
        <div className="process-grid">
          {[
            [
              "01",
              "Scope the question",
              "Choose one offer and one site. Name the facility, compute and utility owners.",
            ],
            [
              "02",
              "Agree the evidence",
              "NDA, permissions, historical comparator and cyber/resilience review.",
            ],
            [
              "03",
              "Run the tabletop",
              "Compare the proposed shift with the pre-registered SLO, cooling and UPS limits.",
            ],
            [
              "04",
              "Make the decision",
              "Review the packet. Record a go/no-go against the agreed threshold.",
            ],
          ].map(([n, t, b]) => (
            <article key={n} className="reveal">
              <span>
                {n}
                <ArrowRight size={20} />
              </span>
              <h3>{t}</h3>
              <p>{b}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" to="/evaluation">
          Read the evaluation method <ArrowUpRight />
        </Link>
      </section>
      <section className="section boundary-section">
        <div>
          <Eyebrow>The boundary is part of the product</Eyebrow>
          <h2>
            People hold
            <br />
            the authority.
          </h2>
          <p>
            Read-only decision support. Explicit uncertainty. A reversible
            export. No shortcut from an interesting proposal to physical
            control.
          </p>
          <Button to="/trust" secondary>
            Explore the boundaries
          </Button>
        </div>
        <div className="boundary-list">
          <article>
            <Files size={30} weight="light" />
            <div>
              <h3>Permissioned data</h3>
              <p>
                Real records require procurement, legal and security review
                before access.
              </p>
            </div>
          </article>
          <article>
            <ShieldCheck size={30} weight="light" />
            <div>
              <h3>Independent review</h3>
              <p>Facility and compute owners retain separate veto paths.</p>
            </div>
          </article>
          <article>
            <LockKey size={30} weight="light" />
            <div>
              <h3>No physical control</h3>
              <p>
                No grid response, scheduler writeback or cooling/UPS adjustment.
              </p>
            </div>
          </article>
        </div>
      </section>
      <FAQ />
      <Team />
      <FinalCTA />
    </>
  );
}

function StoryRail() {
  const chapters = [
    ["question", "The question"],
    ["inside", "Inside the facility"],
    ["perspectives", "Follow the event"],
    ["authority", "Human authority"],
    ["evidence", "The evidence"],
  ];
  const [active, setActive] = useState("question");
  useEffect(() => {
    const update = () => {
      let current = "question";
      for (const [id] of chapters) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top < innerHeight * 0.45)
          current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav
      className={
        "story-rail " +
        (["authority", "perspectives"].includes(active) ? "on-dark" : "")
      }
      aria-label="Story chapters"
    >
      {chapters.map(([id, label], i) => (
        <a
          key={id}
          href={"#" + id}
          aria-label={"Chapter " + (i + 1) + ": " + label}
          aria-current={active === id ? "step" : undefined}
        >
          <i aria-hidden="true" />
          <b aria-hidden="true">0{i + 1}</b>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
