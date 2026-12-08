# AGENTS.md — THE LONG GAME Portfolio

## Read first

Before doing any work, read `DESIGN_BRIEF.md` in full. It is the source of truth for the finalized portfolio concept, content direction, visual system, sections, and project facts.

The creative direction is finalized. Your job is to audit and implement it carefully—not to replace it with a different concept.

## Working agreement

1. **Audit before editing.** On the first pass, inspect the repository and report what exists. Do not modify files until the user explicitly approves the audit and implementation plan.
2. **Do not assume the stack.** Detect the actual framework, package manager, scripts, dependencies, routes, components, deployment setup, and current Git state.
3. **Preserve working functionality.** Identify what can be reused before replacing anything.
4. **Work in phases.** Propose a plan, get approval, then implement one coherent phase at a time.
5. **Keep changes reviewable.** Avoid giant rewrites. Explain changed files and important decisions after each phase.
6. **Do not fabricate.** Never invent metrics, project results, screenshots, URLs, testimonials, contact information, dates, or personal stories.
7. **Ask when facts are missing.** Use clearly marked TODOs or ask the user instead of guessing.
8. **Do not expose secrets.** Never print, commit, or copy API keys, tokens, credentials, or private environment values.

## First task: repository audit only

When initially asked to begin, do the following and make no file changes:

- Identify the repository root and actual application root.
- Identify framework and versions, language, package manager, and lockfile.
- Inspect `package.json`, relevant configuration files, and available scripts.
- Map the current `app` / `pages` / `src` structure and important routes.
- Identify reusable components, styling conventions, assets, fonts, and current interactions.
- Identify current project content and external links.
- Inspect deployment configuration (for example, Vercel configuration) without exposing secrets.
- Check the current Git branch and working tree. Do not reset, checkout, clean, stash, or overwrite user changes.
- Run only safe, non-destructive checks that are appropriate for the repository. Do not run a deployment or destructive migration.
- Compare the current implementation against `DESIGN_BRIEF.md`.
- Identify technical risks, accessibility/performance concerns, and missing content/assets.
- Produce a phased implementation plan with scope, files likely to change, dependencies, and validation steps.

Finish by explicitly asking the user to approve the plan. **Do not edit files during this first audit.**

## Design and implementation rules after approval

### Brand

- Brand: **THE LONG GAME**
- Mark: `SP.`
- Tagline: **THINK DEEP. PLAY SMART. BUILD BIG.**
- Supporting line: “A journey of strategy, exploration & engineering.”
- The site should feel like a premium pavilion, explorer's journal, and modern engineering workspace.
- Cricket is a subtle metaphor and visual reference—not a gimmick and not a barrier to non-cricket audiences.
- Keep project names technical and recognizable. Do not force cricket puns into project titles or descriptions.

### Visual tokens

Use the following palette consistently unless the user approves a change:

- Stadium Black: `#07110C`
- Pavilion Green: `#17271C`
- Electric Lime: `#C0FF75`
- Scorecard Ivory: `#E9E8DC`
- Border Green: `#27352C`
- Muted Sage: `#9AA89B`
- Card Green: `#101A14`

Typography direction:
- Space Grotesk for display.
- Inter for body.
- JetBrains Mono for labels and data.

Audit existing font and styling setup before adding fonts or changing global styles. Avoid unnecessary weights and dependencies.

### Motion

- Balanced, purposeful motion only.
- Respect `prefers-reduced-motion`.
- Never hide essential content behind animation.
- Keep the intro skippable and provide a static/reduced-motion equivalent.
- Prefer CSS/SVG for simple geometry.
- Use Motion for React only if compatible and useful.
- Add Three.js / React Three Fiber only with a clear, approved reason.

### Content and metrics

Use `DESIGN_BRIEF.md` for the current approved content baseline. Treat every metric as qualified by its stated context. In particular:
- Do not present validation accuracy as real-world/general accuracy.
- Do not convert a relative improvement into percentage points unless verified.
- Do not imply sole ownership of collaborative work.
- Do not describe AI recommendations as autonomous final access decisions unless explicitly verified.
- Do not claim the hostel portal's 70% improvement without preserving or obtaining its baseline/measurement context.
- Do not invent contact details, LinkedIn URLs, demo links, or missing project methodology.

If a fact is unclear, leave it out or mark it for confirmation.

## Preferred architecture (guidance, not a mandate)

The design brief prefers Next.js, TypeScript, Tailwind CSS, Motion for React, Lucide React, and Vercel. However, first audit the existing project. Do not migrate frameworks or replace the package manager just to match this list.

Potential component organization, adapted to the actual repository:

- Navigation: navbar and mobile menu.
- Sections: Pavilion hero, Player Profile, Journey, Playbook, Expeditions, Scoreboard, Dugout, Next Innings.
- Visuals: stadium/pitch motif, subtle grid, journey progress.
- Projects: reusable project cards and case-study layouts.
- Data: project, experience, skills, and achievement content.

Keep content data-driven where sensible. Prefer server components by default if using Next.js App Router; isolate animation and interaction into small client components.

## Quality requirements

- Responsive from small mobile screens upward.
- Semantic HTML and meaningful heading order.
- Keyboard-operable navigation and controls.
- Visible focus states.
- Sufficient text contrast.
- Useful alt text; decorative imagery should be hidden from assistive technology.
- Reduced-motion support.
- Optimized images and reserved media dimensions to avoid layout shift.
- No unnecessary client-side JavaScript.
- Working internal and external links.
- Useful page metadata, Open Graph metadata, and favicon.
- No console errors or broken routes.
- Run the repository's relevant lint, typecheck, test, and build scripts where available. Report any checks that could not be run.

## Git and safety

- Never discard or overwrite uncommitted user work.
- Do not run `git reset --hard`, `git clean`, force-push, or destructive commands.
- Do not commit or push unless the user explicitly asks.
- Do not deploy unless the user explicitly asks.
- Before editing files, inspect the working tree and avoid touching unrelated changes.
- If a requested change would require a broad migration or destructive replacement, explain the impact and ask first.

## Reporting after each approved phase

Summarize:
1. What was implemented.
2. Which files changed.
3. Important design/technical decisions.
4. Checks run and their results.
5. Known gaps or content requiring user confirmation.
6. The recommended next phase.

Do not claim a check passed unless it was actually run.
