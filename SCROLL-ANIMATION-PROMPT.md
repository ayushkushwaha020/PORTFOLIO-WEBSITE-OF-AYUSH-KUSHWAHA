# Scroll-Animation Website Prompt: Multi-Project Reveal with Particle Morph Effects and Bottom Feature Strip

**Role & stance.** Act as a senior UI/UX developer and creative technical lead. Produce concrete, production-ready, cross-browser work. Preserve the author’s intent and style; do not replace it with generic motion. Keep the result concise, actionable, and creative.

## Recommendation

Build one **native-scroll, per-project reveal** in which each project owns a full section and a restrained signature scene. The shared signature is **project-specific particle reformation**:

1. Real project content remains in semantic DOM and is visible without JavaScript, WebGL, scrolling triggers, or reduced motion.
2. Decorative particles form a project-specific silhouette or motif; verified screenshots/artwork can replace generated silhouettes.
3. Cursor, touch, or an explicit keyboard trigger scatters nearby particles.
4. A spring accelerates every displaced particle back toward its unchanged original position; gravity and damping affect motion while displaced. Particles settle exactly at their original positions.
5. Scroll controls section reveals and reversible, scrub-free enhancement states; it never traps scrolling or withholds essential content.
6. Every project has **one version**, not multiple alternatives.
7. A consistent bottom strip slides in on scroll, lists features, and scrolls horizontally when items overflow.

This satisfies the scroll reveal, per-project theme/color/content, particle-morph, cursor response, gravity, return, one-version-per-project, and bottom-strip requirements without changing or dropping any core requirement. Conflicts are resolved in favor of one version per project and a consistent bottom strip on every project. Unknown facts are marked `[FILL: …]`; none are invented.

## Structured feature list

### Core

- [x] Scroll-driven reveal of a sequence of full project sections.
- [x] One distinct version per project.
- [x] Unique background color per project.
- [x] Unique accent color, typography treatment, motifs, and layout accents per project.
- [x] Project-aligned decorative elements and content.
- [x] Particle-morph formation into a project-specific shape or silhouette.
- [x] Cursor/touch scattering inside a defined radius.
- [x] Displaced particles accelerate toward unchanged original positions.
- [x] Gravity affects displaced particles; damping prevents endless oscillation.
- [x] Scatter can be triggered again after settling.
- [x] Consistent feature strip fixed at the bottom across project sections.
- [x] Strip slides in as the user scrolls.
- [x] Strip has horizontal overflow scrolling for additional items.
- [x] Same strip feature list on every project.

### Scroll choreography

- [x] Reveal eyebrow/project number first; title second; summary/tags/links last.
- [x] Small project-specific transforms; no large scroll-jacking.
- [x] Reversible states on forward and backward scrolling.
- [x] Stable scroll lengths and `ScrollTrigger.refresh()` after fonts/assets/DOM.
- [x] Scroll-spy navigation and current-project state.
- [x] Scroll progress indicator.
- [x] Anchor navigation, keyboard navigation, find-in-page, focus order, and scroll restoration preserved.
- [x] Bottom strip does not cover focus; `scroll-padding-bottom`/`scroll-margin` reserves space.

### Content

- [x] Verified project title, type, summary, technologies, source link, and live link when available.
- [x] Actual screenshot or approved generated illustration with meaningful `alt` when it conveys content.
- [x] Decorative canvas/particles use `aria-hidden="true"`.
- [x] No essential information exists only inside canvas or animation.
- [x] No invented claims, metrics, testimonials, assets, or live URLs.
- [x] `[FILL: approved screenshot or silhouette asset]` slots where artwork is absent.
- [x] `[FILL: target audience]`, `[FILL: preferred spelling]`, and other missing facts remain explicitly marked.

### Accessibility

- [x] Skip link; semantic `<main>`, `<section>`, `<article>`, headings, lists, links, and buttons.
- [x] Section headings use `aria-labelledby`; navigation uses clear names.
- [x] One logical `<h1>`; project titles use `<h2>`; visible `:focus-visible`.
- [x] Contrast ≥4.5:1 body / ≥3:1 large text and UI; check **worst frame**, not just resting frame.
- [x] Targets at least 24 px; 44 px for primary actions; adequate spacing.
- [x] `prefers-reduced-motion: reduce`: no large moves, parallax, smooth scrolling, scatter requirement, or scroll-jacking; render final content and a static motif/silhouette; keep the bottom strip available.
- [x] Non-pointer keyboard trigger for particle scattering; explicit “Reset particles” where useful.
- [x] Touch support; no hover-only information; `pointerdown`/drag scatter path.
- [x] React to `matchMedia("(prefers-reduced-motion: reduce)").matches` and live `change`.
- [x] Honor `prefers-contrast`, `forced-colors`, `Save-Data`, and `prefers-reduced-data` where supported.
- [x] No automatic motion requiring pause if a persistent idle animation is added; prefer not to add one.
- [x] Nothing flashes more than three times per second; no color-only meaning.
- [x] Test keyboard, screen reader, zoom, reflow, touch, reduced motion, no-JS, no-WebGL, slow network, and find-in-page.

### Performance

