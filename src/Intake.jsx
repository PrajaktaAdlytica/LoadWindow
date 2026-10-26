import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Check,
  ArrowUpRight,
  LockKey,
  DownloadSimple,
  EnvelopeSimple,
} from "@phosphor-icons/react";
import { offers, downloadJson } from "./data";
import { Button, Eyebrow, Badge, Photo, PageHero } from "./components/UI";
export function Intake({ mode = "pilot" }) {
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState({});
  const confirmation = useRef(null);
  useEffect(() => {
    if (draft && confirmation.current) {
      confirmation.current.focus({ preventScroll: true });
      confirmation.current.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }, [draft]);
  const isPilot = mode === "pilot",
    isContact = mode === "contact";
  const title = isPilot ? (
    <>
      Start with
      <br />
      one question.
    </>
  ) : isContact ? (
    <>
      Open a<br />
      conversation.
    </>
  ) : (
    <>
      See the case.
      <br />
      Meet the boundary.
    </>
  );
  function submit(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    setSaved(form);
    setDraft({
      ...form,
      status: "LOCAL DRAFT — NOT SENT",
      marketing: form.marketing === "on",
      followup_consent: form.followup === "on",
    });
  }
  return (
    <>
      <PageHero
        eyebrow={
          isPilot
            ? "Proposed paid evaluation"
            : isContact
              ? "Contact LoadWindow"
              : "Guided walkthrough"
        }
        title={title}
        body={
          isPilot
            ? "Bring a facility sponsor, a named operator and a bounded question. Begin with a manually reviewed evaluation scope."
            : isContact
              ? "Share your role and the question you want to examine. This preview prepares a local inquiry draft."
              : "Explore the synthetic event, its sources and the independent review paths before discussing a real evaluation."
        }
        asset="campus"
      >
        <a className="button" href="#request">
          Prepare an inquiry <ArrowUpRight size={17} />
        </a>
      </PageHero>
      <section id="request" className="section intake-section">
        <div className="intake-context">
          <Eyebrow>
            {isPilot
              ? "A permissioned first step"
              : "A conversation with context"}
          </Eyebrow>
          <h2>{isPilot ? "Scope it together." : "Let’s start here."}</h2>
          <p>
            {isPilot
              ? "The first pilot is a retrospective tabletop. Choose one offer, agree the comparator, and define failure before the evaluation begins."
              : "No operational records are needed to discuss the concept. Choose the area you would like to explore."}
          </p>
          <ol className="intake-steps">
            <li>
              <span>01</span>Manually reviewed discovery
            </li>
            <li>
              <span>02</span>Named owners & permissioned scope
            </li>
            <li>
              <span>03</span>Conditional paid SOW & go/no-go
            </li>
          </ol>
          <div className="intake-notice">
            <LockKey size={23} />
            <p>
              <strong>Local preview.</strong> Your draft stays in this session.
              No request is sent or meeting booked. Please do not enter
              sensitive or operational records.
            </p>
          </div>
          <Link className="text-link" to="/resources/tabletop-checklist">
            Read the tabletop checklist <ArrowUpRight />
          </Link>
        </div>
        {draft ? (
          <div ref={confirmation} tabIndex={-1} className="form-success" role="status">
            <Check size={38} weight="light" />
            <Eyebrow>Prepared in this session</Eyebrow>
            <h2>
              Your inquiry
              <br />
              draft is ready.
            </h2>
            <p>
              Nothing has been sent. Download the draft for review; a verified
              contact channel must be configured before real submission.
            </p>
            <dl>
              <div>
                <dt>Interest</dt>
                <dd>
                  {offers.find((o) => o.id === draft.offer)?.name ||
                    draft.offer}
                </dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{draft.role}</dd>
              </div>
              <div>
                <dt>Timing</dt>
                <dd>{draft.timeframe}</dd>
              </div>
            </dl>
            <Button
              onClick={() =>
                downloadJson(draft, "LoadWindow-inquiry-draft.json")
              }
            >
              Download my draft
            </Button>
            <button className="text-link" onClick={() => setDraft(null)}>
              Edit inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="inquiry-form">
            <div className="form-heading">
              <h3>
                {isPilot
                  ? "Request a paid evaluation"
                  : isContact
                    ? "Prepare your inquiry"
                    : "Request a walkthrough"}
              </h3>
              <Badge>LOCAL DRAFT</Badge>
            </div>
            <div className="form-grid">
              <label>
                Your name
                <input
                  name="name"
                  defaultValue={saved.name || ""}
                  required
                  autoComplete="name"
                  placeholder="Full name"
                />
              </label>
              <label>
                Work email
                <input
                  name="email"
                  defaultValue={saved.email || ""}
                  required
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Organization
                <input
                  name="organization"
                  defaultValue={saved.organization || ""}
                  required
                  autoComplete="organization"
                  placeholder="Organization name"
                />
              </label>
              <label>
                Your role
                <select name="role" defaultValue={saved.role || ""} required>
                  <option value="" disabled>
                    Select your role
                  </option>
                  <option>Facility power-infrastructure lead</option>
                  <option>Day-to-day facility operator</option>
                  <option>Compute owner</option>
                  <option>Data / integration owner</option>
                  <option>Utility large-load team</option>
                  <option>Consultant / partner</option>
                </select>
              </label>
              <label>
                Organization type
                <select
                  name="sector"
                  required
                  defaultValue={saved.sector || ""}
                >
                  <option value="" disabled>
                    Select organization type
                  </option>
                  <option>Colo operator</option>
                  <option>Hyperscale operator</option>
                  <option>Utility</option>
                  <option>Compute platform</option>
                  <option>Consultancy</option>
                </select>
              </label>
              <label>
                Site count
                <select name="sites" defaultValue={saved.sites || "1 site"}>
                  <option>1 site</option>
                  <option>2–5 sites</option>
                  <option>6–20 sites</option>
                  <option>21+ sites</option>
                  <option>Not yet defined</option>
                </select>
              </label>
              <label>
                Offer of interest
                <select
                  name="offer"
                  defaultValue={
                    saved.offer || params.get("offer") || "Not sure yet"
                  }
                >
                  {offers.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>
                Evaluation timeframe
                <select
                  name="timeframe"
                  defaultValue={saved.timeframe || "Exploring the concept"}
                >
                  <option>Exploring the concept</option>
                  <option>Within 3 months</option>
                  <option>3–6 months</option>
                  <option>6+ months</option>
                </select>
              </label>
              <label className="full">
                Current workflow & question
                <textarea
                  name="question"
                  defaultValue={saved.question || ""}
                  required
                  maxLength={1200}
                  placeholder="Describe the decision you want to evaluate. Please do not include sensitive records."
                  rows={4}
                />
              </label>
            </div>
            <label className="checkbox">
              <input
                type="checkbox"
                name="followup"
                defaultChecked={saved.followup === "on"}
                required
              />
              <span>
                I permit follow-up about this inquiry if it is later submitted
                through a verified channel.
              </span>
            </label>
            <label className="checkbox">
              <input
                type="checkbox"
                name="marketing"
                defaultChecked={saved.marketing === "on"}
              />
              <span>
                Optional: I would like future LoadWindow updates. This does not
                subscribe me in this preview.
              </span>
            </label>
            <p className="fineprint">
              Your information is not transmitted. Read the{" "}
              <Link to="/legal/privacy">privacy notice</Link>. No payment or
              operational upload is requested.
            </p>
            <button className="button" type="submit">
              Prepare inquiry draft <ArrowUpRight size={17} />
            </button>
          </form>
        )}
      </section>
      {isPilot && (
        <section className="section pilot-gates">
          <Eyebrow>Before a real pilot</Eyebrow>
          <h2>Permission is a prerequisite.</h2>
          <div className="gate-grid">
            {[
              "NDA & legal/procurement approval",
              "Named facility, compute & utility owners",
              "Approved historical traces",
              "Cybersecurity & resilience review",
              "Signed funded pilot design & SOW",
              "Pre-registered comparator & failure threshold",
            ].map((t) => (
              <div key={t}>
                <Check size={20} />
                {t}
              </div>
            ))}
          </div>
          <p>
            A bounded live test would require separate authorization after these
            reviews. No live authorization is present in this concept.
          </p>
        </section>
      )}
    </>
  );
}
export function SignIn() {
  const [notice, setNotice] = useState(false);
  return (
    <section className="signin-page">
      <div className="signin-image">
        <Photo
          name="rack-room"
          alt="Original data-center rack room illustration"
          eager
        />
        <div>
          <Eyebrow light>THE LOADWINDOW WORKBENCH</Eyebrow>
          <h2>
            A clearer view.
            <br />A human decision.
          </h2>
          <Badge dark>CONCEPT PREVIEW</Badge>
        </div>
      </div>
      <div className="signin-form">
        <Eyebrow>Workspace access</Eyebrow>
        <h1>
          Welcome
          <br />
          to the window.
        </h1>
        <p>
          Workspace authentication is not connected. Explore the synthetic demo
          without an account.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setNotice(true);
          }}
        >
          <label>
            Work email
            <input
              type="email"
              required
              placeholder="you@company.com"
              autoComplete="email"
            />
          </label>
          <button className="button" type="submit">
            Check preview access <ArrowUpRight size={17} />
          </button>
        </form>
        {notice && (
          <div role="status" className="notice">
            No identity service is connected and no email was sent. You can open
            the synthetic workspace below.
          </div>
        )}
        <Link className="text-link" to="/demo">
          Enter synthetic workspace <ArrowUpRight />
        </Link>
        <Link className="text-link" to="/contact">
          Need access or help?
        </Link>
        <small>Concept access screen · No passwords collected</small>
      </div>
    </section>
  );
}
