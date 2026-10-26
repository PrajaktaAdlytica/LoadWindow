# LoadWindow final QA — 26 October 2026

Verdict: passed the checked local prototype flows; not a production launch certification.

1. Intro and hero — passed. Fresh-session playback completed, cloud layer reached its ending transform, hero arrived at viewport top and navigation appeared. Continue also arrived correctly. Screens: 01-intro.jpg, 02-hero.jpg.
2. Responsive routes — passed 54 route/viewport checks at 1440×900 and 390×844. No horizontal document overflow, missing h1 or broken loaded image detected. See route-checks.json. These checks are structural, not a visual inspection of every section.
3. Mobile navigation — passed opening and Escape dismissal. Screen: 03-mobile-menu.jpg.
4. Pricing and inquiry — five separately scoped hypothesis prices retained. Compute Proof CTA preselected its offer. Empty submission was blocked. Synthetic completed inquiry produced a local-only confirmation. Fixed confirmation focus and scroll position after the form shrinks; verified visible at 141px below viewport top. Screen: 04-form-confirmation.png.
5. Demo — empty review rejected; a reasoned facility veto created only a local note, preserving the authored veto. Local review was reset afterward. Packet and pilot routes rendered. Unknown case and unknown page showed recovery screens. Screenshot persistence for the demo was blocked by disk space; the interaction was inspected directly.
6. Footer, FAQ and sign-in — footer visually inspected (05-footer.png). Pricing disclosure expanded with honest hypothesis copy. Sign-in explicitly confirmed no identity service or email delivery.

Additional fix: pending image decode no longer starts the intro after Skip or manual departure has cancelled advancement. This race guard was reviewed in source; slow-network timing was not emulated.

Validation: Vite compiled successfully; packaging initially hit ENOSPC, then completed after clearing regenerable dependency source maps. All 11 worker/packaging and synthetic-data integrity tests passed. No warning/error console entries observed during the checked routes or fresh intro.

Limitations: one in-app browser, emulated viewport sizes; no physical-device matrix, screen-reader certification, Lighthouse/performance benchmark or live backend test. Forms are local drafts, authentication is unconnected, and no operational integrations exist. OS-level reduced-motion switching and slow-network races were not dynamically tested in this pass. Storage remains critically low; further builds or captures may fail until disk space is freed. Historical QA PNGs were converted to JPEG to reduce storage, with local Markdown image references updated.
