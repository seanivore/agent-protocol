# Claude Design Collaboration

**Version**: v2.0.0 · **Last Updated**: 2026-11-30 (v2.0.0: Claude Design now lives in Claude, so Claude Code drafts the design as an artifact, Sean reviews it on claude.ai, and Claude Code brings it back into the repo. The doctrine is unchanged. See Changelog.)
**Purpose**: how a real front end gets designed and built when Claude Design does the design and Claude Code owns the back end and the repo. It covers the brief, the seam that keeps the two safe, and the loop back for fixes. Distinct from the funnel: the funnel *surfaces and ranks* directions; this *builds* the chosen one.
**Companions**: `~/.agents/design/DESIGN_FUNNEL.md` (surfacing and choosing the direction first), `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md` (the design-system reference you hand the design pass; its technique library plus the project's signature-moves spec cover animated-marketing-site FX, and a separate ANIM_SITE recipe doc does not exist), `~/.agents/protocol/GAP_REVIEW.md` § The Claude Design seam (where this lands in a build guide).

> The trigger principle: now that writing code is cheap, build the admin/creator experience with the same care as the end-user experience — treat the client like we treat the client's customers.

---

## What changed in v2.0.0

The standalone Claude Design site at `claude.ai/design` closes on December 14, 2026. Claude Design is now an artifact type inside Claude. It can be started from a claude.ai conversation, the Artifacts tab, the mobile apps, or Claude Code with `/design`.

Until v1.5.0 this document described a separate, sandboxed tool. It had no file access, so it got a hand-assembled packet pasted in, its output was mirrored back file by file, and sandbox-only shims made static files runnable there. Those mechanics are gone. Each one is listed here with what replaces it.

  + **Pasting a packet into another tool**
    - Replaced by: Claude Code runs the design pass itself, from a brief that lives in the repo.
  + **GitHub as the sync channel between two workspaces**
    - Replaced by: the repo is the only copy. The design artifact is a view of the work, and Claude Code reads it back with the `Artifact` tool or receives it through Export > Handoff to Claude Code.
  + **The 1:1 byte-for-byte mirror into the sandbox (Phase C)**
    - Replaced by: Claude Code edits the implemented files in the repo directly, and republishes the current state from `HEAD` when Sean wants to comment on it.
  + **SANDBOX-ONLY shims**
    - Replaced by: the ARTIFACT-ONLY tag, for workarounds that exist only because an artifact page has no backend and a strict CSP (inline mock data, images as data URIs). They never port into the repo.
  + **"CD cannot read the repo, so the packet must be its whole world"**
    - Kept, for a new reason: the design pass can now read everything, so focus has to be imposed rather than enforced by blindness. See § The brief is the design pass's whole world.
  + **"CD never runs funnels"**
    - Still true as a sequence rule. Funnels still run in Claude Code with peer agents, but their renders can now be published as artifacts for Sean to rank in claude.ai. See `DESIGN_FUNNEL.md`.

The doctrine below does not depend on the tool, and it is unchanged: the one invariant, the `PROVISIONAL` carve-out and Phase A-0, asking for the walk, the under-specification doctrine, `REVERSE_GAPS.md`, the "safe to copy" trap, the fixed-elements list, and the round-trip prompt.

---

## How Claude Design works now

Facts from the official sources, checked 2026-11-30. Re-check them when something behaves differently: this product moves fast.

### Starting a design from Claude Code

  + `/design <brief>` drafts UI mockups, screen flows, landing pages, or posters as artboards on one canvas, and publishes the canvas as a Claude Design artifact
    - example: `/design a settings screen for a mobile banking app`
    - needs Claude Code v2.1.265 or later and an account where the Design template is available
  + Claude can also start from the Claude Design template when asked in plain words, or publish an ordinary HTML artifact page with the `Artifact` tool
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

### Getting the design back into the repo

  + Claude Code can read an artifact and save its full source to a local file
  + On the canvas, Export > Handoff to Claude Code offers "Send to local coding agent" and "Send to Claude Code Web"
  + Other exports: .zip, PDF, PPTX, Google Slides, and standalone HTML (support article). The Claude Code docs list PNG or PDF per artboard. The two sources disagree on PNG.
  + The support article says `/design` can import a design into your codebase, but neither source documents how. No automatic sync from a design into the repo is documented. Treat every return as a step Claude Code takes on purpose and reviews as a diff.

### Two forms a design can take

  + **Design canvas**: artboards Sean can edit directly. Best for layout, look, and a set of screens side by side.
  + **HTML artifact page**: one runnable page on inline mock data. Best for motion, interaction, and walking a flow. It has no routes, so a multi-screen flow becomes in-page states or tabs, and each can be linked with an anchor such as `#checkout`.

Pick by what Sean is judging. A walk through a flow (Phase A-0) usually wants the HTML page. A look being converged usually wants the canvas.

### Design systems

  + `/design-sync [name]` reads a React design system's tokens and components from the repo and publishes a Design System artifact
    - beta; needs Claude Code v2.1.329 or later, in a local session
    - the artifact is read-only after a sync: change the code, then run `/design-sync` again
    - commit `.design-sync/artifact.json`, which records the artifact's link so later syncs update the same one
    - a design system that lived on standalone Claude Design is moved through `/design-sync` ("Move it to Claude"), before December 14, 2026
  + It is documented for React components only. These projects are framework-free, so the usual anchor stays a `tokens.css` plus a `controls.html` sample sheet.
  + Claude's built-in artifact design skill looks for an existing design system before choosing its own. Record the project's tokens where it can find them: the project's `CLAUDE.md` or a theme file in the repo.
  + A Design System artifact can also be built in a claude.ai chat from uploaded brand assets, decks, or Figma files

---

## Limits that shape the method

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
    - media on a project CDN such as `cdn.august.style` does not load in an artifact; embed it as data URIs, and expect the size cap to bite
    - for more than a few images, publish them with the page instead: the `Artifact` tool serves supporting files beside the page (its `files` map, up to 255 files and 64 MB per publish), and uploads to an artifact's own asset store when the page declares `assets` (`asset: true`; use each returned URL as given). This comes from the tool's own description in Claude Code, checked 2026-11-30, not the public docs, so confirm it on first use.
    - third-party mounted elements (Stripe Elements, Google Maps) can't load at all; draw them as labeled placeholder frames
  + **Size**: the rendered page must be 16 MiB or smaller, and embedded images are the usual cause of a failed publish
  + **Availability**
    - needs a claude.ai login (`/login`); not available with an API key, a gateway token, or cloud-provider credentials
    - not on Amazon Bedrock, Google Cloud's Agent Platform (Vertex), or Microsoft Foundry
    - not for organizations with CMEK, HIPAA, or Zero Data Retention enabled
    - off by default in the Agent SDK, the GitHub Action, and headless `-p` runs
  + **Usage**: design work counts toward the same plan limits as the rest of Claude, including Claude Code
  + **Version history is unclear**
    - the support article says "Claude Design doesn't have version history yet", and suggests asking Claude to save the current project before trying a different approach
    - the Claude Code docs show a version picker in an artifact's share menu
    - until this is settled, don't rely on the canvas for rollback. The decided state lives in the repo: the brief, the anchor, and an exported snapshot of each approved direction.

---

## Roles

  + Claude Code owns the back end, the repo, and integration
    - the data contract, the database and API, the wiring, the gap reviews
    - everything upstream of the design pass: design funnels, design research, the composite/spec authoring, and the contract seam
    - bringing the approved design into the repo, and the line-by-line review of what it changed
  + The design pass drafts and iterates the design as a Claude Design artifact
    - usually a Claude Code session started from the brief with `/design`
    - run it as its own session, separate from the integration work, so its context stays on UI needs and design
    - it can also run with no repo at all: Sean in a claude.ai conversation, on mobile, or an editor on the artifact
  + Sean curates and directs
    - ranks funnel output, composes winners from parts, approves the final spec the design pass gets
    - edits canvas elements directly, comments, and sends threads to Claude

  + The division of labor, stated plainly (a recurring confusion)
    - the design pass enters only at the end of design planning, receiving final specs and a complete build list of all the UI needed (the Phase A brief below)
    - it never designs from funnel specs or intermediate renders. Its tools could now open them; the sequence still forbids it, because a design pass working from undecided inputs re-opens decisions Sean already made.

### The brief is the design pass's whole world

Distill, never forward. The design pass never works from the IMPLEMENT set, addenda, schemas, or repo docs. Its context stays focused on UI needs and design.

Under v1 this was enforced by blindness. Now the design pass can read the whole repo, so the rule is a choice, and it holds for three reasons:

  + a design pass that reads the build guide drifts into back-end decisions, which is exactly what the one invariant forbids
  + the design may be iterated where no repo exists: a claude.ai conversation, the mobile apps, an editor on the artifact
  + the brief is the yardstick. Reviews and `REVERSE_GAPS.md` measure the design against it, and that only works if the brief says everything the design was given.

So the per-surface descriptions must be self-contained: behavior, states, data fields, verbatim copy or its source text, and constraints, all distilled into the brief. If the design pass would have to ask or read elsewhere, the distillation failed, not the design pass.

  + **Name the FIXED elements per surface**
    - third-party mounted or iframe elements the design can style only through sanctioned hooks and never restructure
    - Stripe Custom Checkout's mounted elements: styled through the Appearance API variables and the surrounding page only; the element internals are untouchable
    - Google Maps embeds: framed, never restyled inside
    - none of these can load inside an artifact (see Limits), so the design draws each as a labeled placeholder frame of the right size
    - an unnamed fixed element invites a design that can't be built
  + **State the architecture line**
    - what must MATCH the project: token variable names, the vanilla no-build constraint, seam files untouched, the accessibility floor
    - where the design is FREE: internal CSS organization, markup structure, technique choices, so long as the output integrates and its PORTABLE files port clean
    - and one boundary the design pass did not need before: it designs and publishes the artifact; it does not edit the application's source files

### Precision goes to the seam; looseness goes to the design

This is the under-specification doctrine.

  + The brief conveys what the design pass needs without making it read a build guide
    - the current data flow in and out of each component or page it builds: which fields arrive, which actions leave
    - written UI and written UX per surface: how the functionality should feel and work, and which states exist (empty, error, loading, edge)
    - a state missing from the brief is a behavior gap, not a design freedom
    - that is the whole transfer
  + Then deliberately UNDER-SPEC the design
    - "exact, no guessing" applies only at the seam, the data contract, because that is the one place a late mismatch actually hurts
    - everywhere else, over-specifying wastes what the design pass is for. Dictate the treatment and you've hired a rendering service, not a designer.
    - the anchor is a taste sample for the look, not a layout spec
  + The things that must be done a certain way are exactly two
    - the seam field names, line-for-line with the real API
    - the PORTABLE / SEAM / ARTIFACT-ONLY import tags, so both sides know what is safe to bring into the repo
    - everything else is loose on purpose. Looseness here is a design decision, not a spec that ran out of time.
    - the fixed-elements inventory is a constraint list, not design direction, so it doesn't breach the doctrine
  + The prototype is a discovery tool. Plan for it; don't fight it.
    - a design built from the brief will surface needs nobody specced: a trigger, a field, a state
    - that is the superpower, not a planning failure
    - expansions beyond the brief land in `REVERSE_GAPS.md` (surface · what the UX needs · why), where Claude Code disposes of each in writing
    - the loop is how the prototype teaches you the backend needs
  + The whole method in one line: pin the seam tight · decide the behavior and list every surface · leave the design wide open · hand over a taste sample for the look · expect the prototype to teach you the backend needs

### When to use it

  + A surface whose front end deserves real design: a client-facing app, a management dashboard, a product from scratch
  + Not for a small tweak you can make directly

### The shape varies per project

Expect to re-plan it each time, not reuse it.

  + The aesthetic anchor can come from any of three paths, all producing the SAME artifact
    - the artifact is the component system (typography, palette, buttons), expressed as `tokens.css` plus a `controls.html` sample sheet
    - a design funnel, when you need IDEAS: it renders options to rank and pull pieces from
    - a human-direct design session, when Sean already has the vision: he works a canvas on a few high-signal surfaces, such as a hero or one flagship page, until the system converges
    - a locked brand doc and tokens, when direction is already settled on paper
    - pick per project by how much vision exists; none is the default
    - a React project can also carry the system as a Design System artifact from `/design-sync`
  + The design pass's scope can range from a few surfaces to the entire front end
    - when it designs everything, the in-repo frontend track's job shifts to brief assembly, seam custody, import and wiring, and verification. It stops being a page-building track.
  + What never varies
    - the contract seam pinned before the design pass starts
    - the brief contents (below)
    - the PORTABLE / SEAM / ARTIFACT-ONLY import discipline
    - the line-by-line trap hunt
    - the reverse gap list (§ The loop)

---

## The one invariant

**The whole point, in one line: Claude Code declares the data in and out BEFORE the design pass designs, so that the design pass is never doing back-end work and `REVERSE_GAPS` only ever collects what the built prototype pushes BEYOND what was declared.**

That sentence is the collaboration. Everything below implements it, and every failure of this model is the same failure: the shapes weren't declared first.

  + If a surface reaches the design pass without its data contract, the design pass invents one
    - that invented shape is a back-end decision made by the design side, discovered at import, and expensive to unwind
    - the design pass is not doing anything wrong. It cannot draw a screen without knowing what is on it.
    - this got easier to break, not harder: a design pass with repo access can now invent a shape that looks grounded because it read a schema nearby
  + `REVERSE_GAPS` then stops working as designed
    - its job is the delta: what building the UI pushed into existence that planning genuinely could not foresee
    - the classic case is a temperature readout beside a change-temperature dial, obvious once drawn, invisible before
    - if half the entries are "we never told them what fields exist," the channel is absorbing our own homework, and the real reverse gaps get lost in the noise
  + Sean's written UX/UI descriptions are the input to that declaration, not a separate nicety
    - he supplies behavior and feel in prose. Deriving the entities, fields, states, and endpoints from it is Claude Code's work (`AGENTS.md` § V, the twin capture and the harvest rule).
    - a surface may be handed over as data-free ONLY after harvesting confirms nothing was ever described about it

### The one carve-out: a PROVISIONAL shape, only when the prototype is the instrument

The invariant forbids the design pass *silently* making back-end decisions. It does not forbid deliberately using a prototype to discover a shape, provided the discovery is loud.

A data shape may ship labelled `PROVISIONAL` when, and only when, all four hold:

  + the surface's behavior is described (from Sean's prose or a design pass) but its entities and fields have genuinely not been decided yet
  + the provisional shape is complete enough to bind a mock, so the design pass is never handed a blank
  + it is marked `PROVISIONAL` in `data-flow.md`, so the design pass knows it is being asked to test a shape rather than honour one
  + every divergence lands in `REVERSE_GAPS.md` as a first-class entry. A prototype that quietly drifts from a provisional shape has produced nothing.

