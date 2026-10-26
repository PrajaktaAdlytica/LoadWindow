# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## LoadWindow approved direction
User selected the hybrid of Direction 2 (exploded architectural power stack) and Direction 3 (cinematic event timeline and editorial typography). Exact source: ../LoadWindow-Hybrid-Direction-2-and-3.png. Use warm ivory/champagne, burgundy, graphite, Instrument Serif / DM Sans, original architecture images, layered reveals, bounded horizontal timeline and dark human-veto chapter. Lenis and GSAP ScrollTrigger are required. Preserve all five proposed offers and synthetic/no-actuation labeling. The build is a frontend concept; no production records or external control. Current local preview port: 4187 (4173 conflicts with another project on localhost IPv6).

## Revision approved 26 October 2026
The user explicitly replaces the photo-heavy treatment: remove the white cast from the hero, use the original full-color campus with dark contrast only, and establish a strong graphical language across all pages. Use original semantic charts, classification matrices, constraint bullet bars, source/review diagrams and evidence cards. Add reversible Lenis + GSAP word, card, chart and section reveals. Redesign both the CTA and footer. The prior hybrid remains a palette/typography reference, but its white-washed hero and photo-dominated panels are superseded. Keep the deterministic LW-DEMO-004 values and all no-actuation/synthetic boundaries.

## Latest correction: restore cinematic balance
The user rejected removing the strong image assets. Keep the original campus, rack room, grid landscape and architectural illustrations alongside the semantic graphics, including inner pages, offers and CTA backgrounds. All cards must remain upright at rest, during scroll, and on hover (no rotation). Make Lenis/GSAP motion visibly legible through image parallax, text reveals, exploded layers and the horizontal stakeholder sequence. Pricing uses five independent scope cards, never invented tier popularity; preserve all hypothesis labels and units. This correction supersedes the earlier interpretation that photos should be removed.

## Logo revision
Use public/brand/loadwindow-symbol.svg and its ivory counterpart for the current LW bounded-load monogram; keep the Instrument Serif wordmark. Favicon is public/favicon.svg. Prior bracket PNG is archived, not the active brand. Keep upright and retain high-contrast monochrome variants. Research and rationale: docs/LOGO-RESEARCH.md and public/brand/README.md.

## Navigation, section colour and footer correction
User rejected the full-width light navigation strip and previous footer. Current header is an inset floating plum glass frame over the home hero, ivory logo, champagne CTA; keep responsive dark menu. Background chapters use warm stone/champagne, muted sage and plum. Footer uses a dark plum editorial closing headline, clear four-column/two-column links and faint LW watermark, not the previous oversized repeated wordmark. Keep the home concept disclosure below the header.

## Approved intro: Opening Window with moving clouds
User selected the first displayed intro direction, then explicitly requested moving clouds. Source: ../LoadWindow-intro-directions/01-opening-window.png. Intro.jsx / intro.css implement a live 10-second GSAP sequence above the home hero using separate portal and alpha cloud image layers. Navbar is hidden/inert until hero enters; completion scrolls to hero using a coordinated GSAP/Lenis tween, canceled by user input. Intro is never scroll-locked. Skip/pause/resume/replay and reduced-motion Continue are available. Session repeat shows final still; deep links do not autoplay. Keep clouds independently animated rather than a flat picture zoom. Do not describe this as an exported MP4.
