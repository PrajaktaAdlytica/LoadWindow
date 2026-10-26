# LoadWindow

A runnable, branded concept website and isolated synthetic product workbench. Built from the approved **Direction 2 + 3 hybrid**: ivory and muted oxblood, editorial serif type, original architectural imagery, a layered infrastructure model, a horizontal event chapter, a dark veto scene and an evidence folio.

## Graphical revision — 26 October 2026

The latest user direction replaces the white-faded hero and photo-dominated panels. The full-color hero now contains a real chart; a new four-figure decision story explains load, timing, classification and constraints. All five products and the other marketing pages use purpose-specific diagrams, with a redesigned evaluation CTA and large editorial footer. Lenis + GSAP now reveal heading words, figures, chart strokes, bars and workflow cards. The demo adds a baseline/proposal control and a queue-composition strip.

`docs/GRAPHIC-SYSTEM.md` records the research, original graphic grammar, data/animation contract and source references. `qa/revision-graphics/` contains current screenshots and browser checks. Earlier captures in `qa/` are history.

## Preview

- Development: http://localhost:4187/
- Compiled build preview: http://localhost:4188/
- Product workbench: `/demo/cases/LW-DEMO-004`

These are local previews, not a published service or a verified company/domain. The running preview has been opened in Codex.

## Included

- Original LoadWindow bounded-load LW monogram, wordmark treatment, favicon and touch icon.
- Locally served Instrument Serif and DM Sans, original image assets and optimized WebP versions.
- Lenis driven by the GSAP ticker, ScrollTrigger pinning/scrubbing, reversible model separation, horizontal story travel, chapter navigation, evidence reveal, hover/focus states and motion-off mode.
- Complete vertical fallbacks on mobile, short desktop windows and reduced-motion preferences.
- Product overview and five distinct offer pages; facility, compute and utility use cases; platform, pricing hypotheses, evaluation, trust, data readiness, company, resources, contact, pilot inquiry, walkthrough, sign-in preview and legal notices.
- Resources include the data dictionary, source-linked evidence packet, tabletop checklist and attributed market context.
- Ten internally consistent synthetic queue records, filters, opened cases, a detailed source inspector, constraint review, reviewer actions, audit notes, JSON export and fictional pilot ownership record.
- Inquiry validation, separate follow-up/marketing choices, local draft preparation, editing and download. No lead is transmitted.

## Important boundaries

This is frontend concept software. There is no real authentication, CRM connection, operational data ingestion, analytics destination, email service, payment, scheduler writeback, dispatch, cooling/UPS control, or live event authorization. The detailed event is authored, not an engineering simulation of a real facility. No operational data should be entered. Pricing remains a high-uncertainty hypothesis.

All demo exports retain synthetic labeling and `actuation_enabled: false`. Local notes supplement the seeded veto; they cannot erase it. Refreshing clears session-only notes and drafts. Nine queue cases have explicitly limited manifests; LW-DEMO-004 contains the full seven-source specimen.

The ten seed records are fictional and do not represent customers or pipeline. No real pilot, SOW, demand validation, revenue, domain ownership or regulatory/security certification is claimed.

## Source of truth

- `docs/project-handoff/LoadWindow-05-Combined-Scroll-Direction.md` and `docs/project-handoff/LoadWindow-Hybrid-Direction-2-and-3.png`: approved art direction.
- `docs/project-handoff/LoadWindow-01-IA-and-Website-Specification.md`: content architecture.
- `docs/project-handoff/LoadWindow-02-Demo-Pilot-and-Content-Handoff.md`: demo schema, pilot, ads, analytics and operational handoff.
- `docs/project-handoff/LoadWindow-03-Visual-and-Market-Research.md`: references and research attribution.
- Earlier alternatives are retained as history; the combined direction supersedes them.
- `design-qa.md` and `qa/`: comparison evidence and browser verification.

## Development

```sh
npm install
npm run dev -- --host 0.0.0.0 --port 4187 --strictPort
npm run build
npm run test:sites
node --test tests/demo-integrity.test.mjs
npm run preview -- --host 0.0.0.0 --port 4188 --strictPort
```

React + Vite, React Router, GSAP, Lenis, Recharts and Phosphor icons. Source is formatted in `src/`. The build emits `dist/client`, `dist/server/index.js` and `dist/.openai/hosting.json`. Existing Sites worker and packaging contract are preserved. GitHub source lives on `main`; ready-to-serve Hostinger files live on `hostinger`. Hosting and domain setup are performed separately.

Scroll animations belong to a keyed route owner; cleanup reverts GSAP pin wrappers before React removes page elements. Keep that lifecycle when adding pages. A live data/control product would require a separate architecture and permissioned evaluation.

## Launch handoff

Configure a verified inquiry destination, controller/privacy details, consent handling and any actual authentication before public collection. Confirm brand/domain rights, deployment destination and commercial copy. Production connector/control work is outside this concept. The documented funded-pilot and cyber/resilience gates still apply.

## Hostinger PHP/HTML hosting

See [deployment instructions](docs/HOSTINGER.md). Connect Hostinger to the **hostinger** branch, not main. GitHub Actions builds main and updates that branch. No Node.js runtime, PHP backend, database, or web-app slot is required for this frontend preview.
