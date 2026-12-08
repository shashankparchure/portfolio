# THE LONG GAME — Portfolio Design Brief

> **Purpose:** This document is the source of truth for the portfolio's creative direction, content, information architecture, and visual system. Read it before proposing or implementing changes.
>
> **Project status:** Creative direction is finalized. The existing repository has not yet been audited against this brief. Do not assume the current codebase structure, dependencies, routes, or deployment configuration.

---

## 1. Project identity

- **Portfolio brand:** THE LONG GAME
- **Personal identity:** Shashank Parchure
- **Brand mark:** `SP.`
- **Primary tagline:** **THINK DEEP. PLAY SMART. BUILD BIG.**
- **Supporting line:** A journey of strategy, exploration & engineering.
- **Core idea:** A portfolio about playing the long game: curiosity, preparation, strategic thinking, experimentation, resilience, and building things that matter.

The experience should feel like entering an elite cricketing institution's private pavilion that gradually opens into an explorer's journal and a modern engineering workspace.

Cricket is the underlying metaphor and visual language—not the subject of the portfolio. Visitors who know nothing about cricket should still understand the site immediately. Technical work must remain clearly named and explained; do not rename projects with cricket puns.

### Brand pillars

1. **Strategy:** Think carefully, understand the system, make deliberate decisions.
2. **Exploration:** Stay curious, experiment, learn, and take on unfamiliar problems.
3. **Engineering:** Turn ideas into robust, useful systems.
4. **The long game:** Value consistency, growth, and meaningful outcomes over short-lived spectacle.

### Personality balance

The site should feel bold, intellectual, and adventurous, while remaining approachable and credible. Avoid an overly corporate résumé aesthetic and avoid a loud, gimmicky sports-fan site.

---

## 2. Audience and goals

The primary audience includes:
- Recruiters and engineering hiring managers evaluating MLE, AI/ML, computer vision, and software engineering experience.
- Engineers and researchers interested in the implementation details of projects.
- Peers, collaborators, and people who want to understand the person behind the work.

The site should:
- Make the person's identity and technical direction clear within the first screen.
- Establish credibility through specific, verifiable work and metrics.
- Make projects easy to scan, then provide deeper technical case studies.
- Show both engineering capability and personality/leadership.
- Make it easy to access the appropriate résumé, GitHub, LinkedIn, and email.

Do not sacrifice clarity or accessibility for visual effects.

---

## 3. Visual design system

### Colour palette

| Token | Hex | Intended use |
|---|---|---|
| Stadium Black | `#07110C` | Main background |
| Pavilion Green | `#17271C` | Secondary surfaces / panels |
| Electric Lime | `#C0FF75` | Primary accent, key actions, active states |
| Scorecard Ivory | `#E9E8DC` | Main text on dark surfaces |
| Border Green | `#27352C` | Borders and separators |
| Muted Sage | `#9AA89B` | Secondary text |
| Card Green | `#101A14` | Cards and raised surfaces |

Use the lime sparingly. It should feel intentional and premium, not fluorescent decoration on every element.

Approximate visual balance:
- 65% dark backgrounds
- 20% photography and project visuals
- 10% muted greens
- 5% electric-lime accents

### Typography

Preferred type direction:
- **Space Grotesk:** display headings and hero typography.
- **Inter:** body copy and interface text.
- **JetBrains Mono:** labels, project metadata, dates, statistics, and scorecard-like details.

Use the actual font-loading approach supported by the existing project after auditing it. Avoid loading unnecessary font weights.

### Visual language

Combine these visual references:
- Cinematic cricket stadium photography for the opening and selected transitions.
- Pitch geometry, boundary lines, and field diagrams as restrained layout motifs.
- Topographic contours and expedition-journal details for the journey/storytelling sections.
- Wireframes, network nodes, data visualizations, and technical diagrams for engineering sections.
- Real project screenshots, output examples, masks, plots, and diagrams for project content.

Use authentic project visuals wherever possible. Do not fabricate screenshots, charts, benchmark results, or product interfaces.

### Avoid

- Generic AI gradients, robot heads, glowing brains, and generic circuit-board stock art.
- Excessive cricket imagery, bats/balls/wickets everywhere, or cricket terminology in every heading.
- Overly literal scoreboard UI that makes the whole site look like a game.
- Heavy 3D effects that add load but not meaning.
- Scroll hijacking, long forced intro animations, excessive parallax, and animations that obscure content.
- Fake skill percentages, invented metrics, or unsupported claims.

---

## 4. Motion and interaction