This is Phase A-0's mechanism and belongs nowhere else. In an ordinary Phase A the shapes are decided, and provisional is a cop-out. The distinction is intent: A-0 declares provisionally *in order to* be corrected; Phase A declares definitively and treats correction as a finding.

### Ask for the walk, not the field

**When you find yourself writing a narrow question to Sean about one control, such as "should the client be able to edit the price?", stop.** That is very often a whole undesigned user flow presenting itself as a detail.

The case this comes from: an agent planned a client-facing negotiation workflow end to end and surfaced exactly one question, about whether two fields were editable. Sean answered the field question correctly and in good faith (*"yes, in negotiations all things are up for negotiation"*) with no idea a workflow had been decided. He later wrote the flow out himself, and it implied a different back end than the one already planned.

The countermeasure is to ask for the walk: *"here is the flow as I understand it, step by step from the user's first tap — where is this wrong?"* Someone who cannot summon a UI/UX essay on demand can almost always correct a walk. And a fork question that cannot be asked as a walk is a signal the flow itself is undesigned, which is a bigger finding than the fork.

---

## The two mechanisms

Two mechanisms make the collaboration safe and repeatable across every phase.

  + **A contract seam**: the design is back-end-aware but back-end-untouching
    - a `data-flow.md` contract states the entities, fields, and actions; the design pass designs against it and does not implement it
    - the contract is realized as a `data.js` mock whose field names match the real API line-for-line, so arrays can later be swapped for real responses without touching markup
    - an artifact page inlines that mock, because it has no backend; the inlined copy is ARTIFACT-ONLY
    - pin the contract EARLY, before the design pass starts, so the front end designs against something real, not a guess. Retrofits that skip this get bumpy.

  + **Import tags**: what happens to each piece when the design comes into the repo
    - PORTABLE: pure front end (`*.html`, `*-app.js`, `portal.js`/`portal.css`); mechanically safe to bring into the repo after review
    - SEAM: the design/back-end boundary (`data.js`); port the added helpers and fields, never overwrite the real data layer with mock rows
    - ARTIFACT-ONLY: whatever exists only so the page runs as an artifact. That means inlined mock data, images embedded as data URIs in place of CDN URLs, inlined fonts, and placeholder frames for fixed elements. Never ported; the repo keeps the real references.

  + **The "safe to copy" trap**: load-bearing, do not skip
    - PORTABLE only means the import won't *mechanically* break the server or build. It does NOT mean the change is back-end-neutral.
    - a file changed because the UX improved, and a UX change can quietly need something new from the back end: a field to store, a validation rule, a "no end date" option, a gallery order that must persist
    - you cannot tell which front-end changes carry a back-end need from the tag, only by reading the diff
    - so the line-by-line review of every changed file is not a mechanical safety check. It is the hunt for back-end work the front end silently created.
    - this holds even though the same tool now does both sides. A design-driven change Claude Code wrote into the repo itself still needs the hunt.