- [x] Content rendered first; nothing hidden until a trigger; no-JS fallback; LCP not dependent on canvas/animation.
- [x] Progressive enhancement and code-splitting; lazy-load particle engine only when needed after first paint/LCP.
- [x] DOM animations use only `transform` + `opacity`; no layout-property animation in scroll/particle hot paths.
- [x] Single `requestAnimationFrame`; clamped `dt`; no accumulation in scroll events; no per-scroll layout reads.
- [x] Batch layout reads/writes; `passive` listeners; no `setState` per scroll/particle frame.
- [x] Reusable renderer/particle buffer/materials; `InstancedMesh` or GPU compute where justified; no per-particle DOM.
- [x] Responsive particle caps; reduced quality on coarse pointers, small screens, Save-Data, and low-end devices.
- [x] Cap DPR at 1.5–2; stop when section/page is offscreen; stop when restored; pause when `document.hidden`.
- [x] Reuse and dispose geometries, materials, textures, render targets, observers, listeners, tweens, and `ScrollTrigger`s.
- [x] `will-change` only while animating and removed afterward; no blanket `will-change`.
- [x] No per-frame layout shift; reserve space; image dimensions; font metric matching; `ScrollTrigger.refresh()`.
- [x] Budget checks on mid-range Android and throttled mobile, 390 px and 1440 px, keyboard/touch and reduced motion.
- [x] Field + lab targets: LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms; ~60 fps; ~16.7 ms frame budget; no long tasks.
- [x] Lighthouse/axe accessibility, best practices, SEO; real-browser visual regression; no hidden test-only shortcuts.

### Browser & production robustness

- [x] Native scroll first; optional smoothing only after native scrolling and reduced-motion checks; choose one scroll driver.
- [x] Feature-detect CSS scroll-driven animations, WebGL, `ResizeObserver`, `IntersectionObserver`, and Pointer Events.
- [x] SSR-safe dynamic imports; cleanup on unmount; resize/orientation refresh; mobile viewport changes handled.
- [x] Static screenshot/silhouette fallback; readable layout when JavaScript or WebGL fails.
- [x] `robots.txt`, accurate title/description, canonical URL `[FILL: production URL]`, share metadata, `sitemap.xml`, accessible 404.
- [x] Deploy preview; verify served `robots.txt`, assets, anchors, external links, and responsive images.

## Project set — one version per project

Project descriptions and links below come from the verified repository/profile READMEs. Project screenshots and unlisted live URLs are not invented.

