# Pricing and motion research

Perplexity high research, 26 October 2026. Official reference page structures informed this revision; proposed hover/motion behavior is original implementation, not claimed observation of those sites.

## Recommendation

**Present LoadWindow as five independently scoped evaluation offers—not five subscription tiers.** Use **three cards for bounded evaluations**, followed by **two cards for ongoing evidence work**. Borrow the reference pages’ clear units, concise scope summaries, and deeper comparisons—not their upgrade ladders or checkout flows.

Suggested heading: **“Research-stage evaluations, scoped to your site and workload.”**

Visible disclosure above the cards:

> **Indicative test pricing.** These prices are unvalidated research hypotheses, not validated commercial rates. Each offer is quoted separately; scope, deliverables, timing, and commercial terms are confirmed in a written quote.

## 1. Official pricing-page research

**Evidence distinction:** The official pages verify the content and reading structures below. The retrieved text does **not** establish rendered colors, card dimensions, exact button coordinates, hover behavior, or mobile breakpoints; those details should not be described as observed. Interpretations and proposed designs are labeled accordingly.

| Official page | Verified hierarchy, scope comparison, and units | Verified CTA evidence | Featured-card rationale: interpretation, not verified intent | LoadWindow takeaway |
|---|---|---|---|---|
| [Stripe pricing](https://stripe.com/pricing) | Opens with **Standard** versus **Custom**. Standard shows **2.9% + 30¢ per successful domestic-card transaction**; Custom addresses large volume or unusual business models. Deeper product sections give their own units and qualifications rather than forcing everything into one monthly price. [web:5] | Retrieved content includes product-level “Choose a plan,” “Compare plans,” and a closing invitation to create an account or discuss a custom package. Exact top-card CTA placement was not established. [web:5] | The useful distinction is **commercial fit: published rate versus negotiated scope**. No featured badge was established. | Put the complete denominator directly beside the price; keep quote qualification explicit. Borrow modularity, not the transaction checkout model. |
| [Linear pricing](https://linear.app/pricing) | **Free → Basic → Business → Enterprise**; Basic is **$10/user/month**, Business **$16/user/month**, both billed yearly; Enterprise is custom, annual only. Short lists use “All [previous plan] features +”; a deeper matrix groups limits and capabilities. [web:3] | Card CTA labels and placement were not exposed in the retrieved content. [web:3] | Business’s broader collaboration and intelligence features provide a plausible reason to emphasize it in a tier ladder—but that is an interpretation, not proof of a featured treatment. | Borrow restrained summaries and detailed comparison below. **Do not use cumulative “everything in…” language** for separate offers. |
| [Vercel pricing](https://vercel.com/pricing) | **Hobby $0/mo → Pro $20/mo → Enterprise Custom**. Each has an audience-oriented description. Pro explicitly includes **$20 usage credit**; deeper pricing is grouped by infrastructure category. [web:1] | FAQs identify dashboard upgrading and contacting sales; card-specific button labels and positions were not established. [web:1] | Pro’s professional-use positioning makes it a plausible commercial center of gravity; no featured badge was established. | Explain **who needs the evaluation**, what is included, and what the price measures. Do not present a headline price as an all-inclusive commitment. |
| [Webflow pricing](https://webflow.com/pricing) | Separates **Site**, **Platform**, **Workspace**, ecommerce, and add-on pricing. Examples include Basic **$15/mo billed yearly**, Premium **$25/mo billed yearly**, and Team **$2,500/mo with an annual contract**. Detailed comparisons are separated by pricing category. [web:16] | In extracted Workspace and add-on sections, actions such as “Upgrade Workspace plan” and “Add Analyze” follow price/billing text and precede feature lists in reading order. This does not verify pixel placement. [web:16] | **“New”** appears on Premium and Team; that establishes newness, not popularity or a recommendation. [web:16] | Separate offers with materially different scope and cadence before asking buyers to compare them. Distinguish the pricing unit from contract terms. |
| [Ramp pricing](https://ramp.com/pricing) | **Free → Plus → Enterprise**, framed as **AI-assisted / AI-powered / AI-tailored**. Plus shows **$15/mo/user + a platform fee based on team size**, with annual savings stated beside the price. A detailed comparison follows. [web:17] | Card CTA labels and placement were not established in the retrieved content. [web:17] | The audience/value labels explain increasing scope; interpreting Plus as a preferred choice would be inference. No popularity claim was established. | Keep pricing qualifications adjacent to the amount. Describe the evaluation’s purpose without inventing adoption evidence or hiding scope-dependent costs. |

**Design synthesis:** The transferable premium pattern is **clear offer identity → explicit commercial unit → concise scope → action → detailed comparison**. A highlighted middle card is not necessary to achieve that clarity.

## 2. LoadWindow’s five-card layout

Use a **1,200–1,280px content container**, approximately **24px gaps**, and generous vertical separation between the two groups. Do not squeeze five cards into one desktop row.

The prices below are the supplied hypotheses. Outcome and deliverable copy is **proposed positioning to validate**, not an assertion of existing capabilities.

| Group | Offer | Price displayed | Unit/cadence displayed | Proposed decision-oriented description | Proposed scope/output to validate | Primary CTA |
|---|---|---|---|---|---|---|
| Bounded evaluations | **Capacity audit** | **$10,000** | **per site** · bounded evaluation | Understand the site’s capacity constraints and evidence gaps. | Agreed site boundary; available-data review; findings and assumptions register. | **Request audit quote** |
| Bounded evaluations | **Workload group classification** | **$8,000** | **per workload group** · bounded evaluation | Evaluate how a defined workload group should be classified. | Agreed group definition; classification criteria; evidence gaps and rationale. | **Request classification quote** |
| Bounded evaluations | **Tabletop evaluation** | **$15,000** | **per site** · bounded evaluation | Test a site-specific scenario and expose decision gaps. | Agreed scenario and participants; facilitated exercise; observations and follow-up actions. | **Request tabletop quote** |
| Ongoing evidence work | **Event evidence** | **$3,000** | **per month, per site** | Evaluate how event evidence can be assembled and reviewed. | Agreed event coverage, inputs, review cadence, and evidence packet format. | **Request event-evidence quote** |
| Ongoing evidence work | **Agreement evidence** | **$5,000** | **per quarter, per site** | Evaluate the evidence needed to support agreement review. | Agreed agreement coverage, review criteria, traceability, and evidence packet format. | **Request agreement-evidence quote** |

**Monthly and quarterly are quotation units, not automatic subscription commitments.** Do not introduce a monthly/annual toggle, annualized savings, automatic renewal language, a combined bundle price, or checkout.

### Featured-card decision

**Keep all five cards equally weighted initially.** There is no validated basis for “Most popular,” “Best value,” or a universal starting recommendation.

If discovery later supports capacity audit as an entry point, use a conditional label such as **“For site-capacity questions”** with a modest border accent—not an enlarged card or implied prerequisite. The rationale should be relevance to the buyer’s question, not unsupported social proof.

## 3. Actionable card anatomy and comparison

| Element | Build specification |
|---|---|
| Group heading | Explain **bounded evaluation** versus **ongoing evidence work**. Avoid “plans,” “tiers,” “upgrade,” and ascending package names. |
| Offer title | Use a clear 22–26px heading. Keep the full workload-group title; allow wrapping rather than truncation. |
| Outcome sentence | One short sentence explaining the decision supported, before the price. Avoid guaranteed outcomes. |
| Price and unit | Use a 40–48px tabular numeral with a readable 14–16px unit directly underneath. Display **“per month, per site”** and **“per quarter, per site”** in full. Never leave either as merely “/mo.” |
| Price status | Repeat **“Indicative test price · separately quoted”** near the price so the qualification survives screenshots and isolated card sharing. |
| Scope summary | Three concise lines: **boundary**, **inputs**, **proposed output**. Mark unresolved details “confirmed during scoping”; do not invent delivery times or coverage limits. |
| Primary action | Put a full-width **Request … quote** button immediately after the price/status block and before detailed scope. Align that action band across each desktop row. Use the same treatment on every card. |
| Secondary action | Add **“View proposed scope”** below the summary. Expand inline or navigate to an accessible detail section; do not hide essential scope in hover-only tooltips. |
| Quote flow | Open a scoping form with the offer preselected. Ask for site/workload boundary, objective, available evidence, timing, and contact details. Submission requests a conversation—not payment or acceptance of terms. |
| Deeper comparison | Use an offer-by-offer scope table below the cards: offer, decision supported, scope boundary, proposed evidence output, pricing unit, and open scoping questions. Avoid a tier-style checkmark matrix that suggests inheritance. |
| Responsive layout | At roughly **≥1,100px**, show three bounded cards and two equal-width evidence cards. At **768–1,099px**, use two columns within each group; below **768px**, stack all cards in reading order. No carousel, clipped prices, or horizontal scrolling for the offers. |
| Accessibility and resilience | Use semantic headings and lists, visible keyboard focus, approximately 44px minimum action height, and strong text contrast. Remove fixed card heights on mobile; ensure zoom and long titles do not overlap controls. |

## 4. Cinematic infrastructure imagery plus actual charts

**Use imagery to establish the operating environment; use charts to establish analytical credibility.** Keep pricing on quiet, opaque surfaces rather than over photography.

| Surface | Recommended treatment | Authenticity safeguard |
|---|---|---|
| Hero | Commission original infrastructure photography or create original renders: substations, switchgear, cooling systems, cable routes, or data-center architecture. Use deliberate lighting and restrained atmosphere. | Label renders or conceptual scenes where they could be mistaken for a real deployment. Do not imply a customer installation or partnership. |
| Hero evidence panel | Pair the cinematic image with a separate, crisp chart panel—not a translucent decorative dashboard. | Show source, measurement unit, time range, and whether data is measured, anonymized, or illustrative. |
| Research narrative | Alternate infrastructure scenes with actual analytical artifacts: capacity traces, workload classifications, event timelines, or agreement-evidence coverage, where available. | Use real available evidence; if only sample data exists, label it **“Illustrative research example—not operational results.”** |
| Offer section | Use restrained icons or small artifact previews; keep every price and scope line on a consistent solid background. | Do not invent precise metrics, savings, customer logos, or chart results to make the cards appear validated. |
| Chart presentation | Retain axes, units, legends, thresholds, and accessible text summaries. Show uncertainty and missing coverage when relevant. | Animation must not change the apparent values, conceal unfavorable intervals, or suggest precision absent from the data. |

## 5. Visible GSAP motion—without tilting cards

These are **proposed motion specifications**, not observed behaviors on the five reference pages. GSAP’s official `matchMedia()` supports viewport and reduced-motion conditions, with automatic reversion of animations and ScrollTriggers when conditions change. [web:32]

| Interaction | Proposed visible behavior | Guardrail |
|---|---|---|
| Hero entrance | Reveal headline and evidence panel over **600–800ms**, using opacity and **24–32px vertical translation**. | No spinning text, perspective distortion, or prolonged loading sequence. |
| Infrastructure scroll | Move the image within a clipped frame by **24–40px** over a section’s scroll progression. Keep foreground text stationary. | No scroll hijacking or pinned pricing section. Disable parallax for reduced motion. |
| Offer-row entrance | Reveal each row once around `start: "top 85%"`; use **24px y-offset**, **500–650ms duration**, and **60–90ms stagger**. | Content must remain available if JavaScript fails. Do not replay on every small scroll reversal. |
| Card hover | Over **180–240ms**, strengthen border contrast, slightly brighten the surface, and move the CTA arrow **4px horizontally**. | Keep the **card itself stationary**: no tilt, rotation, perspective, magnetic movement, or scale. |
| Keyboard focus and touch | Give keyboard focus an equally clear border/action state. Keep touch interactions immediate and fully functional without hover. | Scope, qualifications, and actions remain permanently visible. |
| Chart entrance | Reveal a line or event markers once over **700–1,000ms**, then leave the complete chart visible. | Keep axes and labels visible throughout; avoid animated numbers that imply live measurement. |
| Motion preferences | Set up full motion only under `prefers-reduced-motion: no-preference`; provide immediate final states under reduced motion. | Use `gsap.matchMedia()` for preference/breakpoint handling and clean up animations and listeners on navigation. [web:31][web:32] |

**The intended result:** cinematic infrastructure context, credible evidence artifacts, and unmistakable interaction feedback—while the commercial interface remains calm, legible, and honest about research-stage uncertainty.

Citations:
[1] https://vercel.com/pricing
[2] https://vercel.com/docs/pricing
[3] https://linear.app/pricing
[4] https://vercel.com/docs/cli/pricing
[5] https://stripe.com/pricing?cq_net=g
[6] https://vercel.com/docs/pricing/flex-commit
[7] https://www.linear.today/pricing
[8] https://vercel.com/docs/pricing/miu
[9] https://support.stripe.com/questions/stripe-invoicing-pricing
[10] https://vercel.com/docs/plans
[11] https://support.stripe.com/questions/managed-payments-pricing
[12] https://frontdeskreview.com/software/payment-processors/stripe/
[13] https://www.g2.com/products/vercel/pricing
[14] https://digijaws.com/reviews/stripe-review/
[15] https://saaspricehub.io/questions/how-much-does-vercel-cost
[16] https://webflow.com/pricing
[17] https://ramp.com/pricing
[18] https://webflow.com/blog/updates-to-webflows-pricing-and-plans
[19] https://ramp.com/construction/pricing
[20] https://webflow.com/blog/simplified-plans-and-updated-pricing-2026
[21] https://support.ramp.com/ramp-pricing-overview
[22] https://support.ramp.com/reimbursements-pricing
[23] https://webflow.com/made-in-webflow/pricing
[24] https://eightx.co/blog/compare/how-much-does-ramp-cost
[25] https://www.auditfriendly.co/software/ramp
[26] https://kreemhunt.com/corporate-cards/ramp/
[27] https://www.stack-based.com/tools/ramp
[28] https://support.ramp.com/price-intelligence-on-ramp
[29] https://www.memberstack.com/blog/new-webflow-pricing-in-2026-what-every-plan-costs-and-how-to-choose
[30] https://www.vekteur.com/en/insights/webflow-pricing
[31] https://gsap.com/resources/a11y/
[32] https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/
[33] https://gsap.com/docs/v3/GSAP/gsap.matchMedia().md
[34] https://gsap.com/resources/getting-started/accessibility/
[35] https://gsap.com/docs/v3/GSAP/gsap.matchMediaRefresh()/
[36] https://github.com/a2rp/gsap-notes/blob/main/chapters/12-responsive-animation-with-matchmedia.md
[37] https://gsapvault.com/blog/gsap-react-usegsap-scrolltrigger
[38] https://gsap.com/docs/v3/GSAP/gsap.quickTo()/
[39] https://gsapvault.com/blog/gsap-react-usegsap-scrolltrigger.md
[40] https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.matchMedia()/
[41] https://motionspec.dev/blog/gsap-prefers-reduced-motion
[42] https://lab.good-fella.com/blog/gsap-hover-effects
[43] https://github.com/ErrickEagle/claude-skills/blob/main/skills/cinematic-gsap-lenis-motion-system/SKILL.md