---

## The three phases

Each phase differs only in the starting material the design pass gets. The seam and the tags are constant.

### Phase A-0: the early prototype, run as a gap-finding instrument

Optional, and NOT the default. It runs BEFORE deepening and before the formal gate, sometimes before the design passes. Its output is not a front end you keep. Its output is findings.

**Why it exists.** Written end-to-end UX/UI description and visual prototyping are the same mechanism, and they are interchangeable. Both force the *sequence* of a user's experience, and implied back-end decisions live in the sequence. A gap review reads a plan. Neither of these reads: they walk. That is why they surface things reviews structurally cannot, and why a plan can pass every review and still be missing a workflow.

**The constraint that makes this doctrine rather than a nicety.** The prose is expensive and cannot be summoned to order. In Sean's words: *"writing that took hours and it is not a skill I can summon. That is why I'm pointing out that prototyping with CD does the same thing as me writing like that. They are interchangable. I either write exactly what to design, or by working with CD we edit prototypes getting to that same exact point… With CD I don't need to do the writing. It replaces the writing, only rarely requiring it in much smaller form."*

So never wait on prose that may never come. If a surface needs the walk, route it to A-0.

**But when the prose already exists, skip A-0. It is a fallback, not a warm-up.** *(Corrected 2026-08-26; the earlier "increasingly the default" framing was wrong.)* Sean's experience is that the ordinary design handback arrives final or near-final with minimal reverse gaps, on builds as large as a complete storefront admin back end. Inserting a prototype round ahead of a well-described build costs a lap and returns nothing. A-0 fires for genuinely undescribed flows, and it stays available mid-flight: if a live design session starts revealing that the shape is moving, back up to A-0 at that moment.

  + Claude Code writes a reduced brief
    - the complete UI build list
    - the described behavior, harvested as always
    - `data-flow.md` with shapes marked decided or `PROVISIONAL`
    - the aesthetic anchor
    - no copy deck; placeholder copy is expected and is not a finding
  + The design pass builds the walk
    - usually an HTML artifact page, so Sean can move through the flow, with each step as an in-page state
    - Sean walks it on claude.ai and comments where it goes wrong
  + The real deliverable is the divergences
    - every place the drawn flow needed something the brief did not have
    - Claude Code folds them into `REVERSE_GAPS.md`, and *then* deepens, designs, and gates against the corrected picture

