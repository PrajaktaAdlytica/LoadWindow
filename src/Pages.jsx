import {
  ModuleGraphic,
  EvidenceNetwork,
  ConstraintGauges,
  MiniGraphic,
} from "./components/Graphics";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
  Files,
  Database,
  ShieldCheck,
  LockKey,
  GitBranch,
  Buildings,
  Stack,
  Plugs,
  DownloadSimple,
} from "@phosphor-icons/react";
import { offers, people, researchLinks, packetFor, downloadJson } from "./data";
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
  PageHero,
  Icon,
} from "./components/UI";
export function Products() {
  return (
    <>
      <PageHero
        eyebrow="Five proposed offers"
        title={
          <>
            One question
            <br />
            at a time.
          </>
        }
        body="A focused entry point, a separate deliverable and an explicit review boundary for every engagement."
      />
      <section className="section">
        <OfferCards />
      </section>
      <PricingTable />
      <FinalCTA />
    </>
  );
}
export function Product() {
  const { slug } = useParams();
  const o = offers.find((x) => x.id === slug);
  if (!o) return <NotFound />;
  return (
    <>
      <PageHero
        eyebrow={"PROPOSED OFFER " + o.number + " / " + o.name}
        title={o.short}
        body={o.description}
        asset={o.asset}
      >
        <Button to={"/pilot?offer=" + o.id + "#request"}>
          Discuss {o.name}
        </Button>
      </PageHero>
      <BoundaryStrip />
      <section className="section product-intro">
        <div>
          <Eyebrow>The job this offer owns</Eyebrow>
          <h2>{o.scope}.</h2>
        </div>
        <div>
          <p className="lead">{o.owner}</p>
          <p>{o.boundary}</p>
          <Badge>PROPOSED MODULE · NO ACTIVE CHECKOUT</Badge>
        </div>
      </section>
      <section className="section product-detail">
        <div>
          <Eyebrow>Permissioned inputs</Eyebrow>
          <h3>Begin with the source.</h3>
          <ul className="check-list">
            {o.inputs.map((s) => (
              <li key={s}>
                <Database weight="light" size={20} />
                {s}
              </li>
            ))}
          </ul>
          <p className="muted">
            Production connectors are future work, subject to permission. No
            operational data upload is available here.
          </p>
        </div>
        <div>
          <Eyebrow>Reviewable outputs</Eyebrow>
          <h3>Leave with the evidence.</h3>
          <ul className="check-list">
            {o.outputs.map((s) => (
              <li key={s}>
                <Files weight="light" size={20} />
                {s}
              </li>
            ))}
          </ul>
          <p className="muted">
            Every conclusion carries its source, uncertainty, reviewer and dated
            next action.
          </p>
        </div>
      </section>
      <section className="section process-section">
        <SectionHead
          kicker="The proposed workflow"
          title="Three deliberate steps."
        />
        <div className="process-grid three">
          {o.steps.map((s, i) => (
            <article key={s}>
              <span>
                0{i + 1}
                <ArrowRight />
              </span>
              <h3>{s}</h3>
              <p>
                Reviewed with the named owner, with exceptions retained in the
                evidence packet.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section product-example">
        <div>
          <Eyebrow>An inspectable example</Eyebrow>
          <h2>
            One proposal.
            <br />A visible boundary.
          </h2>
          <p>
            Explore the synthetic case where a proposed 1 MW deferral fails the
            assumed UPS reserve requirement. No control action occurs.
          </p>
          <Button to="/demo/cases/LW-DEMO-004" secondary>
            Open the synthetic case
          </Button>
        </div>
        <ModuleGraphic id={o.id} interactive />
      </section>
      <section className="section offer-quote">
        <div>
          <Eyebrow>Interview prompt / test hypothesis</Eyebrow>
          <h2>
            {o.price}
            <small> {o.unit}</small>
          </h2>
          <p>
            High-uncertainty proposed pilot pricing. Not a market benchmark,
            vendor quote or accepted offer. Scope and procurement appetite need
            validation.
          </p>
        </div>
        <Button to={"/pilot?offer=" + o.id + "#request"}>
          Scope this evaluation
        </Button>
      </section>
      <FAQ />
      <FinalCTA />
    </>
  );
}
export function Platform() {
  return (
    <>
      <PageHero
        eyebrow="The LoadWindow approach"
        title={
          <>
            A shared case.
            <br />A clear boundary.
          </>
        }
        body="From fragmented records to a defensible human-reviewed decision, with provenance and uncertainty kept in view."
      />
      <BoundaryStrip />
      <section className="section">
        <SectionHead
          kicker="The evidence architecture"
          title={
            <>
              Connect the context.
              <br />
              Preserve the authority.
            </>
          }
          body="A proposal moves through a reviewable chain. Nothing in this flow connects to a control endpoint."
        />
        <div className="flow-diagram">
          {[
            ["Sources", Database, "Timestamps & missingness"],
            ["Classify", Stack, "Workloads & SLOs"],
            ["Simulate", GitBranch, "Declared constraints"],
            ["Review", ShieldCheck, "Independent vetoes"],
            ["Export", Files, "Evidence packet"],
          ].map(([t, I, b], i) => (
            <article key={t}>
              <I size={32} weight="light" />
              <span>0{i + 1}</span>
              <h3>{t}</h3>
              <p>{b}</p>
              {i < 4 && <ArrowRight className="flow-arrow" />}
            </article>
          ))}
        </div>
        <div className="authority-rail">
          <LockKey size={22} />
          <strong>NO ACTUATION</strong>
          <span>
            Facility veto · Compute veto · Human consequential decisions
          </span>
        </div>
      </section>
      <section className="section artifact-section">
        <div>
          <Eyebrow>The workbench</Eyebrow>
          <h2>
            Intake. Exceptions.
            <br />
            Decision. Next action.
          </h2>
          <p>
            One concrete case holds source evidence, alternative explanations
            and reviewer state. The demo uses authored, deterministic inputs and
            local-only review actions.
          </p>
          <Button to="/demo">Explore the workbench</Button>
        </div>
        <EvidenceCard />
      </section>
      <section className="section">
        <SectionHead
          kicker="Five distinct scopes"
          title="A focused way to begin."
        />
        <OfferCards />
      </section>
      <section className="section split-links">
        <Link to="/data-readiness">
          <Database size={35} weight="light" />
          <h3>Data readiness</h3>
          <p>
            Understand the records, permissions and ownership a real evaluation
            would need.
          </p>
          <ArrowUpRight />
        </Link>
        <Link to="/trust">
          <ShieldCheck size={35} weight="light" />
          <h3>Trust & boundaries</h3>
          <p>
            Separate data-access constraints from physical-control constraints.
          </p>
          <ArrowUpRight />
        </Link>
      </section>
      <FinalCTA />
    </>
  );
}
const solutionData = {
  "facility-power-teams": {
    title: "The facility owns the decision.",
    role: "Primary buyer / budget & accountability owner",
    asset: "campus",
    text: "For power-infrastructure leads at colo and hyperscale operators coordinating capacity, reserves and reliability.",
    jobs: [
      "Establish the declared facility envelope",
      "Name the day-to-day operator and data owner",
      "Evaluate proposals against reserve requirements",
      "Own the funded tabletop and go/no-go",
    ],
    offer: 0,
  },
  "compute-owners": {
    title: "Protected work stays protected.",
    role: "Compute owner / technical sponsor",
    asset: "rack-room",
    text: "Make protected service commitments explicit before a workload is considered for flexibility.",
    jobs: [
      "Classify workload groups and deadlines",
      "Define explicit SLO exclusions",
      "Maintain an independent compute veto",
      "Review scheduler evidence with permission",
    ],
    offer: 1,
  },
  "utility-counterparties": {
    title: "A protocol both sides can examine.",
    role: "Utility large-load team / separate counterparty",
    asset: "grid-landscape",
    text: "Bring event requirements into the tabletop with a funded facility sponsor and agreed review responsibilities.",
    jobs: [
      "Validate event protocol assumptions",
      "Separate utility requests from control authorization",
      "Review source-linked contract evidence",
      "Join three-party discovery with the facility buyer",
    ],
    offer: 4,
  },
};
export function Solutions() {
  const { slug } = useParams();
  if (slug) {
    const s = solutionData[slug];
    if (!s) return <NotFound />;
    return (
      <>
        <PageHero
          eyebrow={s.role}
          title={s.title}
          body={s.text}
          asset={s.asset}
        />
        <section className="section product-detail">
          <div>
            <Eyebrow>Responsibility in the evaluation</Eyebrow>
            <h2>
              Make ownership
              <br />
              explicit.
            </h2>
          </div>
          <ul className="check-list">
            {s.jobs.map((j) => (
              <li key={j}>
                <Check size={20} />
                {j}
              </li>
            ))}
          </ul>
        </section>
        <section className="section offer-quote">
          <div>
            <Eyebrow>A proposed starting point</Eyebrow>
            <h2>{offers[s.offer].name}</h2>
            <p>{offers[s.offer].scope}</p>
          </div>
          <Button to={"/products/" + offers[s.offer].id}>
            Explore the offer
          </Button>
        </section>
        <FinalCTA />
      </>
    );
  }
  return (
    <>
      <PageHero
        eyebrow="Built around responsibilities"
        title={
          <>
            One event.
            <br />
            Distinct owners.
          </>
        }
        body="Facility, compute and utility teams bring different evidence and authority. A shared review should make those differences visible."
        asset="campus"
      />
      <section className="section solution-cards">
        {Object.entries(solutionData).map(([id, s]) => (
          <Link className="solution-card" to={"/solutions/" + id} key={id}>
            <Photo name={s.asset} alt="Original illustrative infrastructure" />
            <div>
              <Eyebrow>{s.role}</Eyebrow>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <span className="text-link">
                Explore this role <ArrowUpRight />
              </span>
            </div>
          </Link>
        ))}
      </section>
      <section className="section note-section">
        <h3>Count the buyer, not every interested stakeholder.</h3>
        <p>
          Utility interest and compute interest do not become three separate
          demand signals. Track the distinct facility budget owner, named
          operator, authorized dataset and willingness to pay separately.
        </p>
      </section>
      <FinalCTA />
    </>
  );
}
export function PricingTable() {
  return (
    <section className="section pricing-section">
      <SectionHead
        kicker="Five separate test hypotheses"
        title="Scope before commitment."
        body="These prices are interview prompts for conditional paid SOWs. None is a current accepted offer or verified market rate."
      />
      <div className="pricing-card-grid">
        {offers.map((o,i)=><article className={`pricing-card ${i===2?"tabletop-card":""}`} key={o.id}>
          <div className="pricing-card-top"><span>{o.number} / PROPOSED OFFER</span><Icon name={o.icon} size={27}/></div>
          <h3>{o.name}</h3><p className="pricing-scope">{o.scope}.</p>
          <div className="pricing-amount"><strong>{o.price}</strong><span>{o.unit}</span></div>
          <div className="pricing-hypothesis">UNVALIDATED PRICE HYPOTHESIS</div>
          <Button to={"/pilot?offer="+o.id+"#request"}>Scope this evaluation</Button>
          <div className="pricing-deliverables"><span>PROPOSED DELIVERABLES</span><ul>{o.outputs.map(t=><li key={t}><Check size={16}/>{t}</li>)}</ul></div>
          <div className="pricing-boundary"><LockKey size={16}/><p>{o.boundary}</p></div>
          <Link className="text-link" to={"/products/"+o.id}>Read the full scope <ArrowUpRight size={16}/></Link>
        </article>)}
      </div>
      <div className="pricing-context"><span>ONE-OFF EVALUATIONS<br/><strong>Offers 01—03</strong></span><span>RECURRING EVIDENCE HYPOTHESES<br/><strong>Offers 04—05</strong></span><p>Choose one question for the first evaluation. Each scope is quoted separately.</p></div>
      <p className="fineprint">
        High uncertainty · No checkout · No savings guarantee · Scope subject to
        human review
      </p>
    </section>
  );
}
export function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Commercial exploration"
        title={
          <>
            Five offers.
            <br />
            Five distinct scopes.
          </>
        }
        body="Choose one question for the first evaluation. Test budget, procurement appetite and a conditional paid statement of work."
        asset="facility-drawing"
      />
      <PricingTable />
      <section className="section product-detail">
        <div>
          <Eyebrow>What the first commitment means</Eyebrow>
          <h2>
            A funded tabletop.
            <br />A bounded question.
          </h2>
        </div>
        <div>
          <p>
            A retrospective comparison uses approved traces, a pre-registered
            baseline and a named evaluator. A paid SOW defines scope,
            observation window and failure thresholds.
          </p>
          <p>
            Expansion across sites is a hypothesis. Power-demand projections do
            not establish addressable software revenue.
          </p>
          <Link className="text-link" to="/pilot">
            Read the pilot protocol <ArrowUpRight />
          </Link>
        </div>
      </section>
      <FAQ />
    </>
  );
}
export function Evaluation() {
  return (
    <>
      <PageHero
        eyebrow="Evaluation method"
        title={
          <>
            Define failure.
            <br />
            Before the test.
          </>
        }
        body="Pre-register the comparator, evaluator, observation window and failure threshold in the pilot SOW. An interesting chart is not validation."
        asset="facility-drawing"
      />
      <section className="section">
        <SectionHead
          kicker="Proposed pilot scorecard"
          title="What gets measured."
          body="The following are proposed criteria—not achieved results."
        />
        <div className="score-table">
          <div>
            <span>Measure</span>
            <span>Comparison / precommitment</span>
            <span>Decision rule</span>
          </div>
          {[
            [
              "Constraint violations",
              "UPS, cooling and protected SLO bounds against approved historical traces",
              "Fail on any violating proposal",
            ],
            [
              "Feasible flexibility estimate",
              "Operator-approved estimate versus the historical comparator",
              "Method and threshold agreed in SOW",
            ],
            [
              "Evidence completeness",
              "Approved dataset, source times, permissions and explicit missingness",
              "Pause without critical evidence",
            ],
            [
              "Review accountability",
              "Named facility and compute reviewers, utility protocol",
              "All required owners participate",
            ],
            [
              "Paid commitment",
              "Qualified facility buyer → conditional funded SOW",
              "Track separately from traffic or waitlist",
            ],
          ].map((row) => (
            <div key={row[0]}>
              {row.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className="section product-detail">
        <div>
          <Eyebrow>Illustrative comparison</Eyebrow>
          <h2>The default case fails.</h2>
          <p>
            The synthetic 9-minute UPS input is below the assumed 10-minute
            requirement. The proposed deferral is vetoed. No command is sent.
          </p>
          <Button to="/demo/cases/LW-DEMO-004" secondary>
            Inspect the case
          </Button>
        </div>
        <LoadChart />
      </section>
      <section className="section note-section">
        <h3>The go / no-go gate</h3>
        <p>
          Proceed beyond demo only after funded facility and compute
          sponsorship, utility protocol validation, approved traces and
          documented cybersecurity/resilience gates. Pause when permission,
          safety sign-off or a historical comparator is unavailable.
        </p>
      </section>
      <FinalCTA />
    </>
  );
}
export function Trust() {
  return (
    <>
      <PageHero
        eyebrow="Trust & boundaries"
        title={
          <>
            The boundary
            <br />
            is part of the design.
          </>
        }
        body="A proposal cannot be mistaken for safe dispatch. Human reviewers own consequential decisions."
        asset="rack-room"
      />
      <section className="section boundary-columns">
        <article>
          <Database size={35} weight="light" />
          <Eyebrow>Data access</Eyebrow>
          <h2>
            Permission
            <br />
            before records.
          </h2>
          <p>
            Proprietary GPU scheduler traces, topology, utility signals, SLOs
            and security classifications require appropriate access rights and
            named ownership.
          </p>
          <ul>
            <li>NDA and approved data scope</li>
            <li>Procurement and legal permission</li>
            <li>Data/integration owner and retention agreement</li>
            <li>Security review before any real records</li>
          </ul>
        </article>
        <article>
          <LockKey size={35} weight="light" />
          <Eyebrow>Physical / control</Eyebrow>
          <h2>
            Review
            <br />
            before authority.
          </h2>
          <p>
            Uptime, safety, UPS/cooling interlocks and utility dispatch
            protocols require engineering review and staged certification.
          </p>
          <ul>
            <li>No scheduler or dispatch connection</li>
            <li>No grid response or UPS/cooling adjustment</li>
            <li>Independent operator and compute veto</li>
            <li>No performance or safety guarantee</li>
          </ul>
        </article>
      </section>
      <section className="section note-section">
        <h3>What this site can truthfully demonstrate</h3>
        <p>
          An isolated synthetic case, a deterministic rule check, local reviewer
          actions and a labeled export. It does not demonstrate cybersecurity
          certification, production reliability, contractual acceptance or a
          functioning integration.
        </p>
        <Link className="text-link" to="/data-readiness">
          Review future data requirements <ArrowUpRight />
        </Link>
      </section>
      <FAQ />
    </>
  );
}
export function DataReadiness() {
  return (
    <>
      <PageHero
        eyebrow="Future data readiness"
        title={
          <>
            Know the source.
            <br />
            Know the permission.
          </>
        }
        body="Production connectors are future work. Begin by agreeing what may be examined, by whom and for which evaluation."
        asset="facility-drawing"
      />
      <section className="section">
        <SectionHead
          kicker="An input manifest"
          title="Seven sources. Explicit ownership."
        />
        <div className="score-table">
          <div>
            <span>Input</span>
            <span>Required context</span>
            <span>Accountable role</span>
          </div>
          {[
            [
              "Facility load",
              "Historical timestamps, units, coverage and missingness",
              "Facility operator",
            ],
            [
              "Scheduler traces",
              "Workload classes, timing, permission and security classification",
              "Compute / data owner",
            ],
            [
              "SLO exclusions",
              "Protected work and deadline commitments",
              "Compute owner",
            ],
            [
              "Utility signal",
              "Event window and validated protocol assumptions",
              "Utility counterparty",
            ],
            [
              "UPS reserve",
              "Engineering-reviewed assumptions and minimums",
              "Facility operator",
            ],
            [
              "Cooling reserve",
              "Capacity reference and thermal constraints",
              "Facility operator",
            ],
            [
              "Power topology",
              "Declared boundary, interlocks and cap assumptions",
              "Facility / integration owner",
            ],
          ].map((r) => (
            <div key={r[0]}>
              {r.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          ))}
        </div>
        <p className="fineprint">
          No upload or operational connection exists on this site. Real-data
          requests go through a human security/legal review.
        </p>
      </section>
      <FinalCTA />
    </>
  );
}
export function Company() {
  return (
    <>
      <PageHero
        eyebrow="About LoadWindow"
        title={
          <>
            Flexibility deserves
            <br />a clearer window.
          </>
        }
        body="LoadWindow explores a simple idea: facility, compute and utility owners should be able to examine flexibility while preserving service and safety authority."
        asset="campus"
      />
      <section className="section product-detail">
        <div>
          <Eyebrow>Our proposed mission</Eyebrow>
          <h2>
            From fragmented
            <br />
            evidence to an
            <br />
            accountable decision.
          </h2>
        </div>
        <div>
          <p className="lead">
            Give the people responsible a source-linked view of the proposal,
            its limits and its uncertainty.
          </p>
          <p>
            LoadWindow is a research-stage concept in energy, industry and
            resilience. The first wedge is read-only decision support and an
            independently reviewed paid evaluation.
          </p>
          <p>
            Adjacent solutions already exist. Product advantage, repeatable
            monetization and reliability under control remain unproven.
          </p>
        </div>
      </section>
      <section className="section process-section">
        <SectionHead
          kicker="What we believe"
          title="Authority is never a detail."
        />
        <div className="process-grid three">
          {[
            [
              "01",
              "Start with the constraint.",
              "Protect the SLO, reserve and permission boundary before exploring flexibility.",
            ],
            [
              "02",
              "Keep evidence inspectable.",
              "Sources, missingness and alternative explanations belong beside the conclusion.",
            ],
            [
              "03",
              "Earn the next step.",
              "Expand only after counterparties validate the scope, evidence and economics.",
            ],
          ].map(([n, t, p]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section note-section">
        <h3>Built as a concept, presented honestly.</h3>
        <p>
          No customers, live integrations, revenue, verified domain ownership or
          security certifications are claimed. The LoadWindow name and module
          names remain subject to legal review.
        </p>
      </section>
      <FinalCTA />
    </>
  );
}
export function Resources() {
  const { slug } = useParams();
  if (slug === "evidence-packet")
    return (
      <>
        <PageHero
          eyebrow="Example artifact"
          title={
            <>
              A decision
              <br />
              with its context.
            </>
          }
          body="Inspect a reversible evidence packet for LW-DEMO-004. The export retains its synthetic labels, assumptions and no-control boundary."
          asset="facility-drawing"
        >
          <Button
            onClick={() =>
              downloadJson(packetFor(), "LoadWindow-DEMO-evidence-packet.json")
            }
          >
            Download synthetic JSON
          </Button>
        </PageHero>
        <section className="section product-example">
          <EvidenceCard />
          <div>
            <Eyebrow>Included in the specimen</Eyebrow>
            <h2>Provenance, not a promise.</h2>
            <p>
              Source timestamps, missingness, declared constraints, analyst
              notes, alternative explanations, reviewer identity and a dated
              next action.
            </p>
            <p>
              The load shift is nominal energy bookkeeping, not an engineering
              prediction. The reserve is an authored scenario input. No external
              action or measured delivery is represented.
            </p>
            <Button to="/demo/packet/LW-DEMO-004" secondary>
              Open the report view
            </Button>
          </div>
        </section>
      </>
    );
  if (slug === "tabletop-checklist")
    return (
      <>
        <PageHero
          eyebrow="Planning guide"
          title={
            <>
              Before the
              <br />
              first tabletop.
            </>
          }
          body="Agree the evaluation before introducing records. This checklist supports discovery; it does not grant access or control authority."
        />
        <section className="section checklist-page">
          {[
            "Select one of the five offer scopes",
            "Name the facility budget owner, operator, compute sponsor, data owner and utility counterpart",
            "Obtain NDA, procurement/legal permission and approved trace scope",
            "Agree the historical comparator and engineering assumptions",
            "Document cybersecurity and resilience review",
            "Pre-register baseline, evaluator, observation window and failure threshold",
            "Sign the funded pilot design and conditional SOW",
            "Define export, retention, deletion and go/no-go process",
          ].map((t, i) => (
            <div key={t}>
              <span>0{i + 1}</span>
              <h3>{t}</h3>
            </div>
          ))}
        </section>
        <FinalCTA />
      </>
    );
  if (slug === "research-notes") return <Research />;
  if (slug === "data-dictionary") return <DataDictionary />;
  if (slug) return <NotFound />;
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Follow the source.
            <br />
            Examine the claim.
          </>
        }
        body="Explore the artifact, protocol and research behind the proposed evaluation."
        asset="facility-drawing"
      />
      <section className="section resource-grid">
        {[
          [
            "evidence-packet",
            "01 / EXAMPLE ARTIFACT",
            "The evidence packet",
            "A source-linked record of the synthetic veto.",
            "facility-drawing",
          ],
          [
            "tabletop-checklist",
            "02 / EVALUATION GUIDE",
            "Before the tabletop",
            "The people, permissions and criteria to agree first.",
            "power-stack",
          ],
          [
            "research-notes",
            "03 / RESEARCH",
            "An active category",
            "The context, alternatives and unanswered questions.",
            "grid-landscape",
          ],
          [
            "data-dictionary",
            "04 / SOURCE SCHEMA",
            "A shared vocabulary",
            "Fields, units, provenance and review boundaries.",
            "power-stack",
          ],
        ].map(([slug, n, t, p, a]) => (
          <Link to={"/resources/" + slug} key={slug}>
            <div className="resource-graphic"><Photo name={a} alt="Original illustrative infrastructure"/>
              <MiniGraphic
                index={
                  slug === "evidence-packet"
                    ? 4
                    : slug === "tabletop-checklist"
                      ? 3
                      : slug === "research-notes"
                        ? 2
                        : 1
                }
              />
            </div>
            <div>
              <Eyebrow>{n}</Eyebrow>
              <h3>{t}</h3>
              <p>{p}</p>
              <ArrowUpRight />
            </div>
          </Link>
        ))}
      </section>
      <FinalCTA />
    </>
  );
}
function Research() {
  return (
    <>
      <PageHero
        eyebrow="Research notes / category context"
        title={
          <>
            An active category.
            <br />
            Open questions.
          </>
        }
        body="EPRI DCFlex and Emerald AI demonstrate category activity. They do not establish LoadWindow safety, monetization or endorsement."
        asset="grid-landscape"
      />
      <section className="section research-body">
        <h2>The competitive context</h2>
        <p>
          Adjacent alternatives include Emerald AI, utility demand-response
          agreements, DCIM/BMS/EMS vendors, workload schedulers and
          Schneider-type electrical controls. The initial proposed wedge is
          decision support, not autonomous dispatch.
        </p>
        <div className="source-links">
          {researchLinks.map((l) => (
            <a href={l.url} key={l.url} target="_blank" rel="noreferrer">
              <h3>
                {l.title}
                <ArrowUpRight />
              </h3>
              <p>{l.description}</p>
            </a>
          ))}
        </div>
        <p>
          Emerald AI and Silicon Valley Power announced a pilot in April 2026.
          NVIDIA subsequently reported production use at its Eos AI factory in
          September 2026. Treat that as a participant account: this is an active
          category, while LoadWindow’s own product advantage remains unproven.
        </p>
        <h2>What remains unproven</h2>
        <div className="research-columns">
          <div>
            <h3>Data & engineering</h3>
            <p>
              Permissioned scheduler traces, utility signals, topology and SLO
              classification. Uptime, UPS/cooling interlocks and dispatch
              protocols need staged review and certification.
            </p>
          </div>
          <div>
            <h3>Commercial & evidence</h3>
            <p>
              High-consequence procurement and incumbent pilots create real
              competition. Program existence is evidence of category activity;
              repeatable monetization and reliability under control remain
              uncertain.
            </p>
          </div>
        </div>
        <h3>The unresolved gap</h3>
        <p>
          A permissioned multi-party sandbox and a contractual liability model.
          Start with planning and contract evidence at individual sites.
          Cross-site scheduling and utility flexibility programs are future
          hypotheses, dependent on safety and economic contracts.
        </p>
        <h3>Demand must be measured bottom-up</h3>
        <p>
          Verified buyer count × tested annual contract value × reachable share,
          less services and integration costs. Sector energy demand, equipment
          capex and projected data-center growth are not software revenue.
        </p>
        <details className="research-detail">
          <summary>Acquisition and validation plan</summary>
          <p>
            Reach utility large-load programs, colo power consultants, operators
            and compute-platform partners. Test a no-actuation tabletop offer
            with funded facility ownership and utility sponsorship.
          </p>
          <p>
            Proposed capped LinkedIn tests compare buyer-job language (“When
            grid opportunities meet protected SLOs”) against an evidence message
            (“One proposal. Its sources. A human decision”). No spend, CPC,
            meetings or campaign outcome has occurred here.
          </p>
          <p>
            Measure targeting, spend, clicks, qualified conversations and
            consented requests separately. A waitlist is a weak signal. Count
            distinct budget owners, named operators, authorized datasets and
            willingness to pay.
          </p>
        </details>
        <details className="research-detail">
          <summary>Evidence and analytics principles</summary>
          <p>
            Proposed events: page_view, offer_card_view, demo_open, pilot_cta,
            form_start, form_submit and meeting_booked. Attach consented
            source/campaign attribution; dedupe contacts; keep personal and
            operational records out of analytics; honor deletion requests.
          </p>
          <p>
            This local concept sends no analytics. “meeting_booked” must only
            fire after an actual booking, and a local draft is not a submitted
            lead. No success event is represented without the corresponding real
            action.
          </p>
        </details>
      </section>
      <FinalCTA />
    </>
  );
}
export function Legal({ type }) {
  const privacy = type === "privacy";
  return (
    <section className="section legal-page">
      <Eyebrow>Concept-site notice · 25 October 2026</Eyebrow>
      <h1>{privacy ? "Privacy" : "Terms of use"}</h1>
      <p className="lead">
        {privacy
          ? "A local preview with no operational connections."
          : "A research-stage concept and synthetic demonstration."}
      </p>
      {privacy ? (
        <>
          <h2>What happens to form entries</h2>
          <p>
            Forms prepare a draft in this browser session. They do not send a
            lead, book a meeting, subscribe you to marketing or create an
            account. You can explicitly download your draft; it is then a file
            on your device. Reloading clears the in-memory draft.
          </p>
          <h2>Records and analytics</h2>
          <p>
            No production files, personal records or operational data should be
            entered into the demo. Demo records are fictional. No tracking
            provider, advertising pixel or remote analytics endpoint is
            connected.
          </p>
          <h2>Before a real launch</h2>
          <p>
            A verified data controller, contact channel, jurisdiction,
            processing purposes, processors, retention and deletion process must
            be supplied and reviewed before live collection. This draft notice
            is not evidence that those arrangements exist.
          </p>
          <h2>Your control</h2>
          <p>
            Close or reload the preview to clear session inputs. Delete any
            files you explicitly downloaded using your device. Real-data and
            deletion requests need an established human contact channel before a
            live service begins.
          </p>
        </>
      ) : (
        <>
          <h2>Concept only</h2>
          <p>
            The site and demo illustrate a proposed workflow, not an operating
            power-control product. No external command, grid response,
            cooling/UPS adjustment, scheduler change or writeback occurs.
          </p>
          <h2>No operational reliance</h2>
          <p>
            All example values are authored and synthetic. They are not
            calibrated engineering predictions, certified safety judgments,
            legal advice, performance guarantees or evidence of delivered
            flexibility.
          </p>
          <h2>Pricing and availability</h2>
          <p>
            Proposed offer prices are test hypotheses for interviews and
            conditional SOWs, not accepted rates or active checkout offers.
            Names, domain rights, legal position and commercial terms remain
            subject to review.
          </p>
          <h2>Sources and imagery</h2>
          <p>
            Original concept imagery depicts generic fictional facilities.
            Source links provide research context and do not imply endorsement,
            affiliation or partnership.
          </p>
        </>
      )}
      <Button to="/contact" secondary>
        View contact options
      </Button>
    </section>
  );
}
export function NotFound() {
  return (
    <section className="section not-found">
      <Eyebrow>404 / OUTSIDE THIS WINDOW</Eyebrow>
      <h1>
        Let’s get back
        <br />
        to the story.
      </h1>
      <p>This page is not part of the concept.</p>
      <Button to="/">Return to LoadWindow</Button>
    </section>
  );
}

function DataDictionary() {
  return (
    <>
      <PageHero
        eyebrow="Specimen data dictionary"
        title={
          <>
            A common language.
            <br />
            An explicit source.
          </>
        }
        body="Field definitions for the isolated synthetic record and its reversible JSON export. These are proposed evaluation fields, not a production integration contract."
        asset="facility-drawing"
      />
      <section className="section">
        <SectionHead
          kicker="LW-SPECIMEN-1.0"
          title="Read the record, field by field."
        />
        <div className="table-scroll">
          <table className="dictionary-table">
            <thead>
              <tr>
                <th>Field / type</th>
                <th>Meaning & units</th>
                <th>Synthetic example / rule</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "case_id · string",
                  "Stable case identity",
                  "LW-DEMO-004; unique, fictional",
                ],
                [
                  "is_synthetic · boolean",
                  "Mandatory provenance flag",
                  "Always true; retained on export",
                ],
                [
                  "event.start / end · UTC timestamp",
                  "Requested event interval",
                  "2026-10-12 14:00–14:30 UTC",
                ],
                [
                  "sources[].observed_at · UTC timestamp",
                  "When the source value was authored",
                  "Must precede received_at; no live clock implied",
                ],
                [
                  "sources[].received_at · UTC timestamp",
                  "When the authored source enters the case",
                  "Retain separately from observation time",
                ],
                [
                  "baseline_mw · number",
                  "Total facility demand in megawatts",
                  "12 = 7 protected + 3 noncritical + 2 facility",
                ],
                [
                  "protected_mw · number",
                  "Workload demand excluded from shifting",
                  "7 MW; unchanged in every trace point",
                ],
                [
                  "proposal_mw · number",
                  "Proposed noncritical deferral",
                  "1 MW for 30 minutes; proposal only",
                ],
                [
                  "proposed_event_mw / recovery_mw · number",
                  "Event and rebound facility load",
                  "11 MW / 13 MW; assumed cap 15 MW",
                ],
                [
                  "energy_shifted_mwh · number",
                  "Deferred energy, not energy saved",
                  "0.5 MWh; recovered during 14:30–15:00",
                ],
                [
                  "ups_minutes / required_ups_minutes · number",
                  "Authored available reserve / assumed minimum",
                  "9 / 10 minutes; fail and veto",
                ],
                [
                  "cooling_percent / required_cooling_percent · number",
                  "Authored headroom / assumed minimum",
                  "12% / 10%; reference basis needs engineering review",
                ],
                [
                  "missingness · string[]",
                  "Absent evidence, never silently imputed",
                  "Ancillary rack-label photograph absent",
                ],
                [
                  "alternative_explanation · string",
                  "Reason the apparent result may differ",
                  "Reserve assumptions may be conservative or inconsistent",
                ],
                [
                  "reviewer / decision · string",
                  "Accountable reviewer and recorded result",
                  "DEMO / Ivo Chen; facility veto",
                ],
                [
                  "local_reviews · object[]",
                  "Local action, reason and interaction timestamp",
                  "Session notes do not erase the seed veto",
                ],
                [
                  "next_action · string",
                  "Assigned task and due time",
                  "DEMO / Ellis Noor; 13 Oct 2026 10:00 UTC",
                ],
                [
                  "actuation_enabled · boolean",
                  "Physical-control boundary",
                  "Always false; live authorization absent",
                ],
                [
                  "external_writeback · string",
                  "External command / synchronization state",
                  "Always none",
                ],
              ].map(([f, m, e]) => (
                <tr key={f}>
                  <td>
                    <code>{f}</code>
                  </td>
                  <td>{m}</td>
                  <td>{e}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fineprint">
          The other nine queue rows illustrate workflow states and carry limited
          manifests. Only LW-DEMO-004 has the complete source and constraint
          specimen. Units, security classification, retention and ownership must
          be agreed before permissioned real data is introduced.
        </p>
        <Button to="/demo/packet/LW-DEMO-004" secondary>
          Inspect the specimen report
        </Button>
      </section>
    </>
  );
}