| # | Project | Type | Unique background | Accent / ink | Theme & project-aligned elements | Particle target | Source / live |
|---|---|---|---|---|---|---|---|
| 01 | **PR-CoPilot Agent** | AI & developer tools | `#101827` | `#7DD3FC` / `#F8FAFC` | Pull-request review; diff hunks, comments, branch nodes, severity chips, retrieval → parallel agents → structured findings → GitHub review pipeline | PR/code symbol or approved reviewer silhouette | [Source](https://github.com/ayushkushwaha020/PR-CoPilot-Agent) · [Live](https://ayu-pr-pbl.onrender.com/ui/) |
| 02 | **DX TECHIES** | AI crowd monitoring | `#071F2A` | `#5EEAD4` / `#F0FDFA` | Surveillance/drone crowd awareness; camera frames, person detection, bounding boxes, crowd density, situational awareness | Person + detection-box silhouette | [Source](https://github.com/ayushkushwaha020/DX_TECHIES) · [Live](https://ayushkushwaha020.github.io/DX_TECHIES/) |
| 03 | **StudyOS** | Student productivity | `#172554` | `#93C5FD` / `#EFF6FF` | Study dashboard; tasks, completion, local persistence, focus timer, subject progress, study shortcuts, optional AI tutor | Open book or focus-timer silhouette | [Source](https://github.com/ayushkushwaha020/study-assistant) · [Live](https://study-assistant-vert-gamma.vercel.app) |
| 04 | **OverlayAgent** (`Web-companion`) | Screen-aware AI agent | `#241331` | `#D8B4FE` / `#FAF5FF` | Browser screenshot + DOM context, natural-language task, plan, explicit confirmation, selected DOM actions, safety boundaries | Browser/companion silhouette | [Source](https://github.com/ayushkushwaha020/Web-companion); no live URL listed |
| 05 | **Timberfall** | 3D lumberjack game | `#1F3D2D` | `#D4F1A5` / `#F7FEE7` | Forest; pines, axe/chainsaw, felled logs, river log-driving, sawmill, contracts, skills, relics, characters | Pine-tree silhouette | [Source](https://github.com/ayushkushwaha020/Timberfall) · [Play](https://timberfall.onrender.com/) |
| 06 | **Scaffold-HexaBastion** | Roguelite tower defense | `#2B2118` | `#F5C56B` / `#FFFBEB` | Hex island; enemy roads, cobble causeways, pitch mire, gilded tolls, four turrets, biomes, relics, bosses, commanders | Hex bastion or Oak Ballista silhouette | [Source](https://github.com/ayushkushwaha020/Scaffold-HexaBastion); no live URL listed |
| 07 | **Deep Vein** | 3D voxel mining | `#151B24` | `#C4B5FD` / `#F5F3FF` | Cavern; voxel ore, torches, pickaxe/drill, chain blast, mine carts, magma, cave-ins, AI miner, upgrades | Crystal or miner silhouette | [Source](https://github.com/ayushkushwaha020/Deep-Vein); no live URL listed |
| 08 | **Tide & Salvage** | 3D ocean adventure | `#063C45` | `#67E8F9` / `#ECFEFF` | Ocean; salvage, buoys, oil slicks, whirlpools, vessels, recycling dock, lighthouse, coral reef, captains, drone | Coral or vessel silhouette | [Source](https://github.com/ayushkushwaha020/Tide-and-salvage) · [Play](https://tide-and-salvage.onrender.com/) |
| 09 | **Every Last Grain** (`CROP-harvester-simulator`) | Farming simulation | `#3C2A14` | `#FACC6B` / `#FFFBEB` | Cornfield; corn, sun, harvester, grain, rare crops, harvest fever, orders, contracts, upgrades, contracts-side farmstead silo | Corn-stalk silhouette | [Source](https://github.com/ayushkushwaha020/CROP-harvester-simulator) · [Play](https://crop-harvester-simulator.onrender.com/) |
| 10 | **RIFT** (`AYU.GAMES`) | Blocky browser worlds | `#111A2F` | `#A5B4FC` / `#EEF2FF` | Forest/ocean/farmland/volcanic/cyber/alpine blocks; animated biome previews, game cards, interactive studio-pass lanyard, post-game editing/export | Blocky RIFT symbol or approved logo silhouette | [Source](https://github.com/ayushkushwaha020/AYU.GAMES); `[FILL: hosted RIFT URL]` if separately deployed |

**Project 09 correction:** the repository README calls the game *Every Last Grain*; its features mention hidden relics rather than sunken relics. The table intentionally uses accurate repository terminology. Remove the duplicated “contracts, contracts-side” wording in implementation; the concrete project prompt below uses the verified feature list.

For each project, set local tokens only; never leak one project’s accent into another:

```css
.project {
  --project-background: /* unique value */;
  --project-accent: /* contrast-tested value */;
  --project-ink: /* contrast-tested value */;
  background: var(--project-background);
  color: var(--project-ink);
}
```

## Concrete paste-ready master prompt

```text
ROLE
You are a senior UI/UX developer and creative technical lead. Build a concrete, production-ready scroll-driven portfolio. Preserve the author’s intent and style. Be concise, actionable, and creative. Do not promise unsupported or hardware-specific effects; always provide fallbacks.

TARGET
Create a responsive scroll-navigable portfolio for Ayush Kushwah [FILL: preferred spelling], a B.Tech AI & Machine Learning student at Sharda University in Agra, building AI-powered tools, practical software, and interactive games. Audience: [FILL: target audience]. Goal: one polished version per project, not multiple versions.

AUTHORITY / ACCURACY
Use only supplied verified content. Do not invent facts, claims, metrics, testimonials, screenshots, live URLs, licenses, or assets. Mark missing data as [FILL: …]. Keep source/live links only when verified. Keep all existing examples verbatim; no additional examples are supplied. Name conflict in supplied materials: Ayush Kushwah vs Ayush Kushwaha; use [FILL: preferred spelling].

CORE NON-REMOVABLE REQUIREMENTS
1. Scroll reveals a sequence of projects. Each project has its own full section.
2. Each project has one version.
3. Each project has a unique background color.
4. Each project has a theme matching the project, including aligned motifs and elements.
5. Unique accent/ink tokens per project; check contrast on every frame; preserve readable hierarchy.
6. Particle-morph effect, if supported on target browsers/devices with fallbacks:
   - tiny particles form a project-specific shape, silhouette, logo, or approved motif; generated silhouettes are acceptable;
   - example of requested style: a statue made of tiny particles scatters when the cursor passes over it and rearranges; adapt the motif to each project rather than repeating one shape;
   - scattering is triggered by cursor, touch, or explicit keyboard action;
   - displaced particles accelerate toward their unchanged original positions;
   - particles respond to gravity while displaced;
   - damping, spring attraction, optional repulsion, and restoration are tuned to re-form the shape;
   - canvas/particles are decorative and aria-hidden; real DOM owns all text/links.
7. Consistent bottom strip on every project:
   - lists webpage features;
   - slides in on scroll;
   - position: fixed bottom; horizontal overflow scrolling for additional items;
   - keyboard reachable; no focus obstruction; visible overflow affordance; no content loss;
   - reduced-motion version appears immediately rather than being removed.
8. Scroll-driven reveal + per-project theming + particle morph + bottom feature strip must coexist; no requirement is replaced by another animation.

CONFLICT RESOLUTION
If conflicting requirements arise, prioritize the draft: one version per project and one consistent bottom-strip feature across all projects. Do not add unrelated features. Clearly mark ambiguous missing information. Choose native scroll over scroll-jacking and preserve usability. Reduced motion yields final content, not hidden content.

PROJECTS — SUPPLY THESE VERIFIED FACTS
[PASTE PROJECTS_JSON: for each project include id, title, repoName, type, summary, technologies, sourceUrl, optional liveUrl, screenshotUrl/localAsset, particleTarget, uniqueBackground, accent, ink, motifs, choreography, contribution, verifiedOutcomes. Do not invent optional fields.]

SITE STRUCTURE
- Skip link; header; scroll progress; navigation; hero; project track introduction if useful; ten/full project sections; contact; footer; fixed feature strip.
- Each project section: id, project number, eyebrow, title, summary, role/contribution [FILL if absent], verified outcomes [FILL if absent], technologies, source link, optional live link, screenshot/illustration with alt, decorative project motifs, particle canvas.
- Stable anchors; current-section scroll-spy; keyboard access; sensible scroll restoration; `scroll-padding-bottom`.

MOTION SYSTEM
- One ease family, duration ladder, stagger rule; transforms + opacity; purposeful choreography; no gratuitous motion.
- What moves first: project motif/background cue; title; metadata; links; then consistent strip. Stagger in reading order, total stagger ≤0.6 s; exits shorter than entrances.
- Scroll progress p ∈ [0,1] per project; pure outputs; reversible; no accumulated scroll events; absolute mapping works on reload, keyboard, backward scroll, anchors, resize.
- Suggested reveal ranges: 0–0.25 intro, 0.25–0.55 content, 0.55–1 settle; tune per project without changing content.
- Suggested particle choreography: assemble on reveal; idle stable; pointer scatter/reform independently; stop rendering at rest; no continuous offscreen work.
- Bottom strip scroll trigger after hero or first project; `transform: translateY(100%)` → `translateY(0)`; never animate height/top; horizontal scrolling uses native `overflow-x:auto`, not scroll-jacking.

PARTICLE PHYSICS
- `origin`: immutable original target position; `position`: current; `velocity`; `mass`; optional `seed`, `size`, `color`, `delay`.
- Spring attraction to origin: `aSpring = -stiffness * (position - origin) - damping * velocity`; direction is toward origin.
- Gravity: `aGravity = [0, +g, 0]` in screen-space Y-down or `[0, -g, 0]` in world-space Y-up; choose one coordinate system and keep it consistent. Gravity may pull scattered particles down; spring attraction returns them to origin; damping settles them.
- Cursor impulse on proximity within radius: radial outward scatter `impulse = normalize(position - pointer) * strength * falloff`; avoid division by zero; convert pointer to particle coordinate space.
- Total `acceleration = aSpring + aGravity + aRepulsion/mass`; integrate with clamped `dt`, substeps if unstable, fixed timestep if deterministic; cap velocity/displacement; snap to `origin`, zero velocity at rest threshold.
- Gravity + spring must not permanently shift origin; any gravity compensation is explicit and origin remains unchanged.
- Release pointer does not reset velocity to zero; let physics settle naturally.
- Pointer leave, blur, visibility change, reduced-motion change, section change, and explicit reset handle cleanup.
- Shape targets sampled from approved SVG/silhouette/screenshot-derived masks; never scrape copyrighted artwork; provide procedural fallback.
- Render restored shape without animation when reduced motion; render screenshot/silhouette without WebGL.

TECH STACK (SUGGESTED, NOT PROMISED)
- Vite + React + TypeScript; SSR-safe if integrated into Next.js.
- GSAP 3 + ScrollTrigger; verify current package/licensing/docs before adoption; `gsap.matchMedia`; `ScrollTrigger.refresh`; cleanup.
- Three.js for shaders/particles; React Three Fiber + Drei only if React integration benefits; native Three.js is an acceptable simpler baseline.
- `InstancedMesh` for many simple particles; custom shaders; GPUComputationRenderer/WebGPU compute only after profiling; GPGPU not an MVP requirement.
- Optional GSAP SplitText only with accessibility preserved; no need for MVP.
- No Lenis/ScrollSmoother until native scroll works; never combine competing scroll drivers; verify reduced motion.
- CSS scroll-driven animations for simple independent reveals only; GSAP ScrollTrigger for pinning/3D sync.
- Vitest + Playwright + axe/Lighthouse; visual regression; performance tracing.

BOTTOM FEATURE STRIP ITEMS (CONSISTENT ON EVERY PROJECT)
- Per-project palette
- Project-specific motifs
- Scroll reveal
- Particle morph
- Cursor/touch scatter
- Gravity + return
- Original-position restoration
- Horizontal scrolling
- Keyboard access
- Reduced motion
- Responsive layout
- Performance
- Source code
- Live demo (when available)
- One version per project
[Additional accurate items may append; none are required to replace core items.]

SCROLL CHOREOGRAPHY PER PROJECT
- Introduce unique palette and motif without layout shift.
- Reveal title and verified content; do not gate reading on particles.
- Particle target appears/forms; decorative project-specific elements respond subtly.
- Scroll progress can animate project-local accents, transforms, opacity, or particle shape strength; avoid animating background color in hot path unless profiled. Set background color at section boundaries or use a shared crossfade layer.
- Leave bottom strip in place; only its initial slide-in is global.
- Reversible; correct on reload mid-page, keyboard, anchors, reverse scroll, mobile resize, reduced-motion changes.

ACCESSIBILITY & REDUCED MOTION
- WCAG-aligned semantics, names, focus, contrast, target size, keyboard, screen reader, no flashing, no scroll traps.
- `prefers-reduced-motion`: instant reveals; no particle simulation requirement; static project silhouette/screenshot; no smooth scrolling; no large transforms; no scatter requirement; bottom strip immediately in place; preserve horizontal native scrolling.
- Explicit keyboard scatter + reset; non-essential pointer enhancement only.
- Canvas aria-hidden; DOM alternative; meaningful screenshots have accurate alt; decorative motifs have empty alt/aria-hidden.
- Focus indicators remain visible above fixed strip; section headings scroll clear; no animation ends by moving focus.
- Test at 390 px + 1440 px, 200% zoom, keyboard, touch, screen reader, reduced motion, no-JS, no-WebGL, no-CDN, slow network, print.

PERFORMANCE
- Visible-by-default; progressive enhancement; render LCP in HTML/CSS; no hero-from-zero; lazy-load heavy 3D after LCP; pause/stop offscreen; dispose; cap DPR; responsive particle counts; no layout thrash; no per-particle DOM.
- Only transform/opacity for DOM; no top/left/width/height/margin/padding/border/filter animation in hot paths.
- Single rAF; absolute scroll progress; `passive` listeners; no scroll-handler layout reads; batched reads/writes; `will-change` sparingly; `contain`; `content-visibility` where safe.
- Budget: LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms; 60 fps target; test mid-range Android, slow network, field data; verify memory and GPU.
- ScrollTrigger top-to-bottom; refresh after fonts/assets; remove triggers; `matchMedia.revert`; reduced-data fallbacks.

PHASES
Phase 0 — Content + foundations + name/asset verification + reduced-motion/no-JS baseline.
Phase 1 — Native scroll skeleton; one section per project; unique palette/theme; scroll reveal; bottom strip; horizontal overflow; nav.
Phase 2 — Particle engine; project targets; scatter; gravity; spring return; damping; restoration; keyboard/touch; responsive tuning.
Phase 3 — Project-specific motifs/choreography; screenshots; mobile; performance; accessibility; browser QA.
Phase 4 — Reduced-motion + fallbacks; visual regression; Lighthouse/axe; real-device testing; deploy + metadata + final content review.

EXECUTION CHECKLIST
- [ ] Define project structure and scroll-reveal sequencing.
- [ ] Assign unique background color and theme per project.
- [ ] Assign accent/ink tokens per project and test contrast on worst frame.
- [ ] Add project-specific motifs/elements and verified content.
- [ ] Generate one particle-morph version per project.
- [ ] Prototype particle formation, cursor/touch scatter, gravity, attraction to original positions, damping, restoration, and reset.
- [ ] Provide keyboard + touch equivalents and static fallbacks.
- [ ] Implement bottom feature strip: slide in on scroll; horizontal scrolling; consistent items; accessibility.
- [ ] Ensure accessibility: keyboard navigation, ARIA labels, focus, contrast, reduced motion, no scroll-jacking.
- [ ] Outline performance optimizations: requestAnimationFrame, offscreen rendering, GPU-accelerated transforms, particle caps, cleanup.
- [ ] Provide phased implementation plan: MVP → enhancements.
- [ ] Provide concrete per-project prompts with [FILL: …] placeholders only for missing data.
- [ ] Preserve all core requirements; resolve conflicts as one version per project + consistent bottom strip.
```

## Concrete per-project prompts

Each block below is complete for one version. Replace only `[FILL: …]` items; do not create a second version of any project. The shared particle/accessibility/performance clauses above apply to every project. Insert the applicable **Project** row above into `PROJECTS_JSON`, or paste one of these focused prompts.

### 01. PR-CoPilot Agent — one version

```text
Create scroll-driven portfolio section 01, PR-CoPilot Agent, using source https://github.com/ayushkushwaha020/PR-CoPilot-Agent and live https://ayu-pr-pbl.onrender.com/ui/.
Summary: AI-assisted pull-request review exploring smarter developer workflows; repository retrieval; parallel Security / Quality & Performance / Architecture agents; structured findings; GitHub review; history. Technologies shown: Python, FastAPI, GitHub, LlamaIndex, LangChain, Gemini, ChromaDB. Verified description says Gemini is configurable; do not claim another model. Contribution/outcome: [FILL: personal contribution and verified measured result if available].
Theme: code review constellation. Background #101827; accent #7DD3FC; ink #F8FAFC. Motifs: diff hunks, inline comments, branch nodes, severity chips, retrieval → agents → findings → review pipeline. Particle target: PR/code symbol; use [FILL: approved screenshot or silhouette asset] if available. Screenshot alt: [FILL: accurate screenshot description].
Choreography: reveal “PR-CoPilot Agent”; reveal AI & Developer Tools eyebrow; summary; technologies; source/live links; particle symbol reforms; pipeline nodes brighten in reading order. No invented review speed, accuracy, user count, or benchmark. Include consistent bottom feature strip. One version only. Apply shared requirements.
```

### 02. DX TECHIES — one version

```text
Create scroll-driven portfolio section 02, DX TECHIES, source https://github.com/ayushkushwaha020/DX_TECHIES, live https://ayushkushwaha020.github.io/DX_TECHIES/.
Summary: AI-powered crowd monitoring; surveillance/drone inputs; AI-assisted person detection; crowd conditions; situational awareness. Verified repo details: TensorFlow.js, COCO-SSD, computer vision; Smart India Hackathon (SIH) Ideas; 500-idea pool; SIH idea ID SIH26187. Contribution: [FILL: personal contribution if not verified]. Outcome: [FILL: verified measured outcome if available].
Theme: crowd grid. Background #071F2A; accent #5EEAD4; ink #F0FDFA. Motifs: camera frame, person silhouettes, detection boxes, density cells, alert pulse; decorative detection boxes must not imply a real live feed. Particle target: person + bounding-box silhouette; [FILL: approved screenshot or silhouette asset].
Choreography: reveal title; crowd silhouettes; detection boxes; summary; technologies; repository/live links; preserve privacy/safety wording if added; no claim of production accuracy. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 03. StudyOS — one version

```text
Create scroll-driven portfolio section 03, StudyOS (repo study-assistant), source https://github.com/ayushkushwaha020/study-assistant, live https://study-assistant-vert-gamma.vercel.app.
Summary: responsive AI study-assistant dashboard; tasks add/complete/remove; local persistence; focus timer pause/resume/reset; subject progress; study shortcuts; optional server-side AI tutoring; optional Supabase accounts/cloud sync foundations; Next.js App Router, React, TypeScript, Lucide; clear no-key behavior for planner/focus tools. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified measured outcome if available].
Theme: focused study. Background #172554; accent #93C5FD; ink #EFF6FF. Motifs: task checklist, timer ring, book, subject cards, progress; show optional features accurately, not as already configured. Particle target: open book; [FILL: approved silhouette or screenshot asset].
Choreography: reveal “StudyOS — AI Study Assistant”; tasks; timer; progress; optional AI; source/live. Avoid claiming AI keys, cloud sync, or cloud persistence are active. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 04. OverlayAgent (`Web-companion`) — one version

```text
Create scroll-driven portfolio section 04, OverlayAgent / repo Web-companion, source https://github.com/ayushkushwaha020/Web-companion. No live URL is listed; use [FILL: hosted demo URL] only if verified. Do not turn local setup instructions into a live link.
Summary: screen-aware AI agent overlay; screenshot + DOM context; natural-language intent; plan; explicit confirmation; selected web-task actions; Chrome Extension Manifest V3 + React; FastAPI backend; documented Gemini integration; safety clauses include no auto-submit, no screenshot storage in that README, sanitized/null-stripped/capped injected values, respect site terms; verify current implementation before repeating safety claims. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: instrumented browser. Background #241331; accent #D8B4FE; ink #FAF5FF. Motifs: screenshot frame, DOM tree, cursor, plan steps, confirmation checkpoint. Particle target: browser/companion silhouette. [FILL: approved asset].
Choreography: screenshot + DOM → intent → plan → confirm → execute → done; reveal verified safety controls; reveal source; avoid promising unrestricted browser automation. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 05. Timberfall — one version

```text
Create scroll-driven portfolio section 05, Timberfall, source https://github.com/ayushkushwaha020/Timberfall, play https://timberfall.onrender.com/.
Summary: 3D Lumberjack, Domino Tree-Felling & River Log-Driving browser game; Three.js, React, TypeScript, Tailwind CSS. Accurate features include upgradeable domino fall; felled pines; falling hazards; log hauling; sawmill delivery; river toss; golden/amber/ironwood trees; bear; logjams; contracts; sawmill upgrades; four characters; tools; beaver crew; ridges; skills; relics. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: towering forest. Background #1F3D2D; accent #D4F1A5; ink #F7FEE7. Motifs: pines, axe/chainsaw, logs, river rapids, sawmill lodge. Particle target: pine-tree silhouette; optional approved lumberjack silhouette; [FILL: approved asset].
Choreography: reveal title; forest motifs; concise summary; gameplay tags; source + Play. No invented review awards or performance metrics. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 06. Scaffold-HexaBastion — one version

```text
Create scroll-driven portfolio section 06, Scaffold-HexaBastion (README title HexaBastion), source https://github.com/ayushkushwaha020/Scaffold-HexaBastion. No live URL listed; [FILL: hosted URL] only if verified.
Summary: 3D blocky roguelite hex-tile tower-defense browser game; Three.js, React, TypeScript, Tailwind CSS. Features: build island and enemy roads; cobble causeways; pitch mire; gilded tolls; biome synergies; Oak Ballista, Magma Mortar, Frost Obelisk, Prism Spire; tiers; relics; Dread Monolith; contracts; orbital strikes; commanders. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: hex kingdom. Background #2B2118; accent #F5C56B; ink #FFFBEB. Motifs: hex grid, enemy road, turrets, relics, bastion. Particle target: hex bastion or Oak Ballista silhouette. [FILL: approved asset].
Choreography: hex tiles assemble; road cuts; turrets reveal; title/summary/technology/source. Keep no-WebGL fallback. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 07. Deep Vein — one version

```text
Create scroll-driven portfolio section 07, Deep Vein, source https://github.com/ayushkushwaha020/Deep-Vein. No live URL listed; [FILL: hosted URL] only if verified.
Summary: 3D Minecraft-style quarry-mining, chain-blast, adaptive-AI cavern browser game; Three.js, React, TypeScript, Tailwind CSS; voxel ore; chain blast; cave-ins; magma geysers; smelting; mine-cart rails; adaptive director; optional autonomous AI miner; pickaxes/drills; upgrades; cavern depths. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result]. Do not call it a complete Minecraft clone; verified README says Minecraft-style/Minecraft voxel graphics.
Theme: crystal cavern. Background #151B24; accent #C4B5FD; ink #F5F3FF. Motifs: voxel blocks, ore, torch, pickaxe, crystal, mine cart, magma. Particle target: crystal silhouette. [FILL: approved asset].
Choreography: ore blocks assemble; chain-blast echoes; title; summary; technology; source. No claim that AI “continuously learns” beyond verified AdaptiveDirector description; avoid overclaim. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 08. Tide & Salvage — one version

```text
Create scroll-driven portfolio section 08, Tide & Salvage, source https://github.com/ayushkushwaha020/Tide-and-salvage, play https://tide-and-salvage.onrender.com/.
Summary: 3D ocean-skimming and coral-reef restoration browser game; Three.js, React, TypeScript, Tailwind CSS; salvage; hazards; vessels; upgrades; progression; reef restoration; recycling dock; harbor lighthouse; maritime contracts; fever; autonomous drone; desktop/mobile. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: reef recovery. Background #063C45; accent #67E8F9; ink #ECFEFF. Motifs: waves, salvage, buoys, coral, reef fish, vessel, lighthouse. Particle target: coral silhouette; optional vessel. [FILL: approved asset].
Choreography: water tiles ripple; salvage particles reform into coral; reveal title; summary; technology; source + Play. No fabricated environmental impact claims. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 09. Every Last Grain (`CROP-harvester-simulator`) — one version

```text
Create scroll-driven portfolio section 09, Every Last Grain / repo CROP-harvester-simulator, source https://github.com/ayushkushwaha020/CROP-harvester-simulator, play https://crop-harvester-simulator.onrender.com/.
Summary: 3D cornfield harvesting and farm-progression browser game; Three.js, React, TypeScript, Tailwind CSS. Features: twenty concentric cornfield levels; rare Starlight Sun-Corn; Crimson Turbo Maize; Harvest Fever; grain orders; crow flocks; harvester upgrades; bag capacity; swath; boots; autonomous delivery robot; farmstead silo; brick grain dryer; high-lift auger; co-op truck; skills; hidden relics; desktop/mobile. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: golden harvest. Background #3C2A14; accent #FACC6B; ink #FFFBEB. Motifs: corn stalks, sun, harvester, grain, orders, silo. Particle target: corn-stalk silhouette. [FILL: approved asset].
Choreography: cornfield scrolls in; corn particles re-form; reveal title; concise verified features; source + Play. No sunken relics; verified term is hidden relics. Include consistent bottom strip. One version only. Apply shared requirements.
```

### 10. RIFT (`AYU.GAMES`) — one version

```text
Create scroll-driven portfolio section 10, RIFT — Blocky Browser Worlds / repo AYU.GAMES, source https://github.com/ayushkushwaha020/AYU.GAMES. Hosted RIFT URL: [FILL: hosted URL]; do not substitute Timberfall, Tide & Salvage, or Every Last Grain URLs as the RIFT URL. Those three are live games featured inside RIFT, not proof RIFT itself is deployed.
Summary: “Three worlds. Your next adventure.” Games hub. Live games featured in repo: Timberfall (forest/lumberjack), Tide & Salvage (ocean/cleanup), Crop Harvester Simulator / Every Last Grain (farmland/simulator). Features: procedural animated HTML5 Canvas dioramas; forest/ocean/farmland/volcanic/cyber/alpine; uploaded custom artwork; interactive physics lanyard studio pass that can grab, drag, throw, swing, tilt, double-click flip; post-game studio add/edit/remove worlds; localStorage; upload/compress or link cover art; export updated games data as JSON/TS for publishing; SEO/Render blueprint. Contribution: [FILL: personal contribution]. Outcome: [FILL: verified result].
Theme: blocky multiverse. Background #111A2F; accent #A5B4FC; ink #EEF2FF. Motifs: blocky biomes, game cards, RIFT lanyard, building blocks. Particle target: blocky RIFT symbol or approved logo; [FILL: approved asset].
Choreography: six biome blocks reveal; game-card motifs; RIFT symbol reforms; title; featured worlds; source. If including links to Timberfall/Tide/Every Last Grain, use their separate verified URLs but keep them clearly nested under RIFT. Include consistent bottom strip. One version only. Apply shared requirements.
```

## Suggested architecture

```text
src/
  app/ or pages/                 SSR-safe shell, semantic content, metadata
  components/
    ScrollProject.tsx             one reusable shell; unique tokens/content per project
    ParticleMorph.tsx             lazy-loaded decorative canvas; reduced-motion + no-WebGL fallback
    BottomFeatureStrip.tsx       shared fixed horizontal strip
    ScrollProgress.tsx
    ProjectNav.tsx
  motion/
    createScrollTimeline.ts      ScrollTrigger setup + cleanup; top-to-bottom; refresh
    particleSystem.ts             simulation independent of React; renderer; dispose
    particleTargets.ts            sample approved SVG/silhouette → origin points
    pointer.ts                    coordinate conversion; cursor/touch; keyboard trigger
  content/
    projects.ts                   verified content; no placeholder facts published
    features.ts                   shared bottom-strip items
  styles/
    tokens.css                    shared motion/ease; per-project scoped tokens
public/
  assets/projects/                approved screenshots/silhouettes
  robots.txt
```

**Content first.** Render final readable sections and static previews. Initialize scroll + particle enhancement only in browser after first paint. Avoid hiding content in initial HTML. Keep source/live links normal anchors.

**Scroll implementation.** Map absolute section progress to pure outputs. Register triggers top-to-bottom. Use `scrub` only for reversible reveals; `pin` only if truly needed and never nested; avoid snap. Preserve native scroll. `ScrollTrigger.refresh()` after `document.fonts.ready`, image dimensions, DOM insertion, lazy loading, viewport changes. Kill triggers; `matchMedia.revert`; cancel rAF; remove listeners on cleanup.

**Particle implementation.** Keep `origin` immutable. Renderer reads `position`; scroll reveal must not redefine `origin`. Reuse shape targets per project. Only render active/nearby section. Cap counts. Particle formation can crossfade with static artwork. Decorative motion must never be required to read/use project. Respond to reduced-motion changes immediately and render final state.

**Responsive strategy.** Recompute targets after resize; reduce counts; simplify motifs; keep content order; test touch; keep bottom strip within safe-area insets; don’t let horizontal strip scrolling conflict with page scrolling; `overscroll-behavior-inline` rather than blocking.

## Suggested motion tokens

```css
:root {
  --ease-out: cubic-bezier(.215, .61, .355, 1);
  --ease-in-out: cubic-bezier(.45, 0, .55, 1);
  --duration-hover: 180ms;
  --duration-small: 300ms;
  --duration-reveal: 800ms;
  --duration-max-reveal: 1200ms;
  --stagger-step: 50ms;
  --stagger-total-max: 600ms;
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-hover: 0ms; --duration-small: 0ms; --duration-reveal: 0ms; }
}
```

Use `ease: "none"` for any true scrubbed timeline; do not apply timed easing twice. Motion must not depend on exact wall-clock animation completion for content access.

## Additional ideas — clearly beneficial, still scoped

1. **Project-specific micro-story:** one small reversible motif per project, generated in its own theme; no extra project version.
2. **Palette transitions:** change scoped accent variables; crossfade only a dedicated background layer if contrast is checked on worst frames.
3. **Particle shape previews:** in dev only, tune stiffness, damping, gravity, scatter radius/impulse, particle size/count; ship production values.
4. **Shape variety:** form a silhouette on reveal, then scatter/reform on cursor; project logo, icon, screenshot-derived mask, or approved statue-style silhouette; never copy protected artwork.
5. **Interactive keyboard controls:** “Scatter” and “Reset” buttons; optional arrow-key force adjustment in a dev playground, not required user-facing complexity.
6. **Scroll + cursor combination:** scroll sets reveal; pointer independently scatters; restoration remains spring-based.
7. **Accessible navigation:** section number/title in sticky nav; current project announced politely only on explicit navigation, not every scroll frame.
8. **Bottom strip polish:** fade/peek edges, horizontal scroll snapping (`proximity`), scroll buttons in addition to native scrolling, progress dots, `aria-label`; preserve horizontal content and keyboard access.
9. **Progressive assets:** poster/screenshot first; particles replace or augment it only after loaded; `srcset`, responsive sizes, correct `alt`.
10. **View Transitions:** optional accurately named shared-element transitions for project links; reduced-motion instant; preserve scroll/focus; feature-detect.
11. **SplitText:** optional title character/word reveal only if it preserves original accessible text; reduced-motion static.
12. **Project case studies:** one scroll version per project linking to a separate case-study page; don’t create duplicate versions of the same project section.
13. **Opt-in sound:** never autoplay; one toggle; no sound-only information; honor reduced motion/sound; not part of MVP.
14. **Theme preferences:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors`; per-project identity remains intact.

## Phased implementation outline

### Phase 0 — Verify + foundation

1. Resolve `[FILL: preferred spelling]`, `[FILL: target audience]`, `[FILL: production URL]`, name/location, project contribution, verified outcomes, screenshots/silhouettes, contact.
2. Confirm ten project titles, summaries, technologies, source/live links, accurate alts, permission to use artwork.
3. Write no-JS semantic HTML and readable responsive layout; add robots/metadata; reserve space.
4. Define shared motion tokens + per-project tokens; test contrast; create reduced-motion and static fallbacks.
5. Choose stack/version/licenses; check browser support; set performance/accessibility test plan.

### Phase 1 — MVP scroll + theme + strip

1. Build reusable `ScrollProject`; create ten sections, one per project; insert verified content + generated decorative motifs.
2. Unique background + accent/ink + project theme per project; no shared accental contamination.
3. Native scroll; reveal title/content; reversible scroll trigger; scroll-spy + progress; anchors; refresh; cleanup.
4. Shared fixed bottom strip; slide in; horizontal overflow; feature list; keyboard; safe-area; scroll padding.
5. Mobile + keyboard + no-JS + reduced-motion + visible-by-default checks.

### Phase 2 — Particle-morph core

1. Create `origin`-based particle data; generate responsive project targets; renderer; reusable buffer/material.
2. Implement spring attraction, gravity, damping, clamped integration, velocity/position limits, restoration snap.
3. Implement cursor scatter with radius/falloff/strength; pointer conversion; release; re-scatter after settling; reset.
4. Add touch + explicit keyboard trigger; optional short audio-free haptic only if supported and requested; don’t require it.
5. Add offscreen/hidden stopping, active-section rendering, responsive counts, DPR cap, memory disposal.
6. Render project-specific particle target; static fallback; reduced-motion final state.

### Phase 3 — Per-project craft + verification

1. Add accurate project motifs + choreography; choose approved artwork or procedural target; align colors with project without sacrificing contrast.
2. Tune shared easing + per-project accent, not divergent physics per project unless content requires it.
3. Verify forward/backward scroll, reverse, reload mid-page, keyboard, find-in-page, anchors, scroll restoration, focus, resize/orientation, zoom.
4. Run axe + Lighthouse; test no-JS, no-WebGL, reduced motion, forced colors, slow network, Save-Data, touch, screen reader, mobile + desktop.
5. Profile CPU, GPU, memory, frame pacing, layout shifts, interactions on mid-range Android + desktop; compare native reduced baseline; fix regressions.

### Phase 4 — Publish enhancements

1. Verify all external/source/live URLs, robots + sitemap + canonical + share metadata + accurate titles/descriptions; print check.
2. Verify served files + robots over HTTP; deploy preview; test production; verify content accuracy + name + contact.
3. Add optional case studies, View Transitions, richer generated shapes, scroll-linked shader accents, or opt-in sound only after MVP gates pass; avoid unrelated scope.

## Final validation checklist

- [ ] Requirements preserved: scroll reveal; one full section per project; one version per project; unique background + theme + project-aligned elements; particle morph; scatter on cursor; acceleration toward original positions; gravity; restoration; bottom strip slides in; horizontal scrolling; consistent strip on all projects.
- [ ] Every project has concrete content + source + optional verified live + approved artwork + unique colors + prompt.
- [ ] No requirement silently dropped because of conflicts; conflict resolution applied.
- [ ] No unsupported promises; `[FILL: …]` used for missing details; no invented claims.
- [ ] Content visible without JS/WebGL/scroll; reduced motion complete; keyboard + touch complete; no scroll-jacking; contrast + focus checked.
- [ ] Performance + cleanup + responsive + real-browser + production checks complete.
- [ ] Additional ideas are scoped and clearly marked as optional enhancements.
