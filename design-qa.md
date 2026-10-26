# LoadWindow graphical revision QA — 26 October 2026

final result: passed

## Source and comparison contract

The original visual baseline is `../LoadWindow-Hybrid-Direction-2-and-3.png`, with prior rendered captures `qa/desktop-hero.png` and `qa/desktop-product.png`. The user's current instruction explicitly supersedes the white cast, photo-heavy sections and prior CTA/footer. This review checks the requested redesign, not pixel fidelity to the superseded treatment. The durable change request is recorded in AGENTS.md; the new graphic contract is in docs/GRAPHIC-SYSTEM.md.

Implementation: http://localhost:4188/ (compiled local concept).

Full-view evidence: `qa/revision-graphics/comparison-before-after.jpg`, containing actual source and revised screenshots in the same comparison image. Hero pair: 1280×720 CSS/pixels each. Product pair: Compute Proof, 1440×900 CSS/pixels each. Density 1:1; composite thumbnails use equal scale per pair. Focused evidence: `comparison-product-focus.jpg`, identical (720,130)-(1380,780) crops from both 1440×900 product captures, viewed together at native scale. Original source files remain untouched.

Additional actual-browser evidence: desktop-hero.png, desktop-product.png, desktop-product-proof.png, desktop-story-start.png, desktop-story-detail.png, desktop-horizontal.png, desktop-offers.png, desktop-cta.png, desktop-footer.png, mobile-hero.png, mobile-product-full.png, mobile-demo.png, mobile-offers.png, mobile-footer.png and tablet-hero.png, all under qa/revision-graphics. Full mobile product capture uses Motion off so content is not captured halfway through a reveal. Some journey screenshots intentionally show an intermediate scroll state.

## Findings and fixes

1. [P1, resolved] White-faded hero and generic photo emphasis. Replaced the faded assets with the original full-color campus and dark contrast treatment; added an actual event chart and veto state. Product heroes now explain their own offer through inventory, matrix, timing, constraints or provenance figures. Full-view comparison confirms the requested change while retaining brand typography and warm palette.
2. [P2, resolved] Legacy dark photo caption background remained behind text on the new light horizontal panels. Removed its background and backdrop filter. Post-fix `desktop-horizontal.png` shows legible editorial text beside the workload matrix.
3. [P2, resolved] Deep anchors could clamp against Lenis's pre-pin document height. Resize Lenis after ScrollTrigger refresh. Browser measured the CTA and inside-facility anchors at 100 px below the viewport top; route CTA reached /pilot#request with no residual pin spacers.
4. [P2, resolved] Figure source/axis metadata was too small on mobile. Increased direct labels and metadata, with wrapping instead of truncation. Checked 390 px product, offer and demo views.
5. [P2, resolved] Footer end links overlapped the fixed motion control. Reserved bottom clearance. Final mobile measurements: footer content ends at 765.8 px; control begins at 790 px.
6. [P2, resolved] Normalized SVG dash patterns combined with non-scaling strokes could truncate a resized chart. Replaced dash drawing with a reversible SVG clip reveal and render hero/demo figures complete at rest. Final focused product comparison shows the full proposal through 15:00 and protected 7 MW across the entire interval. DOM confirms full path `M0 44 H100 V52 H200 V36 H300 V44` and no dash pattern.
7. [P2, resolved] Lenis's anchor click handler could see the new URL before React mounted its #request destination, emitting a warning. Route/hash navigation now resolves in the route lifecycle. Final CTA test reached the request section at 99.98 px, with zero pin spacers and no new console warnings/errors.

## Required fidelity surfaces

- Typography: locally served Instrument Serif and DM Sans retained; large serif hierarchy and italic secondary lines match the brand. Short headings use reversible word reveals; interactive/operational text remains unsplit. Mobile headings wrap without clipping. Figure labels remain HTML or vector text, not baked images.
- Layout: deliberate staggered graphic sheets, bounded horizontal chapter, five individual offer cards, editorial inner-page split and new closing invitation. No horizontal document overflow in 18 mobile routes or 13 desktop routes; tablet home also measured zero overflow. Source vs result composition differences are intentional under the change request.
- Color: ivory, oxblood, coral and sage form one system. No white hero mask. Constraint status includes text, numbers and reference marks rather than color alone. Legacy contrast regression corrected.
- Images: existing original campus and architecture remain sharp and correctly cropped. No missing images in route checks. Product diagrams are semantic data representations explicitly requested by the user, not replacements pretending to be photographic assets. No competitor image/mark copied.
- Copy/content: five distinct proposed offers and quote units retained; hypothetical prices, synthetic sources and no-actuation state preserved. One consistent fixture connects all numeric figures. Primary facility buyer remains distinct from utility counterpart. No customer, revenue, integration or performance claims added.

## Browser and functional validation

