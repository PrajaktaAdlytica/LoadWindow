import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CaretDown,
  ArrowUpRight,
  List,
  X,
  ArrowRight,
  Pause,
  Play,
} from "@phosphor-icons/react";
import { offers } from "../data";
import { Icon } from "./UI";
export function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className={"logo " + (light ? "logo-light" : "")}
      aria-label="LoadWindow home"
    >
      <img src={light ? "/brand/loadwindow-symbol-ivory.svg" : "/brand/loadwindow-symbol.svg"} alt="" />
      LoadWindow
    </Link>
  );
}
export function Header({ paused, setPaused }) {
  const [menu, setMenu] = useState(false),
    [products, setProducts] = useState(false);
  const location = useLocation();
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    if(location.pathname !== '/') {setHeroVisible(true); return;}
    const check = () => {
      const hero=document.querySelector('.home-hero');
      setHeroVisible(!document.querySelector('.intro-film') || (hero && hero.getBoundingClientRect().top <= innerHeight * .45));
    };
    check(); window.addEventListener('scroll',check,{passive:true}); window.addEventListener('resize',check);
    return () => {window.removeEventListener('scroll',check);window.removeEventListener('resize',check);};
  },[location.pathname]);
  const button = useRef(null);
  const mobileButton = useRef(null);
  useEffect(() => {
    setMenu(false);
    setProducts(false);
  }, [location]);
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        if (menu) mobileButton.current?.focus();
        else if (products) button.current?.focus();
        setMenu(false);
        setProducts(false);
      }
    };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [menu, products]);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className={`site-header ${location.pathname === "/" ? "intro-header" : ""} ${location.pathname === "/" && !heroVisible ? "intro-header-hidden" : ""}`} inert={location.pathname === "/" && !heroVisible ? true : undefined}>
        <Logo light />
        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="nav-group">
            <button
              ref={button}
              aria-expanded={products}
              aria-controls="product-menu"
              onClick={() => setProducts(!products)}
            >
              Products <CaretDown size={12} />
            </button>
            {products && (
              <div id="product-menu" className="mega-menu">
                <div className="mega-intro">
                  <span>THE LOADWINDOW PLATFORM</span>
                  <h3>
                    Five questions.
                    <br />
                    One evidence trail.
                  </h3>
                  <Link to="/platform">
                    Explore the platform <ArrowUpRight />
                  </Link>
                </div>
                <div className="mega-products">
                  {offers.map((o) => (
                    <Link to={"/products/" + o.id} key={o.id}>
                      <Icon name={o.icon} size={25} />
                      <div>
                        <strong>{o.name}</strong>
                        <small>{o.scope}</small>
                      </div>
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link to="/platform">Platform</Link>
          <Link to="/solutions">Solutions</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/company">Company</Link>
        </nav>
        <div className="header-actions">
          <Link className="sign-in-link" to="/sign-in">
            Sign in
          </Link>
          <Link className="header-cta" to="/pilot#request">
            Request an evaluation <ArrowUpRight size={15} />
          </Link>
          <button
            ref={mobileButton}
            className="mobile-toggle"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </header>
      {products && (
        <button
          className="menu-dismiss"
          aria-label="Close product menu"
          onClick={() => setProducts(false)}
        />
      )}{" "}
      {menu && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {[
            ["Platform", "/platform"],
            ["All five offers", "/products"],
            ["Solutions", "/solutions"],
            ["Pricing hypotheses", "/pricing"],
            ["Resources", "/resources"],
            ["Company", "/company"],
            ["Synthetic demo", "/demo"],
            ["Sign in", "/sign-in"],
            ["Request an evaluation", "/pilot#request"],
          ].map(([label, to]) => (
            <Link key={to} to={to}>
              {label}
              <ArrowUpRight />
            </Link>
          ))}
        </nav>
      )}
      <button
        className="motion-toggle"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? "Enable scroll animation" : "Pause scroll animation"
        }
        title={paused ? "Enable animation" : "Use a still reading experience"}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
        <span>{paused ? "Motion off" : "Motion on"}</span>
      </button>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-topline">
        <div><span className="footer-kicker">LOADWINDOW / THE NEXT CONVERSATION</span><h2>A clearer window.<br/><em>A human decision.</em></h2></div>
        <Link to="/contact">
          Let’s examine your question <ArrowUpRight size={23} />
        </Link>
      </div>
      <div className="footer-intro">
        <Logo light />
        <p>
          Flexible compute.
          <br />
          Accountable decisions.
        </p>
        <span>
          Research-stage concept
          <br />
          No production connections.
        </span>
      </div>
      <div className="footer-links">
        <div>
          <h4>Proposed products</h4>
          {offers.map((o) => (
            <Link key={o.id} to={"/products/" + o.id}>
              {o.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Explore</h4>
          {[
            ["Platform", "/platform"],
            ["Solutions", "/solutions"],
            ["Synthetic demo", "/demo"],
            ["Evidence packet", "/resources/evidence-packet"],
            ["Data readiness", "/data-readiness"],
          ].map(([s, p]) => (
            <Link to={p} key={p}>
              {s}
            </Link>
          ))}
        </div>
        <div>
          <h4>Evaluation</h4>
          {[
            ["Paid pilot", "/pilot"],
            ["Pricing hypotheses", "/pricing"],
            ["Evaluation method", "/evaluation"],
            ["Trust & boundaries", "/trust"],
            ["Request a walkthrough", "/request-demo"],
          ].map(([s, p]) => (
            <Link to={p} key={p}>
              {s}
            </Link>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          {[
            ["About LoadWindow", "/company"],
            ["Team", "/team/"],
            ["Contact", "/contact"],
            ["Research notes", "/resources/research-notes"],
            ["Privacy", "/legal/privacy"],
            ["Terms", "/legal/terms"],
          ].map(([s, p]) => (
            <Link to={p} key={p}>
              {s}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-signature">
        <span>POWER</span><i/><span>COMPUTE</span><i/><span>HUMAN AUTHORITY</span>
        <span className="footer-signature-note">FLEXIBILITY, WITHIN BOUNDARIES.</span>
      </div>
      <div className="footer-bottom">
        <span>© 2026 LoadWindow concept</span>
        <span>DEMO · SYNTHETIC DATA · NO ACTUATION</span>
        <a href="#main">
          Back to top <ArrowRight size={13} />
        </a>
      </div>
    </footer>
  );
}