The motion should be balanced: cinematic enough to feel distinctive, restrained enough to remain fast and usable.

Suggested motion ranges (guidelines, not hard requirements):
- Hero entrance: 800–1200 ms.
- Section reveal: 500–700 ms.
- Hover feedback: 200–300 ms.
- Project reveal: 600–900 ms.
- Number count-up: 1–1.5 s, only when it adds value.
- Route/page transition: 250–400 ms.

Requirements:
- Respect `prefers-reduced-motion`.
- Keep content readable and navigable if animation is disabled or fails.
- Do not block access to the site behind an intro sequence.
- Use motion to clarify transitions and hierarchy, not as decoration everywhere.
- Prefer CSS and lightweight SVG for simple geometry.
- Use Motion for React if compatible with the existing stack.
- Use Three.js / React Three Fiber only if the audit and a concrete design need justify the extra complexity and performance cost.

### Hero visual concept

A short, skippable hybrid visual:
1. Begin in darkness.
2. Stadium lights reveal a cricket ground / pitch.
3. A restrained camera or perspective movement introduces the field.
4. Pitch markings gradually transform into a digital grid.
5. Network nodes or engineering structures emerge from the grid.
6. The person's name and core message become the focus.

This can be achieved with a combination of optimized imagery, CSS, SVG, and subtle motion. A fully interactive 3D stadium is not required. Provide a static or reduced-motion equivalent.

---

## 5. Homepage information architecture

Build one immersive, responsive homepage with eight clear chapters. The themed labels are part of the storytelling; navigation labels should remain straightforward and familiar.

### 00 — The Pavilion (hero)

**Purpose:** Immediate identity, point of view, and clear next actions.

Primary copy:
- `THINK DEEP. PLAY SMART. BUILD BIG.`
- `I'm Shashank Parchure — exploring intelligent systems, engineering ideas and the problems worth solving.`

Details:
- `INNINGS 01 · IIT JODHPUR`
- Brand mark `SP.`
- Main CTA: **Explore My Journey**
- Secondary CTA: **View Résumé**

Use the hybrid stadium-to-digital-grid visual described above. Keep the headline and identity legible throughout.

### 01 — The Player Profile (about)

**Purpose:** Explain who Shashank is beyond a list of skills.

Include:
- B.Tech in Artificial Intelligence and Data Science at IIT Jodhpur.
- An interest in intelligent systems, machine learning, computer vision, and software engineering.
- A concise personal philosophy around curiosity, strategy, learning, and execution.
- Human interests and leadership, including cricket and quizzing, where the user can provide authentic copy or imagery.

Do not invent personal anecdotes or write unsupported claims about personality. Keep the copy editable and easy to refine.

### 02 — The Journey (experience and education)

**Purpose:** Present education, professional experience, and leadership in a clear timeline.

**Education**
- Indian Institute of Technology Jodhpur
- B.Tech, Artificial Intelligence and Data Science
- 2023–present
- CGPA: 8.69/10 (as stated in the latest résumé available when this brief was prepared)

**Accenture — Summer Intern, Cybersecurity / Identity & Access Management**
- May–July 2026
- Pune
- Worked with SailPoint IdentityIQ on AI-assisted Identity Governance workflows, including support for access certification campaigns and grant/revoke recommendations.
- Worked on an LDAP-to-SailPoint IdentityIQ integration/reconciliation solution across five managed systems, using LDAP, LDIF, Java, BeanShell, and XML.
- The résumé describes workflows supporting a population of 7,500+ identities.
- Collaborated on solution proposals and client presentations and contributed to phased IAM deployment planning.

Keep claims faithful to the résumé. Do not turn “supported” or “contributed to” into sole ownership. Do not imply that AI autonomously made final access decisions unless the user confirms that.

**Leadership**
- Joint Secretary, Quiz Society, IIT Jodhpur: organized eight quizzes and managed budget allocation during 2024–25.
- Assistant Head, Tech Events, Prometeo ’25: helped organize events involving 200+ participants from 50+ colleges.

Use dates and role titles consistently. If the résumé contains a more precise title or date, prefer the résumé.

### 03 — The Playbook (skills)

**Purpose:** Make technical range scannable without fake proficiency ratings.

