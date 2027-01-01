# Repository UI Engineering Standards

Use `.agents/skills/design-taste-frontend/SKILL.md` and `.agents/skills/web-interface-guidelines/SKILL.md` for every substantial UI change and review. Treat the rules below as acceptance criteria, not optional inspiration.

## Accessibility and interaction
- Full keyboard support; visible, unobscured `:focus-visible` indicators; preserve logical focus order.
- Use semantic links, buttons, labels, headings and landmarks. Never use clickable divs for navigation.
- Icon-only controls require descriptive accessible names. Decorative icons must be hidden from assistive technology.
- Touch targets should be at least 44×44 CSS px on mobile. Inputs must use a font size of at least 16px on mobile.
- Forms need associated labels, meaningful autocomplete/name/type attributes, inline errors and clear loading/success/failure states. Never block paste.
- Respect `prefers-reduced-motion`; avoid layout animation and unnecessary autoplay.

## Responsive layout
- Check 390px mobile, tablet, laptop and wide desktop. Prevent horizontal overflow and respect safe-area insets.
- Use CSS grid/flexbox instead of JavaScript layout measurement where possible.
- Keep readable line lengths, consistent spacing tokens and clear typographic hierarchy.
- Provide explicit image dimensions/aspect ratios to prevent layout shift; lazy-load below-the-fold media.

## Content and visual quality
- Keep the visual system coherent: consistent spacing, radii, typography, color roles and component states.
- Prefer restrained, purposeful composition over generic card grids, decorative gradients and gratuitous animation.
- Use accurate Persian copy, right-to-left layout and correct locale formatting wherever the interface is Persian.
- Do not invent product capabilities, statistics, testimonials, customer logos or outcomes.
- Preserve real brand marks and credit third-party imagery. Verify licensing before production use.

## Performance and robustness
- Avoid unnecessary dependencies and client-side JavaScript.
- Handle loading, empty, error and long-content states.
- Avoid cumulative layout shift; optimize images and fonts; keep interactions responsive.
- Do not hide defects with arbitrary overflow clipping.

## Required verification
- Run lint and production build after code changes.
- Run Playwright E2E smoke tests for the homepage and critical routes.
- Check desktop and mobile layouts; investigate console errors, failed requests, broken links and overflow.
- Do not claim production success until the deployment is READY and the live domain has been checked.
- All project changes and production deployments must target branch `mail` only. Never commit to, merge into, or deploy from `main` unless the owner explicitly changes this rule.

## Reference sources
- Vercel Web Interface Guidelines: https://github.com/vercel-labs/web-interface-guidelines
- Taste Skill: https://github.com/Leonxlnx/taste-skill
- Awesome Design: https://github.com/gztchan/awesome-design
- Playwright: https://playwright.dev/

## Fardachi mission and non-negotiable content gate
- The only primary mission is teaching evidence-based, practical AI applications in hospitality, hotels, restaurants, travel and tourism. General AI content is allowed only when it directly enables one of those applications.
- Never invent a course, method, use case, case study, result, citation, deployment, statistic, image or product capability. If evidence is unavailable, state that clearly or do not publish.
- Before adding any topic, verify an academic/scientific or authoritative technical foundation, then separately verify whether and where it has been discussed, researched, piloted or deployed. Label the evidence level precisely; a vendor announcement is not independent proof of operational success.
- Every tutorial must start at zero and provide reproducible, numbered steps, exact UI navigation where applicable, required tools/accounts/data, copyable example inputs, expected outputs, hospitality-specific examples, human review, failure handling, KPIs, risks and primary references.
- Link specialist terms to the site's glossary or canonical explainer on first meaningful use. Verify every internal and external destination before publishing.
- Use relevant, licensed, credited photos, diagrams, interface captures and documented demo videos. Never depict generated/stock media as proof of a real deployment.
- Apply BRAND_BOOK.md and DESIGN_SYSTEM.md consistently. The site should feel calm and welcoming: simple navigation, short clear copy, readable typography, generous spacing, accessible controls, and excellent mobile and desktop behavior.
- Discussion belongs to the specific article/lesson/project. Public submissions must be moderated, escaped, validated server-side, rate-limited and protected against spam; only approved comments are public. Never expose admin credentials or pending content.
- For every substantial content or UI change, verify the live links, images, responsive layout, accessibility, performance and relevant security controls.
- Detailed editorial acceptance criteria: SEO_EDITORIAL_POLICY.md sections 11–15.


## Persistent project workflow and canonical design
- The sole active visual system is the current light Fardachi design documented in `DESIGN_SYSTEM.md`. Treat the current homepage/header/footer composition as the canonical mother template; all routes reuse shared components and design tokens.
- Do not create parallel themes, alternate page templates, duplicate hero systems, or theme selectors. Do not delete content routes or functional page components merely because they are not the homepage; remove only demonstrably unused visual alternatives after reference checks.
- Before every change, record the target branch, file paths, current commit, reason, and rollback reference. After every change, append the resulting commit SHA, deployment ID/state, and verification scope to `PROJECT_OPERATING_LOG.md`.
- Keep `PROJECT_OPERATING_LOG.md` as the persistent source of truth for branch policy, canonical template, important file paths, known issues, deployment history, and next checks.
- Verify navigation links in both the primary desktop header and the mobile drawer. Utility links About and Contact must remain visible; never hide the only instance with broad CSS selectors.
- A successful build is not visual QA. Report separately what was source-checked, build-checked, live-domain-checked, and browser-interaction-tested.


## Single canonical project memory
- At the start of every task, read `PROJECT_CONTEXT.md` from branch `mail`. It is the single consolidated source of truth and embeds the project history plus snapshots of engineering, brand, design and SEO policies.
- Do not require reading multiple policy/history files just to recover project context. Open a separate specialist document only when the exact code/content area being changed requires it.
- Every material decision, rule change, deployment and QA result must be recorded in `PROJECT_CONTEXT.md` in a dated entry. Keep this master file current; secondary docs are supporting copies.
- All edits remain on branch `mail`; the zero-cost-only and simultaneous Persian/English rules in `PROJECT_CONTEXT.md` are mandatory.
