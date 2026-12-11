import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/Layout";
import { Home } from "./Home";
import {
  Products,
  Product,
  Platform,
  Solutions,
  Pricing,
  Evaluation,
  Trust,
  DataReadiness,
  Company,
  Resources,
  Legal,
  NotFound,
} from "./Pages";
import { Intake, SignIn } from "./Intake";
import { Demo } from "./Demo";
import { useMotion } from "./motion";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/dm-sans";
// The keyed owner unmounts before its DOM children, reverting GSAP pin wrappers first.
import { Team } from "./Team";

function MotionPage({ paused, children }) {
  useMotion(paused);
  return children;
}
function Site() {
  const [paused, setPaused] = useState(false);
  const [reviews, setReviews] = useState([]);
  const { pathname } = useLocation();
  useEffect(() => {
    document.title =
      (pathname === "/"
        ? "Flexible compute. Human authority."
        : pathname.split("/").filter(Boolean).pop().replaceAll("-", " ") +
          " · concept preview") + " | LoadWindow";
  }, [pathname]);
  return (
    <>
      <Header paused={paused} setPaused={setPaused} />
      <main id="main" tabIndex={-1} className={paused ? "motion-paused" : ""}>
        <MotionPage key={pathname} paused={paused}>
          <Routes>
            <Route path="/" element={<Home paused={paused} />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<Product />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/solutions/:slug" element={<Solutions />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/evaluation" element={<Evaluation />} />
            <Route path="/trust" element={<Trust />} />
            <Route path="/data-readiness" element={<DataReadiness />} />
            <Route path="/company" element={<Company />} />
            <Route path="/team" element={<Team standalone />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/:slug" element={<Resources />} />
            <Route path="/pilot" element={<Intake />} />
            <Route path="/contact" element={<Intake mode="contact" />} />
            <Route
              path="/request-demo"
              element={<Intake mode="walkthrough" />}
            />
            <Route path="/sign-in" element={<SignIn />} />
            <Route
              path="/demo"
              element={<Demo reviews={reviews} setReviews={setReviews} />}
            />
            <Route
              path="/demo/cases"
              element={<Demo reviews={reviews} setReviews={setReviews} />}
            />
            <Route
              path="/demo/cases/:caseId"
              element={<Demo reviews={reviews} setReviews={setReviews} />}
            />
            <Route
              path="/demo/packet/:caseId"
              element={<Demo reviews={reviews} setReviews={setReviews} />}
            />
            <Route
              path="/demo/pilot-record"
              element={<Demo reviews={reviews} setReviews={setReviews} />}
            />
            <Route path="/legal/privacy" element={<Legal type="privacy" />} />
            <Route path="/legal/terms" element={<Legal type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MotionPage>
      </main>
      {!pathname.startsWith("/demo") && <Footer />}
    </>
  );
}
export function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