- 1440×900 desktop, 1280×720 compact desktop, 768×1024 tablet, 390×844 mobile.
- Horizontal story advances with Page Down and reverses with Page Up. Real React Router link from pinned story to Platform removes all pin spacers, with no DOM exception.
- Motion off removes pin spacers and SplitText wrappers, and presents complete chart figures. OS reduced-motion branches use the same still policy; an OS preference change was not performed.
- Baseline/proposal buttons change the selected chart and event/recovery values locally. Facility veto stays visible and unchanged.
- CTA opens the local inquiry at #request. Existing validation/consent and local-only draft behavior preserved.
- Native hero chapter link lands at #inside, 100 px from top after refresh.
- Final clean-period console record: qa/revision-graphics/console-final.json. Earlier development warning was fixed as noted above.
- Production build passes. Four Sites packaging/worker tests and seven synthetic-integrity tests pass (11 total). No external service or production integration was used.

## Limits and remaining polish

No actionable P0/P1/P2 findings remain in the checked states. This is browser-emulated viewport QA, not physical-device or assistive-technology certification. A full performance lab and all browser engines were not tested. Published service readiness, live forms/authentication, domain verification and production controls remain outside this local concept.

## Cinematic restoration revision — 26 October 2026

User correction supersedes the previous preference for diagram-dominated panels. All card rotations are zero; original image assets are restored in full-width infrastructure scenes, stakeholder panels, offer thumbnails, resource cards and CTA. Charts remain beside the images. New pricing cards use separate scopes, complete price denominators, deliverables, hypothesis disclosure and offer-specific CTAs. Research recorded in docs/PRICING-RESEARCH.md; no competitor artwork copied.

Validation for THIS revision: production build passed; 4 worker/packaging and 7 integrity tests passed. Browser checked 1440×900 desktop and 390×844 mobile. Pricing has five cards, no broken loaded images and no mobile document overflow. Compute Proof mobile hero and new image band have no overflow. Pricing CTA correctly opens /pilot?offer=compute-desk#request and selects compute-desk. Desktop Page Down moved stakeholder x positions from [0,1267,2534] to [-1126,142,1409]; route navigation from the pinned scene to Pricing succeeded. Motion off shows full offer images and graphics; motion restored for handoff. Latest console read returned no warnings/errors. Code review confirms hover image zoom, accent borders/shadows and arrow translation; pointer hover itself was not automated. Old panel pseudo-element display:none discovered visually and corrected so restored photos retain readable white type. QA captures: qa/revision-cinematic/.

Before: qa/revision-graphics/ contains prior diagram-heavy screenshots. After: qa/revision-cinematic/ contains upright hero, pricing desktop/mobile, restored offer imagery, horizontal scene and CTA. No claim of pixel matching: changes intentionally follow the user's latest feedback. OS reduced-motion preference and all browser engines were not separately retested.

## Navigation / footer revision
Replaced light edge-to-edge navigation with inset plum glass header over hero; updated mobile menu and section surfaces. Footer rebuilt with editorial closing headline, contact link, structured columns, compact provenance and LW watermark. Preserved all link destinations and demo boundaries. Browser checked 1440×900 and 390×844: desktop product dropdown fits viewport and Escape closes it, mobile menu renders with readable links and closes on navigation, mobile footer width 390 with no horizontal overflow. Home disclosure moved below floating header. Build passes. Proof: qa/revision-nav-footer/. Tests were not expanded for this visual-only change.

## Opening Window intro — final result: passed

Selected source: ../LoadWindow-intro-directions/01-opening-window.png (1586×992). Implementation: qa/revision-intro/intro-desktop.png (1440×900 CSS/pixel viewport, density 1). Combined full-view comparison: qa/revision-intro/comparison.jpg, both views normalized to 720×450; source is a concept keyframe while implementation is the completed intro state. Cloud arrangement intentionally differs because user requested independently moving clouds. Source and implementation retain the plum/copper portal, campus, serif hierarchy, left-aligned copy, standalone brand, skip/continue and playback controls. Focused extra crop unnecessary: the combined view resolves the entire single-section composition.

Built as a live GSAP film sequence with separately generated, alpha-backed cloud image layers, not an MP4 file or flattened screenshot. Three motion components: expanding aperture reveal, independent near/far cloud drift and sequenced editable typography. Hero remains separate normal document content below. Navbar is inert/hidden during intro and transitions in at hero approach. No scroll lock.

Resolved findings: automatic handoff initially stopped short; coordinated GSAP/Lenis scroll now reaches hero top=0, confirmed on full replay and on fresh-tab first visit. Mobile white type over bright sky had insufficient separation; plum scrim and larger caption now provide clear hierarchy. A native-control test verified pause keeps cloud transform unchanged, resume finishes, and reduced-motion Continue jumps to hero top=0 with focus on its heading. Header visible on arrival. Mobile width390 has no horizontal overflow. Screenshot evidence: intro-mobile.png and hero-arrival.jpg.

Final first-visit console: no warnings/errors. Build passed; four worker/packaging plus seven synthetic-integrity checks passed. No new claims, sources, operational connectors or real telemetry. Reduced-motion UI path tested; OS preference switching and other browser engines were not separately exercised. Remaining P3: native mobile-device performance testing; typography and cloud positions vary slightly from the static generated reference. No actionable P0/P1/P2 findings remain in tested states.

Disk pressure interrupted a rebuild. Regenerable caches/partial builds were cleared; original PNG source artwork moved from public/assets to source-artwork, while web-optimized assets remain served. All visible original image assets remain present as WebP. New intro optimized assets are public/assets/intro-aperture.webp and intro-clouds.webp.
