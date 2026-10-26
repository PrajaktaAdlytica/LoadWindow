# LoadWindow — The Decision Window

Revision requested 26 October 2026. The user requested a full-color hero without the white cast, a much stronger graphical language across all pages, more scroll reveals, and new CTA/footer designs. This supersedes the prior photo-heavy treatment while retaining its serif typography, warm surfaces, architectural context and human-authority story.

## Research and primary references

Perplexity high research reviewed nine official references. Full output is in GRAPHIC-RESEARCH-RAW.md; its invented alternative scenario was rejected to retain the existing consistent fixture.

- [Vercel Fluid](https://vercel.com/fluid): directly inspected in browser. Sequential explanatory compute strips pair active/idle intervals with captions, followed by a comparison table. Transfer: same time axis, changing proposal and clear mechanism. Two native Page Down steps observed; not claiming every animation was audited.
- [Linear planning](https://linear.app/plan): directly inspected in browser. Restrained dark editorial headings transition to a large, specific project specimen. Transfer: show one coherent record instead of unrelated dashboard fragments. Hero and two scroll states inspected.
- [Instrument / ServiceNow](https://www.instrument.com/work/servicenow-rebrand): official case study documents type, icon, illustration, data-visualization and motion systems. Browser confirmed oversized editorial typography and a dark full-width case-study presentation. Detailed graphic techniques below are research/documentation findings, not a complete motion audit.
- [Electricity Maps](https://www.electricitymaps.com/): energy signals distinguished by layer, time and scale. Transfer: explicit units, temporal states and boundaries.
- [Watershed platform](https://watershed.com/platform): measurement/report/action architecture with lineage and human review. Transfer: show evidence beside the result.
- [Palantir ontology documentation](https://www.palantir.com/docs/foundry/pilot/ontology-tab): objects, relations, selection and inspection. Transfer: a small source-to-case-to-review graph; no action/dispatch nodes.
- [Daybreak typography](https://www.daybreak.studio/writing/adaline-typography): typography shaped around context. Transfer: editorial argument, interface labels and evidence metadata have distinct hierarchies.
- [Kraken](https://www.kraken.tech/): audience hierarchy and deeper exploration. No customer numbers or proof claims transferred.
- [GSAP Scroll](https://gsap.com/scroll/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/), [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/), [React integration](https://gsap.com/resources/React/), [Lenis](https://github.com/darkroomengineering/lenis): implementation references for synchronized scroll and reversible cleanup.

No competitor screenshots, logos, copy or graphics are embedded in the site. Research is inspiration and documentation, not endorsement.

## The original visual grammar

Warm paper #faf6ee, oxblood #4b292e, coral #cf7966 and sage #86967e. Rectangular time windows, ruled evidence sheets, figure numbers, direct labels, sparse orthogonal relationships and baseline/threshold rules. Instrument Serif carries the argument; DM Sans carries operations and annotations. No blue default dashboard styling.

Six semantic figures: load inventory columns; proposed-event step chart; workload classification matrix; constraint bullet gauges; source/review network; proposed evaluation owner protocol. Five offer cards have small module-specific diagrams. Product detail pages retain distinct scope and quote units. The queue uses a state-composition strip derived from its actual ten synthetic rows.

The full-color campus is the existing original asset, with a dark contrast overlay. White-fade hero assets are no longer referenced. The graphic hero card is actual DOM/SVG, not a fabricated screenshot. Horizontal perspectives now place facility constraints, compute classification and utility event timing beside the responsible role. Final CTA is a review invitation, and the footer closes with a large LoadWindow wordmark and complete navigation.

## Technical / semantic contract

React owns all labels, state, mark geometry and routing. Simple deterministic SVG/HTML geometry avoids adding a D3 runtime for three bars and four time samples; existing Recharts remains for detailed reports. GSAP owns only transforms, opacity and SVG clip reveal. Maximum marketing page roughly twelve modest figures/miniatures; no Canvas/WebGL loop, force simulation, external feed or large data allocation. The only new interactive state is local baseline/proposal selection, with aria-pressed buttons and no persistence/network effects.

All numerical figures refer to LW-DEMO-004: 12 MW = 7 protected + 3 noncritical + 2 facility. Proposed 1 MW deferral for 30 minutes gives 11 MW event load and 13 MW recovery, 0.5 MWh moved, not saved. Protected load remains 7 MW. UPS 9 min < assumed 10 min => veto. Cooling 12% versus 10%; recovery 13 MW versus 15 MW cap. Labels and numbers are never scroll-generated operational results.

Chart geometry: each x segment represents 30 minutes (13:30, 14:00, 14:30, 15:00 UTC). Y positions use one fixed linear MW scale. Three load columns share a zero baseline. Gauge bars start at zero, with explicit differing units and a threshold mark. The matrix's 12 cells represent the 12 baseline MW classes, not independent racks or devices. Missing sources are not represented as zero.

Accessible reading path: figure caption, primary value, chart/table, interpretation, synthetic source footer. Direct values are available without hover. Baseline/proposal uses keyboard buttons. Matrix exposes table roles. Complex figures have equivalent textual labels and adjacent statements. Mobile stacks card scenes, keeps HTML labels at CSS sizes, and gives charts a responsive plot width while preserving their label lane. No drag/pinch ownership or hidden hover-only information.

## Scroll contract

1. Hero: actual image parallax and card translation expose the event; data remain fixed.
2. Decision window: heading words reveal, cards arrive, inventory bars grow, event plots reveal, matrix rows reveal, constraint bars expose the threshold. Each is a readable final still.
3. Architecture: existing three-layer pin/unpack retained.
4. Perspectives: existing bounded horizontal sequence retained, with three semantic figures replacing large photo panels. Mobile uses stacked panels.
5. Offer grid, workflow, resources: staggered entry and hover details.
6. CTA: editorial text then evaluation brief. Footer remains immediately readable.

Ordinary wheel, touch, scrollbar and keyboard navigation remain available. Lenis runs from one GSAP ticker. GSAP matchMedia respects reduced motion; the visible Motion off control produces the same complete still reading experience. Keyed MotionPage reverts pins and SplitText before React route DOM teardown. No scroll event changes the synthetic case or records a review.

## QA acceptance

No white-wash asset in hero. Full-color architecture remains legible. Graphics must be visible on marketing, all five product pages, platform, solutions, evaluation, trust, resources, forms and demo. No overflow at 390, 768 and 1440 widths. Native back/forward and links leave pinned scenes without DOM errors. Prices, five offers, source provenance, veto paths and local-only forms remain intact. Build and fixture/hosting tests pass. Browser screenshots and comparison evidence are under qa/revision-graphics.

Hero and demo figures render fully at rest; only below-the-fold editorial figures use scroll clipping. Hash navigation is resolved after the destination route mounts, with Lenis dimensions refreshed after pin layout.