**Expect the plan to change, and do not read that as waste.** *"The need to fix plans already written feels like inefficiency but that is not the case."* A decision revised before code exists costs a paragraph. The same decision revised after the back end is built costs a rebuild. An agent that has just watched its careful work superseded by Sean's prose or a prototype is looking at the method succeeding. The "reinventing the wheel" feeling is the cost of the old ordering, not evidence of waste.

**What A-0 does NOT do.** It does not replace Phase A, it does not pin the contract, and it does not license shipping surfaces data-free (see the carve-out above, all four conditions). And it only surfaces gaps in surfaces that are IN the build list. A screen nobody listed will not be prototyped and will not be found. Breadth of the build list is still Claude Code's job and still comes first.

### Phase A: the initial new-UI design (greenfield)

  + Claude Code writes the brief, in the repo (for example `assets/docs/design/`)
    - `brief.md`: the thesis, a KILL list, the complete UI build list (every page, screen, and section being designed, with nothing discovered later), and a written functionality and UX description per surface
    - the per-surface descriptions are HARVESTED from the architecture doc's Functionality & Experience Specification and Sean's prose, never re-derived thin. Behavior is DECIDED here; visual treatment is the design pass's.
    - a surface may enter the brief as data-free or pending ONLY after that harvest confirms nothing was described. Every surface with described behavior ships with its declared data shapes in `data-flow.md`, because a design pass designing without a declared shape is the design side doing the backend, and `REVERSE_GAPS` can only catch what the prototype pushes BEYOND the declared shape when the shape was declared first.
    - `data-flow.md`: the literal entity, field, and action contract ("design to this; do not implement it")
    - the aesthetic anchor: a `controls.html` plus `tokens.css` (a funnel-winning render, the converged system from a human-direct session, or the brand doc's tokens) to lift verbatim
    - `reference/`: annotated screenshots and a LEGEND of keep and kill targets
    - an explicit boundary: the design pass designs and publishes; it writes no application code and does not integrate

  + The design pass drafts and publishes
    - from its own session, for example `/design the surfaces in assets/docs/design/brief.md, against data-flow.md, using tokens.css as the look`
    - the result is a Design artifact (or an HTML artifact page for flows that need motion), private until shared
    - record the artifact's URL in the brief folder, so any later session can attach it

  + Sean reviews on claude.ai, and Claude iterates
    - he edits elements directly, comments inline, and sends threads to Claude
    - the design pass reads the threads, changes the design, replies, and republishes to the same URL
    - back-end needs raised in a thread go to `REVERSE_GAPS.md`, never only into the reply

  + The design pass returns, in the repo
    - `INTEGRATION.md`: the front-door gap list (the surface-to-file map, the design/back-end boundary, numbered gaps)
    - its `REVERSE_GAPS.md` entries
    - a snapshot export of the approved state (see Limits: version history is unclear)

  + Claude Code brings it in
    - reads the artifact (the `Artifact` tool saves its full source locally), or Sean sends it with Export > Handoff to Claude Code
    - builds the front end in the repo as vanilla HTML/CSS/JS on the `data.js` mock, applying the import tags
    - sync anchor: the `data-flow.md` contract. The mock's field names match the API line-for-line, and state is computed, never stored.

### Phase B: the mid-build gap punch-list

  + Claude Code sends the gaps found while building
    - small items: inline comments on the artifact, sent to Claude
    - a batch: a numbered `GAPS.md` (each item as where / now / fix), handed to the design session so it can fix them directly
  + The design pass republishes and reports
    - `CHANGELOG_GAPS.md`: per item, what changed and how, each entry PORTABLE or SEAM tagged, in dependency-aware build order
    - `OPEN_QUESTIONS.md`: locked decisions to confirm, and still-open back-end questions
  + Claude Code closes the loop
    - `REPLY.md` (or the thread reply, for a single item): answers each open question code-checked with path and line, and corrects any wrong assumption
    - the integration side answers, not the design session, so the design session's context stays on design
    - sync anchor: the PORTABLE / SEAM tag map and a line-by-line reconcile pass

### Phase C: return after implementation (the bug-fix loop)

The distinctive one: after Claude Code has implemented, Sean goes back to design for fixes.

Under v1 this meant re-mirroring the real files byte-for-byte into the sandbox, because the design tool had no filesystem. That is gone. The repo is the only copy, and the session that fixes can read it directly.

  + Pick the review surface
    - a wired surface: the deployed preview, where the real back end and real media run. Prefer this whenever the bug involves data or behavior.
    - pure look and layout: Claude Code republishes the implemented page from `HEAD` as an artifact, with ARTIFACT-ONLY transforms applied at publish time and never written back, so Sean can comment inline
  + Send a scoped item batch
    - sections such as R / M / V / P / F, each item `<letter>-<n>`, each with the client's verbatim intent
    - the data contract to design against
  + Keep one writer per file during a round
    - if a separate design session fixes items, no other session changes those files mid-round
    - republish from `HEAD` before each round, so comments land on current reality
    - note what was already done and what was not touched, so the round starts from a known state
  + Claude Code closes
    - reviews every changed file line by line (the trap hunt), wires the back end, tests on the live preview, and reconciles docs, then `dev`, then `main` on sign-off

---

## The loop: don't engineer it away

  + The reverse-handoff IS the loop
    - a fast prototype surfaces requirements you could not spec up front ("oh, it needs to work *this* way"). That is the superpower, not a planning failure.
    - comments and republishes make the loop cheaper than it was. Keep the written record anyway, and expect at least one lap.

  + **The reverse gap list, `REVERSE_GAPS.md`, a first-class artifact (not a hunt)**
    - the UI build WILL surface backend needs nobody planned: a popup that needs a trigger, a field that must persist, a state the API doesn't expose
    - they arrive two ways: the design pass self-reports them mid-build (in a comment thread or `OPEN_QUESTIONS.md`), and Claude Code's line-by-line trap hunt finds the silent ones at import
    - either way, every one becomes a `REVERSE_GAPS.md` line: surface · what the UX needs · why the UX needs it
    - then Claude Code disposes of each explicitly: folded into the build guide (a schema, endpoint, or behavior change, routed like any other fold), or rejected with a written reason. No entry closes silently, and a resolved comment thread is not a disposition.
    - this is the artifact gap reviews read to verify that the UI's technical requirements and the backend actually match. It is the trap hunt's output, tracked instead of vanishing into the reviewer's head.

  + The end state
    - one copy of the front end, in the repo
    - a lightweight record of which artifact URL shows which surface, and the commit it was last published from, so "the design" never quietly drifts from what shipped

  + Retrofit caveat
    - replacing an existing surface is bumpier than greenfield. The front end gets prototyped before the contract is pinned, so the back end plays catch-up and bugs surface late.
    - that is the situation, not the method breaking. From scratch with the contract set early, the loop is small and smooth.

---

## The round-trip: pull a built design's aesthetic back into the Language

After the design pass builds something you like, capture its aesthetic in reusable vocabulary, so you can diverge from it next round. Run this in the session that built the design, or give Claude the artifact's URL first. Paste it, filling the brackets:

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
    - re-skinning only? Ask for just the motion, the structure, and the copy, and tell Claude to skip the palette. A re-skin keeps the experience and throws out the look, so don't spend the prompt on colors you're replacing.
    - capturing everything (a true teardown)? Use the full prompt as written.

  + What to do with the result
    - map its answers onto the axes in `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md`; that tells you exactly which dials to change to diverge
    - feed items 7 and 8 into the next funnel spec's "§2 The bar" as the starting point to push *away* from

---

## Changelog

- **v2.0.0** (2026-11-30) — Claude Design now lives in Claude. The standalone site at `claude.ai/design` closes December 14, 2026, and Claude Design is an artifact type started from Claude Code with `/design`, from claude.ai conversations, the Artifacts tab, or the mobile apps. The mechanics are rewritten for that: Claude Code runs the design pass from a brief in the repo, publishes a private Design artifact, Sean edits and comments on claude.ai, Claude reads the threads and republishes, and Claude Code brings the result into the repo by reading the artifact or through Export > Handoff to Claude Code. Dropped, because the design tool is no longer blind to files: the pasted packet, the GitHub sync channel, the 1:1 sandbox mirror in Phase C, and the SANDBOX-ONLY shims. SANDBOX-ONLY becomes ARTIFACT-ONLY (inlined mocks, data-URI images, placeholder frames), and "the packet is CD's whole world" stays as a focus rule with three stated reasons. New sections: What changed, How Claude Design works now, Limits that shape the method (the CSP host allowlist, no backend, 16 MiB, availability, usage, and the unresolved version-history conflict). Fixed elements now render as placeholder frames, because mounted third-party elements can't load in an artifact. The doctrine is unchanged: the one invariant, the `PROVISIONAL` carve-out, Phase A-0, ask for the walk, the under-specification doctrine, `REVERSE_GAPS.md`, the "safe to copy" trap, and the round-trip prompt. Restyled to `AGENTS.md` § IX.
- **v1.5.0** (2026-07-30) — **Phase A-0, the early prototype as a gap-finding instrument**, plus the `PROVISIONAL` carve-out to the invariant and the **ask-for-the-flow-not-the-field** rule. Writing an end-to-end UX description and prototyping are the SAME mechanism and are interchangeable: both *walk* a flow, where implied back-end decisions live, while a gap review only *reads*. Because the prose is expensive and cannot be summoned on demand (*"not a skill I can summon"*), A-0 is how a surface gets its walk without waiting on writing that may never come. Guarded: A-0 never replaces Phase A, never pins the contract, requires all four `PROVISIONAL` conditions, and only finds gaps in surfaces already on the build list.
- **v1.4.0** (2026-07-22) — the **under-specification doctrine** (§ What Claude Design is): precision goes to the seam, looseness goes to the design — the packet transfers data-flow-per-surface + written UI/UX (states are behavior, not design freedom), then deliberately under-specs the treatment; the only two must-be-exact things are the seam field names and the handback tags; the prototype is a discovery tool feeding `REVERSE_GAPS.md`; the five-beat method line.
- **v1.3.0** (2026-07-22) — the **packet-is-CD's-whole-world** rule (§ What Claude Design is): CD's context stays UI-and-design-only — it never reads build guides; the packet distills each surface self-contained; **fixed elements** (Stripe mounted elements, Maps embeds — style-through-hooks-only) are named per surface; the **architecture line** (must-match vs CD-free) is stated explicitly.
- **v1.2.0** — the shape-varies-per-project section: three aesthetic-anchor paths, including the human-direct CD session, and the range of CD's scope; the packet gains the complete UI build list and per-surface functionality/UX descriptions; `REVERSE_GAPS.md` formalized as a first-class artifact. (Recorded from the old header; this entry was missing from the list.)
- **v1.0.0** (2026-07-09) — first version, extracted from `DEV_RULES.md` and reconciled with the everlastings `CLAUDE_DESIGN_PARALLEL_BUILD.md`. The three phases (initial handoff / mid-build gap-list / return-after-implementation 1:1 re-sync), the contract seam + PORTABLE/SEAM/SANDBOX-ONLY taxonomy, the "safe to copy" trap, the loop + retrofit caveat, and the paste-ready "describe what you built" round-trip prompt.
