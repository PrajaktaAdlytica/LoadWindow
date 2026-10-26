# LoadWindow — visual, scrolling and market research

Research date: 25 October 2026. Research engine: configured Perplexity MCP, high research preset, supplemented by direct primary-page reading and live browser inspection.

## 1. What was studied, and what was not

Direct browser inspection covered the Linear homepage; Watershed homepage and Measure product page; Stripe homepage; Loadlume homepage and Forecast product page; Breakthrough Energy's 2023 index and Grand Challenges chapter; and the GSAP pinned-panels preview shell. Observations used rendered desktop screenshots, visible page structure, scrolling and selected interactions. The desktop browser viewport was approximately 1280×720.

This was a targeted reference study, not a comprehensive accessibility/performance audit of those sites, nor a frame-by-frame recording. No mobile reference behavior, exact animation easing, source-code implementation or complete reverse-scroll behavior is claimed as verified. Proposed LoadWindow timings and responsive rules are design decisions. No video attachment or original concept screenshot was available.

The market findings use official organization/vendor sources. Vendor self-reports are identified as such. Competitor designs are references for composition and interaction—not assets, claims, testimonials or partnership evidence to reuse.

## 2. Live visual reference findings

### Linear — product detail and disciplined hierarchy

**Inspected:** [Linear homepage](https://linear.app/).

**Observed:** Near-black canvas, a restrained high-contrast sans headline, generous top spacing and a large detailed application view immediately beneath the hero. Scrolling moved from the hero to the product frame, a logo strip and a concise value chapter with three fine-line diagrams. The header remained visible in the inspected scroll positions. Content inside the application demonstration changed between observations, establishing an animated example; this does not prove it was driven by scroll rather than time.

**Adopt for LoadWindow:** Make a concrete case visible early; use compact metadata, a legible source pane and restrained instrument-panel contrast. Preserve the visual priority of the actual job.

**Adapt:** LoadWindow uses warm light editorial pages with dark chapters, not a copied all-dark theme. Replace social proof with an inspectable synthetic evidence specimen. Use an original case-specific interface, not Linear's layout or screenshots.

**Further depth candidates:** [Plan](https://linear.app/plan) and [Build](https://linear.app/build), discovered in research but not visually inspected in this pass.

### Watershed — background changes, atmospheric media and horizontal exploration

**Inspected:** [Homepage](https://watershed.com/en-GB) and [Measure](https://watershed.com/en-GB/platform/measure).

**Observed homepage:** White hero, oversized sans text, climate/landscape texture and product media, followed later by a navy product chapter. The product chapter pairs explanatory steps with a large interface image placed over a photographic environment. A following white chapter exposes a horizontal feature rail with previous/next controls and a cropped continuation at the right edge. Clicking Next advanced the visible cards from collection toward cleaning, mapping and analysis; the previous control became available. This is an observed **button-controlled horizontal carousel**, not evidence that vertical scrolling automatically drives that rail.

**Observed detail page:** A pale product-specific split hero, compact category label, direct primary/secondary CTAs, and a large cropped product interface on the right. The page structure contains distinct ingestion, measurement, customization and reuse sections, FAQs and a substantial footer/demo path.

**Adopt for LoadWindow:** Give sections different environments; keep atmospheric imagery behind a meaningful operational visual. Use obvious navigation controls for lateral exploration. Let product-page heroes focus on their own job.

**Adapt:** Warm ivory/forest/copper instead of copying blue. Consent to marketing remains separate from inquiry consent in LoadWindow. Do not import Watershed's customer marks, results or awards. LoadWindow's proposed product folio adds bounded scroll translation on capable desktop screens, with a full stacked fallback; that scroll treatment is an original proposal.

### Stripe — clear portfolio responsibilities and composition variety

**Inspected:** [Stripe homepage, India-rendered version](https://stripe.com/in).

**Observed:** Light hero with a large atmospheric colored ribbon, restrained text hierarchy and direct CTA. Scrolling exposed a mixed-size product grid with different illustrative treatments: terminal/payment interface, billing usage chart and other specific product objects. The visible product responsibilities differ; the site does not rely on five identical icon cards. Product/solution navigation and extensive footer paths support depth.

**Adopt for LoadWindow:** The five offers need distinct operational specimens and clear responsibilities. Give the portfolio a consistent system without making every panel identical. Keep headers, labels, figures and links aligned despite varied compositions.

**Adapt:** Avoid the recognizable Stripe gradient language, financial metrics and mature-company proof. LoadWindow's original visuals are a topology, classification matrix, veto trace, decision ledger and report packet. [Payments](https://stripe.com/payments) is a researched detail-page candidate, not a visually inspected page in this pass.

### Loadlume — relevant industrial imagery and product-specific depth

**Inspected:** [Homepage](https://www.loadlume.com/) and [Forecast](https://www.loadlume.com/products/forecast).

**Observed homepage:** Dark industrial illustrated hero with serif headline and pale lime CTA. Scrolling crossed a rounded lower edge into a light problem chapter that pairs large editorial text with a real-world industrial image and operational signal panel. A subsequent operating-loop chapter uses a four-stage system diagram. The product sequence and individual product links are explicit.

**Observed Forecast page:** A distinct full-bleed industrial image hero, serif headline and large forecast chart. Farther down, a pale section combines four labeled steps with a detailed timeline and explanation. Scenario controls, input freshness, uncertainty, operational context, FAQ and contact are present in the page structure. Initial entrance captures showed some content fading in; the final hero later became fully visible. No exact timing or source implementation was measured.

**Adopt for LoadWindow:** Industrial atmosphere can coexist with editorial typography and substantive UI. A product-specific page deserves a different image/diagram from the homepage. Timestamps and uncertainty belong next to values.

**Adapt carefully:** The two names are similar, so LoadWindow needs visibly different mark, palette and signature object. Use warm light space and copper window geometry, not a green signal-network identity. Do not reuse Loadlume's dispatch wording, reported funding, customer/address information, live labels, percentages or UI. None of its business claims was verified for this study. It is a composition reference only.

### Breakthrough Energy — immersive chapter selection and sector-specific scenes

**Inspected:** [State of the Transition 2023](https://2023.breakthroughenergy.org/) and [Five Grand Challenges](https://2023.breakthroughenergy.org/five-grand-challenges/).

**Observed:** An atmospheric entry sequence leads into a dark spatial index with a horizontal drag instruction, chapter imagery, a progress/index treatment and persistent navigation frame. A horizontal drag changed the displayed spatial composition. The Grand Challenges page presents separate electricity, manufacturing, agriculture, transportation and buildings entries with large illustrative imagery and expanding text. Selecting Manufacturing changed the active heading and text. Ordinary vertical scroll in the inspected state did not clearly advance the selected chapter; do not describe that observed selector as a confirmed vertical-scroll sequence.

**Adopt for LoadWindow:** One memorable visual world, chapter-specific material, explicit progress and strong changes in composition. Use a time-window bracket as the persistent reference object while each section's content changes.

**Adapt:** LoadWindow should not require an entry gate, audio, landscape orientation or custom drag navigation to understand the offer. Its homepage must remain normal vertical reading, with one bounded horizontal product chapter. Use the reference for atmosphere and chapter distinction, not its particles, lightning icon, implementation or business content.

### GSAP — documented mechanics rather than borrowed styling

**Inspected:** [Pinned panels with overscroll](https://demos.gsap.com/demo/pinned-panels-with-overscroll/).

The official demo page identifies pin, pinSpacing and scrub. Its embedded preview and initial section rendered, but attempted input did not establish a reliable full transition sequence in this browser session. Treat it as a **documented technical reference**, not a verified complete interaction study.

The [official ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) explains pinning, scrub and horizontally translated content driven by a scroll-linked animation. Use those concepts to prototype LoadWindow's bounded folio. A technical capability is not an accessibility guarantee; exact layout, keyboard reachability, short-screen behavior and fallback states need testing.

## 3. Reference-to-design decisions

| LoadWindow need | Reference evidence | Proposed design decision |
|---|---|---|
| Strong product credibility without invented traction | Linear's detailed interface; Watershed's cropped product views | One legible synthetic case with actual traceability, not a fake logo wall |
| Different visual per section | Watershed's light/dark/photo changes; Stripe's varied product objects | Ivory editorial, mineral source field, graphite simulation, paper report, architectural image chapters |
| Premium type and atmosphere | Loadlume's editorial/industrial pairing | Selective Instrument Serif display with Manrope body and Plex Mono data; original warm palette |
| Horizontal exploration | Watershed's observed carousel; Breakthrough's observed spatial drag | One optional pinned five-offer track, visible index, skip/list controls; no site-wide scroll takeover |
| Vertical story | Observed hero-to-product/problem chapter progression across references | Sticky source alignment and short veto storyboard, alternating with ordinary reading sections |
| Secondary-page quality | Watershed Measure and Loadlume Forecast inspected heroes | A topology hero, matrix hero, trace hero, ledger hero and report hero for the five offers |
| Clear authority boundary | LoadWindow brief, informed by actual category activity | Physical separation of read-only evidence and operational systems; no “activate” interaction |
| Accessible completeness | Official motion/accessibility documentation | Complete still states, native reading order, touch/keyboard parity, contrast and real browser QA |

**Recommended reference mix:** Linear for information density; Watershed for chapter environments and lateral affordances; Stripe for portfolio variety; Loadlume for industrial material and page depth; Breakthrough Energy for ambitious editorial storytelling. No one reference should become the template.

Additional researched candidates: [Vercel Fluid](https://vercel.com/fluid) for explaining compute allocation, and [Fever](https://fever.energy/) for energy-software visual comparison. These were not browser-inspected here and no specific motion observation is claimed.

## 4. Market findings and implications

### EPRI DCFlex establishes an active research category

EPRI describes DCFlex work across facility design, utility programs, interconnection and planning readiness, with active demonstrations. This supports the relevance of the coordination problem. It does not certify LoadWindow, imply membership, validate a particular control architecture or establish software willingness to pay. [EPRI DCFlex](https://dcflex.epri.com/)

### Emerald AI / Silicon Valley Power is a substantive adjacent initiative

Emerald AI's 21 April 2026 announcement describes a utility-linked pilot using grid-responsive workloads at commercial scale. It states evaluation aims; the announcement itself does not supply independent validation of economics or universal safety. [Official pilot announcement](https://www.emeraldai.co/blog/silicon-valley-power-and-emerald-ai-launch-pilot-to-demonstrate-flexible-data-centers-in-santa-clara)

**Update to the older brief:** NVIDIA's 15 September 2026 account reports production use of Emerald AI Conductor at its Eos AI factory within Silicon Valley Power's flexible-load program. Attribute this as a participant report; do not describe the entire category as merely an untested idea or only an announced pilot. [NVIDIA participant report](https://blogs.nvidia.com/blog/from-megawatts-to-tokens-how-nvidia-maximizes-ai-factory-production/)

The NVIDIA page's narrative and summary table present reduction figures that are not straightforwardly consistent. This specification therefore does not reuse its percentage claims or turn them into a LoadWindow benchmark. The qualitative conclusion—active competition with reported operational activity—is sufficient. Any numerical competitive comparison would require clarification of conditions and denominators.

### Adjacent tools already cover parts of the workflow

Schneider Electric describes DCIM as covering management of data-center IT and supporting physical infrastructure, including power/cooling visibility and planning. Do not claim DCIM vendors only display passive dashboards or that the proposed concept replaces them. [Schneider DCIM](https://www.se.com/us/en/work/software/data-center-infrastructure-management-dcim/)

Electrical monitoring/control suites also cover energy and power-quality workflows. That category overlaps with facility intelligence but is not identical to workload eligibility and scheduler decisions. Any future connection needs explicit permissions and reviewed capability boundaries. [Schneider Power Monitoring Expert](https://www.se.com/us/en/product-range/65404-ecostruxure-power-monitoring-expert/)

Google's official demand-response account describes managing non-urgent compute in response to power-system needs. Workload scheduling and utility agreements are therefore practical substitutes/adjacent approaches, not just hypothetical competitors. [Google demand-response account](https://cloud.google.com/blog/products/infrastructure/using-demand-response-to-reduce-data-center-power-consumption)

### Competitive mapping for the website

| Alternative | Existing role or brief-defined substitute | LoadWindow question to test | Claim to avoid |
|---|---|---|---|
| Emerald AI | Grid-responsive workload orchestration with announced and participant-reported operational activity | Does an independently inspectable planning/evidence workflow solve an unmet buyer problem? | “First,” “only,” or an untouched market |
| Utility demand-response agreements | Commercial/protocol mechanism for participation | Is separate evidence coordination valuable beyond the agreement process? | Utility interest proves a software customer |
| DCIM / BMS / EMS | Physical infrastructure measurement, management and sometimes controls | Can source lineage and workload/facility review be made more coherent? | All competing tools are passive or incapable |
| Workload schedulers / compute platforms | Priority, timing and workload execution | Is independent SLO exclusion and retrospective evidence useful? | A new scheduling engine is necessary or already integrated |
| Electrical controls | Local protection and control authority | What evidence can be used without creating control paths? | A web demo overrides interlocks or certifies safety |

### Unresolved research questions preserved from the brief

- **Data:** permission for proprietary GPU scheduler traces, utility signals, topology, SLOs and security classifications.
- **Physical/control:** uptime, UPS/cooling interlocks and dispatch protocols need reviewed staged control development; a UI rule check cannot establish engineering safety.
- **Commercial:** high-consequence procurement, incumbent activity and willingness to fund a separate decision-support workflow.
- **Evidence:** category programs/pilots exist; LoadWindow's repeatable monetization and reliability under control remain unproven.
- **Gap:** a permissioned multi-party sandbox, clear responsibility and contractual liability model.
- **Expansion:** site planning/evidence first; cross-site scheduling and utility programs only if validated, safe and economically contracted. Power-demand projections are not software revenue.

These findings support a concrete paid-tabletop CTA, while retaining the research-stage label and the five source offers. They do not justify rewriting the project into generic “AI grid optimization.”

## 5. Typography and implementation sources

The proposed typefaces have official open-font sources. Retain notices from the exact font files distributed in a future repository; no font files or licenses were packaged in this planning task.

| Role | Font and official source | Planning implication |
|---|---|---|
| Display | [Instrument Serif](https://github.com/Instrument/instrument-serif), [license](https://github.com/Instrument/instrument-serif/blob/main/OFL.txt) | Use short large headlines; retain OFL notice; do not make small critical labels ornamental |
| Body/UI | [Manrope source](https://github.com/googlefonts/manrope), [Google Fonts license](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) | Clear navigation, buttons, body and form hierarchy |
| Data | [IBM Plex](https://github.com/IBM/plex), [Plex Mono license](https://github.com/IBM/plex/blob/master/packages/plex-mono/fonts/complete/ttf/license.txt) | Units, timestamps and identifiers; respect naming conditions if fonts are modified |

| Technical topic | Primary reference | Application |
|---|---|---|
| Scroll linkage and pinning | [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Bounded motion with measured travel and reliable release |
| Responsive motion lifecycle | [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/) | Separate desktop/mobile/reduced-motion setups and cleanly revert triggers |
| Accessible animation | [GSAP accessibility guidance](https://gsap.com/resources/getting-started/accessibility/) | Complete static state and respect motion preferences |
| Interaction-triggered motion | [W3C WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | A Level AAA motion criterion; do not incorrectly label it AA. Disable nonessential spatial effects |
| Media-query accessibility | [MDN guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility) | Reduced motion means removing/replacing nonessential motion, not simply slowing it |

LoadWindow's quality target includes motion restraint and complete alternatives even where requirements go beyond a minimum conformance target. Compliance is not claimed until a built site is audited.

## 6. Research integrity and asset rules

1. Original copy, fictional records and original editable diagrams only for product storytelling.
2. No competitor screenshots, vendor/regulator logos, maps or marketing imagery are licensed for reuse by this research.
3. Atmospheric image production later must document provenance/license and avoid implying an actual customer facility.
4. Demo UI must be implemented and captured in a browser before it is described as a screenshot of the prototype. Image-generated UI is not evidence of functioning software.
5. Keep research citations near claims, with date/context. Public research references must never resemble customer or partner badges.
6. Brand, domain, screenshot and Notion verification remain separate future responsibilities. No registry or trademark claim about LoadWindow was established.
7. Current market research updates context without deleting the source brief's offers, buyer, safety boundaries or uncertainties.

## 7. Handoff conclusion

The design direction is a light, editorial industrial system built around an original operating-window motif. The homepage alternates source documents, architectural imagery, classification graphics, a constrained proposal, reviewer evidence and a report. The site keeps all five offers visible and gives each a substantive dedicated page. One controlled horizontal chapter supplies spectacle; readable vertical sequences carry the main story. Source-linked evidence, explicit boundaries and polished detail supply trust without fabricated traction.

Read alongside **LoadWindow-01-IA-and-Website-Specification.md** for route/page/motion plans and **LoadWindow-02-Demo-Pilot-and-Content-Handoff.md** for the synthetic workflow and validation materials.