Suggested groups:
- **AI & Machine Learning:** Python, NumPy, Pandas, scikit-learn, PyTorch, TensorFlow.
- **Computer Vision & Deep Learning:** OpenCV, YOLO, segmentation, depth estimation, video understanding.
- **Software & Full-stack Engineering:** JavaScript, React, Next.js, Node.js, Express, MongoDB, HTML, Tailwind CSS.
- **Core Programming & Systems:** C, C++, Java, SQL, Verilog, Git, Linux, Windows.
- **Tools / Platforms:** Jupyter, Google Colab, Google Cloud, SailPoint IdentityIQ, Vivado.

This list is based on résumé information and prior project context. Before publishing, compare it with the current résumé and remove anything the user no longer wants to claim. Do not invent proficiency levels or percentages.

### 04 — The Expeditions (projects)

**Purpose:** Feature four substantial projects with authentic visuals, concise summaries, and deep technical case studies.

Each project card should contain:
- Project name and sequence number.
- A plain-language problem statement.
- A concise description of the approach.
- Tech stack.
- One carefully qualified result.
- Links to GitHub and demo, only where a real URL is available.
- A clear case-study link.

#### RoadLens — Vision-Based Pothole Severity Detection

- Approximate period: Feb–Apr 2026.
- Stack: Python, YOLOv8, DepthAnythingV2, OpenCV, machine learning.
- Work described in résumé: extracted 20 geometric/depth features from 780+ road images; modelled three severity classes; benchmarked nine classifiers on 913 validation instances.
- Reported result: 99.67% validation accuracy using all features; geometric features alone yielded 65.83%.
- A full-stack inference dashboard was deployed.

Visual ideas: road imagery, detection boxes, segmentation/region overlays if available, depth maps, feature plots, and dashboard screenshots. Do not create fake output examples.

#### Motion-Aware SAM2

- Approximate period: Feb–Mar 2026.
- Stack: PyTorch, SAM2, Kalman filtering, video object segmentation, motion modelling.
- Work described in résumé: a Kalman Filter-based, quality-gated memory module for motion-aware video object segmentation.
- Reported results: +3.6% J&F and +4.0% AUC on GOT-10k; +21% AUC on LaSOT; recovered 11 failed sequences.

Visual ideas: video frames, object masks, tracking paths, memory/quality-gating architecture. Preserve benchmark names and metric definitions; do not imply these are percentage-point improvements unless verified.

#### Linguistix — Speaker Recognition

- Stack: Python, MFCC/audio features, scikit-learn, PyTorch, Streamlit.
- Project context: speaker recognition from 2,500+ audio samples, evaluating 30+ machine-learning models.
- Reported result in prior project material: ANN + LDA achieved 100% validation and test accuracy on the described experimental split.
- The project has a public GitHub repository: https://github.com/shashankparchure/Linguistix

Important: clearly explain the dataset, split, and evaluation setup in the case study. Do not present 100% as a universal real-world accuracy claim. If the exact split or dataset limitations are not documented in the repository, state that they need to be added.

Visual ideas: waveform, spectrogram, MFCC visualizations, confusion matrix, model comparison.

#### IITJ Hostel Allocation

- Full-stack hostel allocation portal for 17 hostels and 4,500+ students, interns, and project staff.
- Features described in prior résumé material: role-based student/admin dashboards, real-time occupancy visualization, and optimized search.
- Reported improvement: 70% improvement in allocation efficiency and data accuracy. Before publishing, clarify the baseline and measurement method so the claim is not ambiguous.

Visual ideas: genuine screenshots, occupancy views, workflow diagram, architecture diagram. Never fabricate a production screenshot.

### 05 — The Scoreboard (selected outcomes)

**Purpose:** A concise evidence-led metrics section.

Potential metrics:
- **8.69/10** — CGPA (education metric).
- **99.67%** — RoadLens validation accuracy (specific experiment and feature configuration).
- **7,500+** — identities supported by IAM workflows (scope/population, not a model-performance metric).
- **4,500+** — students, interns, and project staff in the hostel allocation system's stated user population.
- **8** — quizzes organized as Quiz Society Joint Secretary.
- **200+** — participants involved in Prometeo ’25 tech events, across 50+ colleges.

Clearly label what each number measures. Do not put all numbers on equal footing as if they were comparable performance metrics. Add source/context labels and link each item to the relevant section when practical.

### 06 — The Dugout (leadership and beyond code)

**Purpose:** Humanize the portfolio.

Potential content:
- Quiz Society leadership and event organization.
- Prometeo ’25 event leadership.
- Student mentoring / campus involvement, if the user wants to include it.
- Cricket as a genuine interest and the inspiration for the site's long-game metaphor.
- A short personal note about curiosity, strategy, competition, or learning.

