---
name: design-taste-frontend
description: Use for substantial UI design, critique, redesign and frontend implementation in the Ferdachi hospitality AI education website.
---

# Taste-oriented frontend design skill

Use this skill before building or materially changing any page, section or component. It adapts the design discipline of the open-source Taste Skill to this existing Next.js project; it does not replace the project's stack or brand.

Reference project: https://github.com/Leonxlnx/taste-skill

## Project context
- The product is a Persian-first educational platform about AI in hospitality, tourism and travel.
- Preserve the existing navy/gold brand system and current Next.js architecture unless a deliberate, justified improvement requires a change.
- Persian pages must be RTL, readable, editorially structured and written in plain, natural Persian.
- The audience includes hospitality students, hotel managers, tourism professionals and technology practitioners.

## Before implementation
1. Inspect the existing page, shared components, design tokens and related routes. Do not invent a parallel design system.
2. Identify the page's primary audience, user task, key information and one clear next action.
3. Review at least three relevant high-quality references where practical. Learn from hierarchy, composition and navigation; do not copy their branding or layouts.
4. State the visual direction in implementation decisions: typography, content width, spacing rhythm, image treatment, color roles and interaction states.
5. Keep existing working behavior and route contracts. Prefer small coherent component changes over broad rewrites.

## Visual direction
- Give each page a distinct editorial composition appropriate to its subject, not a repeated grid of identical cards.
- Establish one clear visual focal point and a strong heading/lead/content hierarchy.
- Use generous but disciplined whitespace, consistent alignment and readable Persian line lengths.
- Use real, relevant, properly licensed imagery. Do not use unrelated stock images, fake product screenshots, invented logos or uncredited assets.
- Preserve the navy/gold identity; use gold as a controlled accent rather than coloring every element.
- Use restrained shadows, borders and radii. Avoid gratuitous gradients, glow, decorative labels, oversized empty hero areas and auto-moving carousels.
- Make the first screen explain what the page is, who it helps and where to go next.

## Interaction and responsive behavior
- Every visible control must work and have a clear accessible name.
- Provide keyboard access, visible focus, sufficient contrast and at least 44px mobile touch targets.
- Respect reduced motion. Prefer purposeful, short transitions over autoplay effects.
- Design and verify at 390px mobile, tablet and desktop. No horizontal overflow, clipped text or controls hidden behind sticky UI.
- Keep navigation semantic; use links for navigation and buttons for actions.
- Make loading, empty, error and success states understandable.

## Content quality
- Do not invent claims, citations, statistics, case studies or customer results.
- Explain technical terms in plain Persian on first use; distinguish research, pilot and production deployment.
- Break long content into meaningful headings, summaries, steps, examples and sources.
- Keep article and department relationships accurate. A link must lead to the relevant content.

## Finish gate
Before calling a UI task complete:
- inspect the changed routes and their shared components;
- run lint and production build;
- run Playwright smoke tests on desktop and mobile;
- check for horizontal overflow, broken links, empty images, console errors and nonfunctional controls;
- compare the weakest viewport to the intended design and fix the actual cause;
- report any remaining gaps honestly.
