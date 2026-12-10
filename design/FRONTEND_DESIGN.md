# Frontend Design

**Version**: v4.0.0 · **Last Updated**: 2026-12-09 (v4.0.0: the front-end files are part of the plan; one build plan, no addenda; no separate pre-gate pass. See Changelog.)
**Purpose**: how the front end of a build gets designed, polished, and folded into the plan before review. Frontend Design assembles the pieces the design funnels surfaced into the real front end, polishes it with Sean through artifacts, and records every back-end need the design exposes. It is distinct from the funnel: the funnel *surfaces and ranks* directions; Frontend Design *builds* the chosen ones into one front end.
**Companions**: `~/.agents/design/DESIGN_FUNNEL.md` (surfacing and choosing the direction first), `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md` (the vocabulary handed to the phase; its technique library plus the project's signature-moves spec cover animated-marketing-site FX), `~/.agents/design/MOBILE_DESIGN.md` (phone sizing), `~/.agents/protocol/REVIEW.md` § The flow, § Phase 1b, and § The Frontend Design seam (where this lands in the build sequence).

> The trigger principle: now that writing code is cheap, build the admin/creator experience with the same care as the end-user experience — treat the client like we treat the client's customers.

---

## Where It Sits in a Build

**Everything before the gates is the plan, and the front-end files are part of it.** They're kept as files, not as text in the build plan, only because Sean reviews them by eye. Nothing is built into the product, or deployed as the product, until the review gates pass. The intended flow, in four steps (`protocol/REVIEW.md` § The flow):

  + planning happens, and the needs are drafted;
  + the front-end parts that need Sean's visual review are built first, because that detail-specific work can surface back-end needs the plan missed;
  + the finished front-end files and the plan go through review together, "planning and trying to break all code written";
  + all the code is written in planning, so the finished plan is exclusively executable, and the build orchestrator just executes it.

The steps in full:

  1. **Planning basics** (REVIEW Phase 1): goals, the Functionality & Experience Specification, the build plan's slices, and the data shapes each surface needs.
  2. **Design funnels,** when the direction is open (`DESIGN_FUNNEL.md`). Sean ranks the renders and composes picks from parts.
  3. **Frontend Design** (REVIEW Phase 1b): the picks become one real, polished front end. Sean reviews and comments on artifacts. Back-end needs surface here, as `BACKEND_NEEDS.md`.
  4. **The fold:** every back-end need is folded into the build plan, and the front-end files become the build's pinned source, recorded in the build plan's front-end section with how the front end connects to the data.
  5. **Review** (REVIEW Phases 2–4) of the whole plan, front-end files included, until it's exclusively executable. A change to an approved front-end file found here is a plan edit.
  6. **One execution orchestrator** executes the plan and tests it, following the build plan's orchestration pattern. Polish happens in step 3, while it's cheap, so there's no new design phase after the build.
  7. **The last review on the dev deployment: an everything pass.** Sean's final pass, hopefully with nothing to change, runs on the built site's dev deployment, never on an artifact. It checks design and function together: real spacing, the footer, routing, forms, media, and every flow end to end. Sean: "that final pass is barely a design pass it is liek an everything pass really cause it will be about funcitonality too". A soak there is optional when the elements were already soaked as renders. Anything he catches is a small code change in the build's files, logged in its `BUG_REPORT`. Then the production push, with his yes.

  + **Why the front end comes before the gate.** Designing the front end is the part of the flow that most often finds planning that was missing but needed. Done before the gate, those findings fold into the plan as paragraphs, and the reviewers certify a plan that already contains the real front end. Done after, they arrive as rebuilds.
  + **Why the last review runs on the dev deployment.** Design and build run in the same tool: the Frontend Design session works in Claude Code and publishes its rounds as artifacts, and the build uses the same files. So nothing forces design to end where the build begins, and the final look belongs on the real thing. Sean, 2026-12-08: "the real last design pass, though hopefully with no feedback, should always be on the dev deployement not an artifact. It could even soak that way". The dev deployment is the real site, on real hosts, routing, and media, which an artifact can only approximate.

---

## The Tools

Facts from the official sources, checked 2026-11-30. Re-check them when something behaves differently: this product moves fast.

### Starting a design from Claude Code

  + `/design <brief>` drafts UI mockups, screen flows, landing pages, or posters as artboards on one canvas, and publishes the canvas as a Claude Design artifact
    - example: `/design a settings screen for a mobile banking app`
    - needs Claude Code v2.1.265 or later and an account where the Design template is available
  + Claude can also start from the Claude Design template when asked in plain words, or publish an ordinary HTML artifact page with the artifact tools (the `claude-artifacts` MCP server: `publish_files`, `publish_version`, `edit_version`; read its `guide` before the first publish of a session)
  + A new artifact is private to its owner until shared from the page's Share control
  + Find artifacts again with `/artifacts` in Claude Code, `Ctrl+]` for the session's most recent one, or the gallery at `claude.ai/code/artifacts`
  + To update an artifact from a different session, give Claude its URL or attach it from `/artifacts`. Without that, a new session makes a new artifact.

### Reviewing and editing on claude.ai

  + Open the artifact in a desktop browser to review the artboards
  + Select an element on an artboard and change it directly. Edits save automatically. The canvas supports drag, resize, and align.
  + Comments
    - click a part of the canvas to leave an inline comment for a targeted change
    - an editor sends a thread to Claude with Send to Claude, or by mentioning `@claude` in it
    - Claude Code reads and replies to activated threads (v2.1.221 or later), and watches a published artifact for sent comments so it can reply on its own (v2.1.228 or later)
    - comments sometimes fail to reach Claude. The support article names an intermittent issue. If one is missed, paste the feedback into the session.
    - people who only have a public link can't see or add comments
  + Claude republishes to the same URL after each change, and anyone with the page open sees the update live

### Getting the design into the repo

  + Claude Code can read an artifact and save its full source to a local file
  + On the canvas, Export > Handoff to Claude Code offers "Send to local coding agent" and "Send to Claude Code Web"
  + Other exports: .zip, PDF, PPTX, Google Slides, and standalone HTML (support article). The Claude Code docs list PNG or PDF per artboard. The two sources disagree on PNG.
  + No automatic sync from a design into the repo is documented. Treat every return as a step Claude Code takes on purpose and reviews as a diff.
  + The simplest path, when the front end is plain HTML, CSS, and JS: the files are written in the repo first and published from there, so the repo is the only copy and the artifact is a view of it.

### Two forms a design can take

  + **Design canvas**: artboards Sean can edit directly. Best for layout, look, and a set of screens side by side.
  + **HTML artifact page**: one runnable page on inline mock data. Best for motion, interaction, and walking a flow. It has no routes, so a multi-screen flow becomes in-page states or tabs, and each can be linked with an anchor such as `#checkout`.

Pick by what Sean is judging. A walk through a flow usually wants the HTML page. A look being converged usually wants the canvas.

### Design systems

  + `/design-sync [name]` reads a React design system's tokens and components from the repo and publishes a Design System artifact
    - beta; needs Claude Code v2.1.329 or later, in a local session
    - the artifact is read-only after a sync: change the code, then run `/design-sync` again
    - commit `.design-sync/artifact.json`, which records the artifact's link so later syncs update the same one
  + It is documented for React components only. These projects are framework-free, so the usual anchor stays a `tokens.css` plus a `controls.html` sample sheet.
  + Claude's built-in artifact design skill looks for an existing design system before choosing its own. Record the project's tokens where it can find them: the project's `CLAUDE.md` or a theme file in the repo.
  + A Design System artifact can also be built in a claude.ai chat from uploaded brand assets, decks, or Figma files

### Limits that shape the method

These are documented for artifact pages. Assume a Design canvas behaves the same until shown otherwise.

  + **No backend**
    - an artifact is one static page; it can't serve routes or authenticate viewers
    - so every prototype runs on mock data inlined in the page
  + **External requests are allowlisted**
    - scripts load only from `cdnjs.cloudflare.com`, `cdn.jsdelivr.net` (selected paths such as `/npm/`), `unpkg.com`, `cdn.tailwindcss.com`, and `code.jquery.com`
    - typefaces load only from Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`); any other typeface is inlined as an `@font-face` data URI
    - every external image is blocked, and so are all other external scripts, stylesheets, and fonts
    - `fetch`, XHR, and WebSocket reach only the page's own origin and the Google Fonts hosts
  + **What that means here**
    - media on a project CDN such as `cdn.august.style` does not load in an artifact
    - publish media beside the page instead, through `publish_files` (each file with its served path). Confirmed 2026-11-30 for images and video; see `~/.agents/references/TOOLING.md`, "Design Review in claude.ai"
    - third-party mounted elements (Stripe Elements, Google Maps) can't load at all; draw them as labeled placeholder frames
  + **Size**: the rendered page must be 16 MiB or smaller, and embedded images are the usual cause of a failed publish
  + **Availability**
    - needs a claude.ai login (`/login`); not available with an API key, a gateway token, or cloud-provider credentials
    - not on Amazon Bedrock, Google Cloud's Agent Platform (Vertex), or Microsoft Foundry
    - not for organizations with CMEK, HIPAA, or Zero Data Retention enabled
    - off by default in the Agent SDK, the GitHub Action, and headless `-p` runs
  + **Usage**: design work counts toward the same plan limits as the rest of Claude, including Claude Code
  + **Version history is unclear**
    - the support article says "Claude Design doesn't have version history yet"; the Claude Code docs show a version picker in an artifact's share menu
    - until this is settled, don't rely on the canvas for rollback. The decided state lives in the repo: the brief, the anchor, and the front-end files.

---

## Roles

  + **The Build Plan Orchestrator owns everything around the design**
    - the data contract, the back end, the reviews, and the build
    - everything upstream of Frontend Design: design funnels, design research, the composite and spec authoring, and the contract seam
    - the fold: the line-by-line trap hunt and the disposition of every back-end need
  + **The Frontend Design session builds and polishes the front end**
    - the orchestrator writes its brief and a kickoff. It runs as a fresh Claude Code session Sean opens from that kickoff, and that session owns the comment loop with Sean for the whole phase. It may fan the building out to peer agents or a Workflow (one surface each, then an assembly step). It is never the orchestrator's own context.
    - run it as its own session, separate from back-end planning, so its context stays on UI needs and design
    - it can also continue where no repo exists: Sean in a claude.ai conversation, on mobile, or an editor on the artifact
  + **Sean curates and directs**
    - ranks funnel output, composes winners from parts, and approves the brief's picks
    - edits canvas elements directly, comments, and sends threads to Claude
    - approves the finished front end, which closes the phase
  + **The division of labor, stated plainly** (a recurring confusion)
    - Frontend Design enters only at the end of design planning, with final picks and a complete build list of all the UI needed (the brief, below)
    - it never designs from funnel specs or unpicked renders. It could open them; the sequence forbids it, because designing from undecided inputs re-opens decisions Sean already made.

### The brief is the session's whole world

Distill, never forward. The Frontend Design session never works from the build plan, schemas, or repo docs. Its context stays focused on UI needs and design.

The session can read the whole repo, so this rule is a choice, and it holds for three reasons:

  + a design session that reads the build plan drifts into back-end decisions, which is exactly what the one invariant forbids
  + the design may be iterated where no repo exists: a claude.ai conversation, the mobile apps, an editor on the artifact
  + the brief is the yardstick. Reviews and `BACKEND_NEEDS.md` measure the design against it, and that only works if the brief says everything the design was given.

So the per-surface descriptions must be self-contained: behavior, states, data fields, verbatim copy or its source text, and constraints, all distilled into the brief. If the session would have to ask or read elsewhere, the distillation failed, not the session.

  + **Name the FIXED elements per surface**
    - third-party mounted or iframe elements the design can style only through sanctioned hooks and never restructure
    - Stripe Custom Checkout's mounted elements: styled through the Appearance API variables and the surrounding page only; the element internals are untouchable
    - Google Maps embeds: framed, never restyled inside
    - none of these can load inside an artifact (see Limits), so the design draws each as a labeled placeholder frame of the right size
    - an unnamed fixed element invites a design that can't be built
  + **State the architecture line**
    - what must MATCH the project: token variable names, the vanilla no-build constraint, seam files untouched, the accessibility floor
    - where the design is FREE: internal CSS organization, markup structure, technique choices, so long as the output integrates and its PORTABLE files port clean
    - one boundary: the session builds front-end files and publishes artifacts. It does not change the back end, the data layer, or the build plan. Those changes travel as back-end needs.

### Precision goes to the seam; looseness goes to the design

This is the under-specification doctrine.

  + The brief conveys what the session needs without making it read a build plan
    - the current data flow in and out of each component or page it builds: which fields arrive, which actions leave
    - written UI and written UX per surface: how the functionality should feel and work, and which states exist (empty, error, loading, edge)
    - a state missing from the brief is a behavior gap, not a design freedom
    - that is the whole transfer
  + Then deliberately UNDER-SPEC the design
    - "exact, no guessing" applies only at the seam, the data contract, because that is the one place a late mismatch actually hurts
    - everywhere else, over-specifying wastes what the phase is for. Dictate the treatment and you've hired a rendering service, not a designer.
    - the anchor is a taste sample for the look, not a layout spec
  + The things that must be done a certain way are exactly two
    - the seam field names, line-for-line with the real API
    - the PORTABLE / SEAM / ARTIFACT-ONLY import tags, so the fold knows what is safe to bake into the plan
    - everything else is loose on purpose. Looseness here is a design decision, not a spec that ran out of time.
    - the fixed-elements inventory is a constraint list, not design direction, so it doesn't breach the doctrine
  + The prototype is a discovery tool. Plan for it; don't fight it.
    - a design built from the brief will surface needs nobody specced: a trigger, a field, a state
    - that is the superpower, not a planning failure
    - expansions beyond the brief land in `BACKEND_NEEDS.md` (surface · what the UX needs · why), where the orchestrator disposes of each in writing
  + The whole method in one line: pin the seam tight · decide the behavior and list every surface · leave the design wide open · hand over a taste sample for the look · expect the prototype to teach you the backend needs

### When to use it

  + Any build with a front end that deserves real design: a client-facing app, a management dashboard, a product from scratch, a portfolio
  + Not for a small tweak you can make directly

### The shape varies per project

Expect to re-plan it each time, not reuse it.

  + The aesthetic anchor can come from any of three paths, all producing the SAME artifact
    - the artifact is the component system (typography, palette, buttons), expressed as `tokens.css` plus a `controls.html` sample sheet
    - a design funnel, when you need IDEAS: it renders options to rank and pull pieces from
    - a human-direct session, when Sean already has the vision: he works a canvas on a few high-signal surfaces, such as a hero or one flagship page, until the system converges
    - a locked brand doc and tokens, when direction is already settled on paper
    - pick per project by how much vision exists; none is the default
  + The phase's scope can range from a few surfaces to the entire front end
  + What never varies
    - the contract seam pinned before the phase starts
    - the brief contents (below)
    - the PORTABLE / SEAM / ARTIFACT-ONLY import discipline
    - the line-by-line trap hunt at the fold
    - the back-end needs list (§ The loop)

---

## The one invariant

**The whole point, in one line: the orchestrator declares the data in and out BEFORE the front end is designed, so that Frontend Design is never doing back-end work and `BACKEND_NEEDS` only ever collects what the built front end pushes BEYOND what was declared.**

That sentence is the collaboration. Everything below implements it, and every failure of this model is the same failure: the shapes weren't declared first.

  + If a surface reaches Frontend Design without its data contract, the session invents one
    - that invented shape is a back-end decision made by the design side, discovered at the fold, and expensive to unwind
    - the session is not doing anything wrong. It cannot draw a screen without knowing what is on it.
    - a session with repo access can invent a shape that looks grounded because it read a schema nearby
  + `BACKEND_NEEDS` then stops working as designed
    - its job is the delta: what building the UI pushed into existence that planning genuinely could not foresee
    - the classic case is a temperature readout beside a change-temperature dial, obvious once drawn, invisible before
    - if half the entries are "we never told them what fields exist," the channel is absorbing our own homework, and the real back-end needs get lost in the noise
  + Sean's written UX/UI descriptions are the input to that declaration, not a separate nicety
    - he supplies behavior and feel in prose. Deriving the entities, fields, states, and endpoints from it is Claude Code's work (`AGENTS.md` § V, the twin capture and the harvest rule).
    - a surface may be handed over as data-free ONLY after harvesting confirms nothing was ever described about it

### The one carve-out: a PROVISIONAL shape, only when the prototype is the instrument

The invariant forbids the design side *silently* making back-end decisions. It does not forbid deliberately using a prototype to discover a shape, provided the discovery is loud.

A data shape may ship labelled `PROVISIONAL` when, and only when, all four hold:

  + the surface's behavior is described (from Sean's prose or a design session) but its entities and fields have genuinely not been decided yet
  + the provisional shape is complete enough to bind a mock, so the session is never handed a blank
  + it is marked `PROVISIONAL` in `data-flow.md`, so the session knows it is being asked to test a shape rather than honour one
  + every divergence lands in `BACKEND_NEEDS.md` as a first-class entry. A prototype that quietly drifts from a provisional shape has produced nothing.

This is the early pass's mechanism and belongs nowhere else. In the ordinary phase the shapes are decided, and provisional is a cop-out. The distinction is intent: the early pass declares provisionally *in order to* be corrected; the ordinary phase declares definitively and treats correction as a finding.

### Ask for the walk, not the field

**When you find yourself writing a narrow question to Sean about one control, such as "should the client be able to edit the price?", stop.** That is very often a whole undesigned user flow presenting itself as a detail.

The case this comes from: an agent planned a client-facing negotiation workflow end to end and surfaced exactly one question, about whether two fields were editable. Sean answered the field question correctly and in good faith (*"yes, in negotiations all things are up for negotiation"*) with no idea a workflow had been decided. He later wrote the flow out himself, and it implied a different back end than the one already planned.

The countermeasure is to ask for the walk: *"here is the flow as I understand it, step by step from the user's first tap — where is this wrong?"* Someone who cannot summon a UI/UX essay on demand can almost always correct a walk. And a fork question that cannot be asked as a walk is a signal the flow itself is undesigned, which is a bigger finding than the fork.

---

## The two mechanisms

  + **A contract seam**: the design is back-end-aware but back-end-untouching
    - a `data-flow.md` contract states the entities, fields, and actions; the session designs against it and does not implement it
    - the contract is realized as a `data.js` mock whose field names match the real API line-for-line, so arrays can later be swapped for real responses without touching markup
    - an artifact page inlines that mock, because it has no backend; the inlined copy is ARTIFACT-ONLY
    - pin the contract EARLY, before the phase starts, so the front end designs against something real, not a guess

  + **Import tags**: what happens to each file when it is baked into the plan
    - PORTABLE: pure front end (`*.html`, `*-app.js`, page CSS); the build ports it as-is from its pin, after review
    - SEAM: the design/back-end boundary (`data.js`); the plan ports the added helpers and fields, never overwrites the real data layer with mock rows
    - ARTIFACT-ONLY: whatever exists only so the page runs as an artifact. That means inlined mock data, images embedded as data URIs in place of CDN URLs, inlined fonts, and placeholder frames for fixed elements. Never ported; the repo keeps the real references.

  + **The "safe to copy" trap**: load-bearing, do not skip
    - PORTABLE only means the file won't *mechanically* break the server or build. It does NOT mean the change is back-end-neutral.
    - a file changed because the UX improved, and a UX change can quietly need something new from the back end: a field to store, a validation rule, a "no end date" option, a gallery order that must persist
    - you cannot tell which front-end changes carry a back-end need from the tag, only by reading the diff
    - so the line-by-line review of every front-end file at the fold is not a mechanical safety check. It is the hunt for back-end work the front end silently created.
    - this holds even though the same tool does both sides

---

## Running the Phase

### The early pass: a walk of an undescribed flow (optional)

Optional, and NOT the default. It is a Phase 1 sub-step that can run at any point in Phase 1, before or during deepening, sometimes before the funnels, in which case a placeholder anchor (the project's current tokens, or plain system defaults) stands in for the look. Its output is not a front end you keep. Its output is findings.

**Why it exists.** Written end-to-end UX/UI description and visual prototyping are the same mechanism, and they are interchangeable. Both force the *sequence* of a user's experience, and implied back-end decisions live in the sequence. A review reads a plan. Neither of these reads: they walk. That is why they surface things reviews structurally cannot, and why a plan can pass every review and still be missing a workflow.

**The constraint that makes this doctrine rather than a nicety.** The prose is expensive and cannot be summoned to order. In Sean's words: *"writing that took hours and it is not a skill I can summon. That is why I'm pointing out that prototyping with CD [Claude Design] does the same thing as me writing like that. They are interchangable. I either write exactly what to design, or by working with CD we edit prototypes getting to that same exact point… With CD I don't need to do the writing. It replaces the writing, only rarely requiring it in much smaller form."*

So never wait on prose that may never come. If a surface needs the walk, route it to the early pass.

**But when the prose already exists, skip it. It is a fallback, not a warm-up.** Sean's experience is that the ordinary phase arrives final or near-final with minimal back-end needs, on builds as large as a complete storefront admin back end. An early prototype round ahead of a well-described build costs a lap and returns nothing. It fires for genuinely undescribed flows, and it stays available mid-flight: if the ordinary phase starts revealing that the shape is moving, back up to the early pass at that moment. To back up: the Frontend Design session pauses those surfaces, lists them in a Moving Surfaces section of `INTEGRATION.md`, commits, and tells Sean, who takes it to the orchestrator. The orchestrator writes an early-pass kickoff and `EARLY_PASS_BRIEF.md` for just those surfaces, folds the findings into `data-flow.md` and `brief.md` (a PATCH bump), and Sean resumes the session from the updated brief. Approvals Sean already gave on unaffected surfaces stand.

  + The orchestrator writes a reduced brief, `assets/docs/design/EARLY_PASS_BRIEF.md` (never `brief.md`, which belongs to the ordinary phase)
    - the complete UI build list
    - the described behavior, harvested as always
    - `data-flow.md` with shapes marked decided or `PROVISIONAL`
    - the aesthetic anchor
    - no copy deck; placeholder copy is expected and is not a finding
  + A fresh design session builds the walk, from a kickoff the orchestrator writes
    - usually an HTML artifact page, so Sean can move through the flow, with each step as an in-page state
    - Sean walks it on claude.ai and comments where it goes wrong
  + The real deliverable is the divergences
    - every place the drawn flow needed something the brief did not have
    - the early-pass session writes them in `assets/docs/design/EARLY_PASS.md`, with a Decisions section for its own calls and an Experience Notes section for Sean's prose, verbatim; the orchestrator folds each finding into `data-flow.md` and the build plan with a written disposition, and harvests the Experience Notes into the Functionality & Experience Specification in that same fold, then deepens, designs, and gates against the corrected picture
    - they are not back-end needs. `BACKEND_NEEDS.md` holds only what the ordinary phase pushes beyond the declared contract.

**Expect the plan to change, and do not read that as waste.** *"The need to fix plans already written feels like inefficiency but that is not the case."* A decision revised before code exists costs a paragraph. The same decision revised after the back end is built costs a rebuild. An agent that has just watched its careful work superseded by Sean's prose or a prototype is looking at the method succeeding.

**What the early pass does NOT do.** It does not replace the ordinary phase, it does not pin the contract, and it does not license shipping surfaces data-free (see the carve-out above, all four conditions). And it only surfaces gaps in surfaces that are IN the build list. A screen nobody listed will not be prototyped and will not be found. Breadth of the build list is still Claude Code's job and still comes first.

### The ordinary phase

  + **The orchestrator writes the brief,** in the repo (`assets/docs/design/brief.md`; the whole set is unversioned and lives in `assets/docs/design/`, per `~/.agents/protocol/DIRECTORY_PROTOCOL.md`)
    - `brief.md`: the thesis, a KILL list, the complete UI build list (every page, screen, and section, with nothing discovered later), and a written functionality and UX description per surface
    - the per-surface descriptions are HARVESTED from the architecture doc's Functionality & Experience Specification and Sean's prose, never re-derived thin. Behavior is DECIDED here; visual treatment is the session's.
    - a surface may enter the brief as data-free or pending ONLY after that harvest confirms nothing was described
    - `data-flow.md`: the literal entity, field, and action contract ("design to this; do not implement it"), already declared in Phase 1 and included as is
    - the aesthetic anchor: `controls.html` plus `tokens.css`, distilled by the orchestrator from the funnel picks (`DESIGN_FUNNEL.md`), a human-direct session, or the brand doc
    - the funnel picks themselves: `assets/docs/design/COMPOSITE.md`, naming which render each piece comes from, with a screenshot of each picked piece in `reference/`, so the session never has to open a render
    - `reference/`: annotated screenshots and a LEGEND of keep and kill targets
  + **The session builds and publishes**
    - the front-end files, written in `assets/docs/design/frontend/` and tagged. The approved `tokens.css` (and anything else from the anchor the front end loads) is copied into `frontend/` too, so it falls under the pin
    - published as an HTML artifact page (motion, flows) or a canvas (layout), private until shared
    - record each artifact's URL in `INTEGRATION.md`, so any later session can attach it
  + **Sean reviews on claude.ai, and the session polishes**
    - he edits elements directly, comments inline, and sends threads to Claude
    - the session reads the threads, changes the files, replies, and republishes to the same URL
    - back-end needs raised in a thread go to `BACKEND_NEEDS.md`, never only into the reply
    - anything Sean edits directly on the canvas or page is read back from the artifact, diffed against the repo files, and committed. The repo stays the only copy.
  + **The session closes with**
    - the approved front-end files, tagged
    - `INTEGRATION.md`: the surface-to-file map, the design/back-end boundary, a Decisions section recording the session's own calls, and an Experience Notes section holding, verbatim, any behavior-and-feel prose Sean wrote in comments or chat during the phase. It is the map's one source; the build plan's front-end section points to it.
    - `BACKEND_NEEDS.md`
  + **Exit:** Sean approves the front end, by a named commit.

### The fold: baking it into the plan

  + The orchestrator runs the line-by-line trap hunt over every front-end file. Each back-end need it finds becomes a `BACKEND_NEEDS.md` line.
  + Every back-end need is disposed of in writing: folded into the build plan (a schema, endpoint, or behavior change, routed like any other fold), or rejected with a reason. No entry closes silently, and a resolved comment thread is not a disposition.
  + A large back-end need means backing up: deepen the affected slices and research if needed before Phase 2. Never patch it in as a paragraph because the phase is nearly done.
  + The orchestrator writes the build plan's front-end section (REVIEW § The documents): it points to `INTEGRATION.md` for the surface-to-file map, plans how the front end connects to the data, and records the two pins (`frontend/` at Sean's approval commit, the rest of the set at the commit that last changed them, made before the section is written), with the import tags deciding what ports. The build orders the front-end files by dependency, usually last, since they sit on the data layer.
  + The architecture doc's design-system section (tokens, artifact links, the commit they were published from) is brought current, with any not-yet-built part marked `[spec-only]` as the architecture template does, and the Experience Notes from `INTEGRATION.md` are harvested into its Functionality & Experience Specification, never thinned (`AGENTS.md` § V, the twin capture).
  + Two breadth subagents run after the fold, and it bumps PATCH.
  + Then REVIEW Phase 2 opens on the whole plan, front end included.

### During review, the build, and after

  + **During review,** a change to an approved front-end file is found and fixed as a plan edit, because the files are part of the plan. The fold that makes it edits the file and re-pins it (REVIEW § The Frontend Design seam). Nothing goes back to this session, and nothing waits on Sean mid-run (`AGENTS.md` § V). A change he'd judge by eye is listed in the build plan's front-end section for his everything pass on the dev deployment (step 7).
  + **During the build,** a gap is a plan bug, handled by REVIEW's rule: the executor stops and commits it, and the orchestrator folds it. If the fix changes an approved front-end file, that fold edits and re-pins it the same way.
  + **In testing,** a bug is fixed in code. The build has ported the front end by then, so the app's files are the live copy; the fix goes in the build's `BUG_REPORT`, and no re-pin is needed.
  + **The last review, on the dev deployment** (step 7), an everything pass covering design and function. Sean reviews the built site at its dev URL. His notes are fixed in code, in the build's files, and logged in `BUG_REPORT`. Nothing goes back to the artifact, and no re-pin is needed. A note big enough to change the plan goes back through the fold.
  + **After the build ships,** a later polish round is a new initiative: its own Phase 1b, fold, and gates.

---

## The loop: don't engineer it away

  + The back-end needs list IS the loop
    - a real front end surfaces requirements you could not spec up front ("oh, it needs to work *this* way"). That is the superpower, not a planning failure.
    - comments and republishes make the loop cheap. Keep the written record anyway, and expect at least one lap.
  + **`BACKEND_NEEDS.md` is a first-class artifact, not a hunt**
    - the UI build WILL surface backend needs nobody planned: a popup that needs a trigger, a field that must persist, a state the API doesn't expose
    - they arrive two ways: the session self-reports them (in a comment thread or its close-out), and the trap hunt at the fold finds the silent ones
    - either way, every one becomes a `BACKEND_NEEDS.md` line: surface · what the UX needs · why the UX needs it
    - this is the artifact the review reads to verify that the UI's technical requirements and the backend actually match
  + The end state
    - one live copy of the front end: before the build, the approved files in `assets/docs/design/frontend/`; after it, the app's own files. The design folder then stays as the frozen record of what Sean approved.
    - a lightweight record of which artifact URL shows which surface, and the commit it was last published from, so "the design" never quietly drifts from what shipped
  + Retrofit caveat
    - replacing an existing surface is bumpier than greenfield. The front end gets prototyped before the contract is pinned, so the back end plays catch-up.
    - that is the situation, not the method breaking. From scratch with the contract set early, the loop is small and smooth.

---

## The round-trip: pull a built design's aesthetic back into the Language

After Frontend Design builds something you like, capture its aesthetic in reusable vocabulary, so you can diverge from it next round. Run this in the session that built the design, or give Claude the artifact's URL first. Paste it, filling the brackets:

```
You built [what — e.g. an immersive single-page experience for "[Project]"]. I don't need the code — I need you to describe what you actually built, as a reusable design + motion spec another designer or AI could read to rebuild the *feel* (not the content). Describe the version currently in this session, in industry-standard vocabulary, in these sections:

1. Concept / spine — the one governing idea and how it threads the page; the section order top to bottom.
2. Design system — Color (palette as tokens: background / ink / accent / muted, and what the accent does structurally); Typography (the voice system, the tension between faces, the signature title device); Texture & render (grain / paper / blur / depth); Layout grammar (the shell, the persistent chrome, the editorial devices).
3. Motion system — Easing & feel vocabulary (ease-out / languid; where any spring is reserved); Timing scale (micro-swaps / snappy UI / reveals / section settles / ambient cadences); Scroll behavior (smooth-inertial vs native; scrubbed vs fire-once; any horizontal tangent, pin, or multi-rate parallax); Choreography (the reveal-cascade order and the transition grammar between sections).
4. Signature techniques — a numbered list of the named, reusable moves you used, each with the technique name and how it's built (library/API).
5. Meaning-bound interactions — for each section, the one interaction and the idea it dramatizes.
6. Anti-slop tells — the specific craft choices that make it read as intentional, not templated.

Then, candidly:
7. What you'd push further — where the interactive design could go bolder or stranger with license.
8. What you deliberately held back — the restraint calls, and what a *different* aesthetic direction for this same content would trade them for.

Describe the vocabulary and the mechanism, not just the visible content — I'm going to reuse this language to explore a deliberately different aesthetic direction next round, so name the *feel* and the *technique*, not the surface.
```

  + Scope it to what you're keeping
    - re-skinning only? Ask for just the motion, the structure, and the copy, and tell Claude to skip the palette.
    - capturing everything (a true teardown)? Use the full prompt as written.
  + What to do with the result
    - map its answers onto the axes in `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md`; that tells you exactly which dials to change to diverge
    - feed items 7 and 8 into the next funnel spec's "§2 The bar" as the starting point to push *away* from

---

## Changelog

- **v4.0.0** (2026-12-09) — The front-end files are part of the plan, and nothing is built into the product until the review gates pass (§ Where It Sits in a Build). The fold writes a front-end section in the one build plan; `ADDENDUM_DESIGN` is gone. A change to an approved front-end file during review is a plan edit, with by-eye changes listed for the everything pass, instead of a separate pass back through this session. Sean: "Code and build is only done after the code is written and reviewed in the plan."
- **v3.1.0** (2026-12-08) — The last design review runs on the dev deployment, not an artifact (step 7, and § During and after the build). Sean: the hard break existed because Claude Design and Claude Code were two different tools. Artifact rounds stay the way to review the front end before the gate; the final pass checks the real site at its dev URL, with fixes made in code.
- **v3.0.0** (2026-12-02) — Renamed from `CLAUDE_DESIGN_COLLAB.md`; the Claude Design collaboration becomes the **Frontend Design** phase (Sean: the separate Claude Design steps are no longer needed now that Claude Design lives in every Claude and Claude Code chat). New order: planning basics, design funnels, Frontend Design, the fold into the IMPLEMENT, the gates, one execution orchestrator and testing. Frontend Design runs before the gate (GAP_REVIEW Phase 1b), builds and polishes the real front end with Sean through artifacts, and its files and `REVERSE_GAPS.md` are baked into the plan the gates certify. Removed: Phase B (the mid-build gap punch-list) and Phase C (returning to design after implementation), because polish happens before the build; build gaps follow the plan-bug rule, and test bugs are fixed in code. Phase A-0 becomes "the early pass". Kept: the one invariant, the `PROVISIONAL` carve-out, ask for the walk, the under-specification doctrine, the "safe to copy" trap (now run at the fold), the tool facts and limits, and the round-trip prompt. The artifact tools are now the `claude-artifacts` MCP server.
- **v2.0.0** (2026-11-30) — Claude Design moved inside Claude; the standalone site at `claude.ai/design` closes December 14, 2026. Mechanics rewritten: Claude Code ran the design pass from a brief in the repo, Sean edited and commented on claude.ai, and the result came back by reading the artifact. Dropped the pasted packet, the GitHub sync channel, the 1:1 sandbox mirror, and the SANDBOX-ONLY shims (SANDBOX-ONLY became ARTIFACT-ONLY). Added the tool facts and limits.
- **v1.5.0** (2026-07-30) — Phase A-0, the early prototype as a gap-finding instrument, plus the `PROVISIONAL` carve-out and the ask-for-the-flow-not-the-field rule.
- **v1.4.0** (2026-07-22) — the under-specification doctrine: precision to the seam, looseness to the design.
- **v1.3.0** (2026-07-22) — the packet-is-the-whole-world rule, the fixed-elements list, and the architecture line.
- **v1.2.0** — the shape-varies-per-project section, the complete UI build list, and `REVERSE_GAPS.md` as a first-class artifact.
- **v1.0.0** (2026-07-09) — first version, extracted from `DEV_RULES.md` and reconciled with the everlastings `CLAUDE_DESIGN_PARALLEL_BUILD.md`.