Do not invent hobbies, stories, or personal details. Keep this section concise and authentic.

### 07 — The Next Innings (contact)

Headline:
- `THE NEXT INNINGS IS ALWAYS THE MOST INTERESTING ONE.`

Include:
- Email address (retrieve from the current résumé or ask the user; never invent).
- GitHub: https://github.com/shashankparchure
- LinkedIn: use the real profile URL from the résumé or ask the user; never invent.
- Résumé downloads: separate MLE-oriented and SWE-oriented résumé options if the correct files are available.
- A clear invitation to connect about engineering, machine learning, computer vision, or collaboration.

---

## 6. Navigation and routes

### Main navigation

Use a compact, premium navigation:
- `SP.` logo
- Journey
- Expeditions
- Scoreboard
- About
- Contact

The navigation should use straightforward labels even though the sections have themed names. On mobile, use an accessible menu with clear open/close behaviour.

### Homepage anchors

- `/`
- `/#about`
- `/#journey`
- `/#playbook`
- `/#expeditions`
- `/#scoreboard`
- `/#dugout`

Use stable semantic IDs. Ensure in-page navigation works with keyboard and mobile.

### Project case-study routes

- `/projects/roadlens`
- `/projects/motion-aware-sam2`
- `/projects/linguistix`
- `/projects/hostel-allocation`

Each case study should cover, where evidence exists:
1. Problem and motivation.
2. Goals and constraints.
3. Data and preprocessing.
4. System architecture / pipeline.
5. Methods and implementation decisions.
6. Experiments and baselines.
7. Results, with precise metric definitions.
8. Limitations and lessons learned.
9. Screenshots / visual evidence.
10. GitHub and demo links.

Do not fill missing details with guesses. Mark content requiring user input as TODO or leave it out until verified.

---

## 7. Technical direction

Preferred direction, subject to repository audit:
- Next.js (App Router if compatible with the current codebase).
- TypeScript.
- Tailwind CSS.
- Motion for React for selected animations.
- Lucide React for icons.
- Vercel deployment, if the current project is already deployed there.

Potentially use Three.js / React Three Fiber only if justified. Do not add a library simply because it is fashionable.

### Engineering principles

- Preserve working functionality unless a deliberate replacement is approved.
- Prefer semantic, reusable components and data-driven project content.
- Keep most components server-rendered; isolate client-side state and animation to small components.
- Optimize images and avoid oversized hero media.
- Use responsive layouts and test small screens early.
- Maintain accessible colour contrast, focus states, keyboard navigation, and meaningful alt text.
- Use `next/image` where appropriate.
- Avoid layout shift; reserve dimensions for media.
- Keep SEO metadata, Open Graph metadata, and a useful favicon.
- Provide a reduced-motion experience.
- Avoid unnecessary dependencies and client-side JavaScript.
- Keep secrets and private environment variables out of the repository.
- Do not publish personal contact details unless confirmed by the user.

---

## 8. Content integrity and verification

The following are résumé/project-context facts, not permission to exaggerate:
- CGPA 8.69/10.
- Accenture IAM work involving SailPoint IdentityIQ and a stated 7,500+ identity population.
- LDAP-to-SailPoint integration across five managed systems.
- RoadLens: 20 features, 780+ road images, three severity classes, nine classifiers, 913 validation instances, 99.67% validation accuracy with all features, 65.83% using geometric features alone.
- Motion-Aware SAM2: stated benchmark improvements and 11 recovered sequences.
- Linguistix: 2,500+ samples, 30+ models, ANN+LDA 100% on the stated validation/test split.
- Hostel Allocation: 17 hostels, 4,500+ population, stated 70% improvement.
- Leadership: eight quizzes; 200+ event participants from 50+ colleges.

Before publishing, verify exact wording, dates, metric definitions, baselines, repository links, demo URLs, and whether each result is reproducible. Where details are missing, use a TODO or omit the claim rather than inventing an explanation.

---

## 9. Definition of done

The portfolio is ready for review when:
- The identity and main message are clear immediately.
- All eight chapters exist and are easy to navigate.
- The cricket metaphor is tasteful and does not reduce technical clarity.
- Projects have real visuals and accurate, useful summaries.
- Case studies explain the actual engineering work and qualify results.
- Résumé, GitHub, LinkedIn, and email links work.
- The site is responsive, accessible, and usable with reduced motion.
- Performance is good on typical mobile and desktop connections.
- SEO and social sharing metadata are present.
- No placeholder links, fabricated visuals, fake metrics, or unsupported claims remain.
