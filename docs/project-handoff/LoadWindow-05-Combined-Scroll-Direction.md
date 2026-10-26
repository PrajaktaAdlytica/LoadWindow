# LoadWindow — combined direction 2 + 3
25 October 2026 • Selected combination, revised visual storyboard

## Creative direction: Inside the Event

Combine the spatial clarity of **Inside the Power Stack** with the cinematic sequence and editorial typography of **One Event, Many Perspectives**. One facility, one event line and one case remain recognizable throughout the journey.

The generated storyboard is concept art, not an implemented website, product screenshot or motion recording. It compresses the visual story into five keyframes; it does not remove any content from the full IA. Documents 01–02 remain authoritative for content, offer scopes, sample records and pilot requirements. This document supersedes the three alternative visual directions in document 04; its accessibility and motion-engine requirements remain applicable.

## Brand and visual system

- **Identity:** LoadWindow wordmark with a simple open-window bracket symbol. Refine optical balance and create monochrome/favicon versions during branding implementation; the generated mark is provisional.
- **Surfaces:** warm ivory #F5F0E7, champagne #E8DDCD, stone #B6AEA2, graphite #252422.
- **Accent:** muted oxblood #683E3C; brighter warning color reserved for the blocked synthetic proposal. Verify text and control contrast in implementation.
- **Typography:** one editorial serif for large narrative headings and one restrained sans family for supporting text, controls and technical content. Choose and license actual fonts before implementation. Use tabular numerals for time and reserve values.
- **Imagery:** original generic data-center campus at dusk; matching cutaway geometry and exploded infrastructure model; annotated line drawing and evidence folio. Architecture is illustrative, not an engineering topology.
- **Composition:** wide breathing room, fine rules, generous headings, asymmetric model/text layouts and a compact chapter rail. Most of the page stays light; the human-authority chapter provides one deliberate dark transition.
- **Interaction:** quiet underline and color transitions, precise focus states, model annotations on hover and focus, and clear CTA feedback. No motion-dependent access to essential facts.

## Five visual movements

| Movement | Visual story | Downward scroll | Upward scroll |
|---|---|---|---|
| 1. The question | Cinematic campus with an event line across it | Headline settles, camera approaches the facility, the line draws toward its entry | Camera withdraws and line returns to its earlier extent |
| 2. Inside the facility | Same building becomes a sectional model | Exterior yields to cutaway; workload, cooling and reserve layers separate sequentially with linked labels | Layers recombine in reverse; labels stay readable until their layer closes |
| 3. Follow the event | Facility, compute and utility occupy one wide timeline | One bounded pinned chapter travels horizontally while the user continues vertical scrolling; protected lane remains fixed and proposal is dashed | Horizontal position and proposal drawing reverse predictably |
| 4. Human authority | Model and line resolve into a dark review scene | Proposal reaches the boundary; authored reserve 9 min is compared with required 10 min; VETO / NO ACTUATION remains legible | Visual emphasis rewinds, without changing an actual reviewer decision |
| 5. The evidence | Model becomes technical drawing; timeline becomes source index | Evidence packet assembles, provenance and next action resolve, evaluation CTA enters normal document flow | Packet layers and line return to the prior visual composition |

Target initial desktop choreography: about 1 viewport of hero, 2–2.5 viewport distances for model separation, 2–2.5 for the horizontal chapter, 1.25–1.75 for review and 1–1.5 for evidence. These are tuning budgets, not fixed page heights or scroll-speed requirements. Insert the complete readable content blocks between these major beats; never squeeze all required copy into a cinematic frame.

The full story still includes buyer and pain, problem evidence, five separately quotable offers, artifact provenance and missingness, evaluation workflow, exclusions, pilot protocol, paid ask, optional waitlist, privacy and sources. The five-offer index in the storyboard is navigation, not a replacement for detailed offer cards and pages.

## Motion contract

Use Lenis for scroll feel and GSAP ScrollTrigger for local, reversible timelines, with one animation-frame driver. Do not combine Lenis autoRaf with an additional GSAP-driven frame loop. Each scene derives visual state from its own progress; avoid callbacks that accumulate transformations when the user changes direction.

Provide chapter links and a visible skip-to-content/evaluation route. Keep forms, source reading and reviewer controls outside pinned cinematic regions. User actions change local demo state only; scroll position never approves, vetoes, submits or sends a command. Labels remain visible independently of model animation.

On mobile, replace horizontal travel with three stacked perspective scenes and use a simpler static or lightly transitioning cutaway. Preserve provenance, no-actuation status and readable timestamps. Reduced motion uses ordinary vertical content with all keyframes represented by stills; no forced pinning or camera zoom. Use static fallbacks if heavy assets fail to load.

Supporting product pages reuse the language at a shorter scale: one module-specific hero object, one evidence transformation, one readable output and an evaluation CTA. About, contact, privacy and authentication pages favor normal reading and restrained motion.

## Copy corrections before implementation

Generated image wording is exploratory. Use these exact offer scopes rather than the image's incidental subtitles:

1. **Compute Desk:** Power-capacity and load-inventory audit.
2. **Compute Review:** Workload flexibility classification with SLO exclusions.
3. **Compute Proof:** Grid-event simulation and proposed curtailment plan.
4. **Compute Signal:** Operator-approved event coordination and audit trail.
5. **Compute Report:** Contract/performance evidence for flexibility agreements.

All remain proposed offers, with the five distinct price hypotheses from documents 01–02. No active checkout.

The 9-minute UPS value is an authored scenario assumption, not a calculated backup-duration estimate. The 10-minute threshold is a synthetic case requirement, not a universal engineering standard. Independent facility and compute veto paths must remain explicit; the image does not establish that both reviewers always reach the same conclusion.

Keep missingness separate from constraint failure: a reserve violation is not itself “missing evidence.” The final packet includes source timestamps, actual missing fields, assumptions, reviewer decisions and a dated next action. “No production connections,” “DEMO · SIMULATED DATA,” and “NO ACTUATION” remain visible wherever applicable, including exports.

## Deliverable

See **LoadWindow-Hybrid-Direction-2-and-3.png** for the combined storyboard. It is the next visual target for refinement or a future implementation; no site has been built or deployed as part of this direction selection.

