# Review

The review gates: the procedure for taking a build plan from *written* to *exclusively executable*, and handing it to execution.

**Scope: feature builds only** (`AGENTS.md` § VI, "Route it first"): software that will be built from a build plan. It does not apply to work that isn't a build (writing, research, content, job-search sessions) or to exploratory conversations before a build is decided, even in a project that also has builds. Once a build is decided, its first planning session is Phase 1. Don't run a gate, a pre-gate review, or a version bump on those.

Run it top to bottom. Every phase names its **precondition**, its **actor**, and its **exit condition** — if you are ever unsure what happens next, find the phase you are in and read its exit condition. Where a step looks like ceremony, the failure it prevents is named, because a procedure whose cost you understand survives contact with a tired context window and one you do not understand gets optimized away.

---

## The flow

Planning writes the plan. The review certifies all of it. Building waits for both.

  1. **Planning drafts the needs.** The goals, the described behavior, the slices, and the data each surface needs.
  2. **The front-end parts that need Sean's visual review are built first** (Phase 1b, for a build with a UI). It's detail-specific work, and it can surface a back-end need the plan never drafted. Those needs fold into the plan.
  3. **The finished front-end files and the plan go through review together.** In Sean's words: "planning and trying to break all code written".
  4. **The build orchestrator executes.** All the code is written in planning, so the finished plan is exclusively executable, and the build only applies it.

**Everything before the gates is the plan.** The front-end files are part of it. They're kept as files rather than as text in the build plan only because Sean reviews them by eye. Nothing is built into the product, or deployed as the product, until the review gates pass. So no step before the gates connects the front end to the product's real data layer: how the front end connects to the data is written in the build plan, reviewed with the rest, and built after the gates.

**"The review" means Phases 2 and 3:** the internal loops, then the gates. It certifies the whole plan, front end included, and Phase 4 cuts the reviewed plan. Sean: "its just a plan and a review."

---

## Running This After Protocol Changes

The protocol changes between runs, sometimes a lot. Treat this file as current, and when something here looks duplicated, contradictory, or out of step with how the reviews really run, don't guess and go down the wrong path.
  + **The standing order.** The orchestrator keeps `PROTOCOL_NOTES.md` beside the build plan for the whole loop. It logs every friction point: a step that reads twice, an instruction the reviewers' prompts don't carry, a reviewer's view of the plan that the prompts never asked for, anything the orchestrator had to work around. It decides its way past each one with its best reading and keeps going.
  + **At the end of the loop,** the notes become protocol fixes, made as clean rewrites (`AGENTS.md` § X), and the open questions join the one short list for Sean.
  + **The reviewers never see this.** Their prompts stay as lean as this file says. The orchestrator thinks about their view for them.
  + **The aim:** by the end of each project the review is clean. Sean: "by the end of this project the gap review will be super polished".

## The cast

- **Build Plan Orchestrator** — the long-lived *named* thread that owns the build plan across many sessions. It holds the plan, validates every finding, folds what survives, regenerates prompts, and bumps versions. It writes its own compact arguments and its own kick-off prompts, and keeps memory throughout. It is also the one actor that cannot certify its own work, which is why everything below exists.
- **Peer agents** — fresh instances the orchestrator spawns for the formal reviews. Same model, same effort setting, 1M context, and none of the orchestrator's conversation state. They are full agents running a review, not helpers running an errand — and treating them as helpers, by trimming their prompt or summarizing their output, is exactly how the independence leaks out.
- **The pre-gate reviewers** — always **two**, reading the whole plan and working the whole build, **before the gates**. **The builder** runs the plan and tries to break it. **The visitor** uses the result as the person it's for, or, with no UI, reads it against the goals and the pipes. Two rather than one, because a single scanner's blind spot becomes the plan's blind spot. They have names, not letters: A to D belong to the gates. (Older projects call them the breadth pair, A and B.)
- **The fold check** — one agent with helpers, after every fold **once the gates have opened**. It asks one thing: did this fold do what it says, and break nothing? (§ Phase 3a, The fold check.)
- **Helpers** — any agent above can start its own (Claude Code allows three levels, and about 20 at once). Agents rarely think to, so the brief says it: split the reading by area, run the parts at the same time, and have each helper check another's findings. The lead still reads the plan whole, since a finding often sits between two parts. Heavy browser runs are the exception: they share one machine, so they go one at a time.
  - **Helpers save money only when each gets a small part.** Not a fork, which always runs on the lead's model and effort. Ordinary helpers don't share a cache, so two that read the same file both pay for it: give them parts that don't overlap. Start an ordinary agent, name the lines or files it reads, and give reading and checking to a cheaper model. Judgment stays with the lead.
  - **Work out the cost before launching:** agents, times the tokens each will read, plus what they'll write. Tell Sean first when it could use a large share of the usage window. Never spend his usage credits without his yes.
- **The Frontend Design session** (builds with a UI) — a fresh Claude Code session Sean opens from a brief and kickoff the orchestrator wrote. It owns the comment loop with Sean for all of Phase 1b, and it may fan the building out to peer agents or a Workflow. It is never the orchestrator's own context, so back-end planning and design stay apart.
- **Sean** — the human. He starts the gates, he approves the front end, and he judges the built site at his everything pass on the dev deployment.

## The documents

- **`vX_X_X_BUILD_PLAN.md`** — the build plan: the whole plan, in one document. **"Review the build" means the build plan plus the whole Frontend Design set, always.** Besides the slices, it holds two sections:
  - **The front end** (a build that runs Phase 1b). Written at the fold, it points to `INTEGRATION.md` for the surface-to-file map and plans how the front end connects to the data. It records two pins: `frontend/` at the commit Sean approved, or at the fold that last re-pinned it, and the other four files of the set at the commit that last changed them. It also holds the everything-pass list (§ The Frontend Design seam). A build that skips Phase 1b records the skip, with its reason, here.
  - **Testing:** what gets tested, how, and against what. A section of the plan, not a separate document.
- **The Frontend Design set** (builds with a UI) — exactly five things, unversioned, in the project's `assets/docs/design/` (`~/.agents/protocol/DIRECTORY_PROTOCOL.md`): `data-flow.md` (declared in Phase 1), `brief.md`, `INTEGRATION.md` (the surface-to-file map, its one source, plus the session's Decisions section), `BACKEND_NEEDS.md`, and the approved front-end files in `frontend/`. Other files in that folder (funnel folders, `COMPOSITE.md`, the anchor, `EARLY_PASS_BRIEF.md`, `EARLY_PASS.md`) are inputs, not the set.
  - The set stays in `assets/docs/design/` and is never copied into the build plan's `archive/vX_X/`.
  - At each MINOR or MAJOR copy, `git diff` of each part against its pin must come back empty. A difference means a change landed outside a fold. Treat it as a finding: review it, fold it, and re-pin.
- **`vX_X_X_REVIEW_PROMPTS.md`** — copy-paste-ready blocks, one per angle. Current-only, regenerated every round, never hand-edited into a stale hybrid.
- **`vX_X_X_PREGATE_{BUILDER,VISITOR}.md`**, and `vX_X_X_FOLD.md`, with each finding's disposition — the pre-gate record, kept standing. A fold check writes `vX_X_X_FOLD_CHECK.md`.
- **`vX_X_X_REVIEW_{A,B,C,D}.md`** — one findings file per pass, written by the reviewer. Kept standing forever, never renamed, never deleted. This is the audit trail.
- **`_RATIONALE.md`** and **`_KICKOFF_PROMPT.md`** — written at the very end. No version number in the filename.
- **`assets/docs/archive/REVIEW_REPORT.md`** — how the reviews went, at this same path in every project, so another project finds it fast. The orchestrator adds a row as each round ends (`~/.agents/tools/round_times.py` reads the times from the transcripts) and writes its At a Glance when the gates close. Start from `~/.agents/templates/REVIEW_REPORT.md`.
- **`assets/docs/GOALS.md`** — what the project is FOR.
- **The living architecture document** — the system as it actually is. Read first by angle C; brought current after execution.

Every one of these documents follows the writing standard in `~/.agents/AGENTS.md` § IX, findings files included. Agent-to-agent documents get no looser style. The only exemptions are code fences, byte-exact anchors, and the verbatim prompt blocks.

---

## Goals are load-bearing

Goals usually start from the first document that pitched the project or the build — high-level requirements, or just descriptive UI/UX writing about what the thing should feel like to use. More north stars surface as the plan deepens. **GOALS.md accumulates; it is never written once and closed.**

**The entire plan is built around the goals, end to end, and the goals are the lens EVERY review reads through** — the orchestrator's own self-review, both pre-gate reviewers, and every formal angle alike.

Without them a reviewer has no way to tell absence from intent, so it reads missing functionality as a deliberate design choice and reports clean. That is not hypothetical: a checkout flow with no coupon field; a text box with no spell-check. **Those are gaps, not decisions** — and only a reviewer holding the goals can tell the difference.

The same failure has a UX-shaped twin: a planner or reviewer meets a surface whose data shapes were never pinned and declares it "unscoped" — when Sean's prose describes its whole behavior somewhere in the corpus. **Before any surface is called unscoped, data-free, or pending, harvest the corpus for his written descriptions of it** (the architecture doc's Functionality & Experience Specification first, then the archive rounds). The only valid gap-flag shape is "described behavior X lacks endpoint/envelope Y."

They pay a second dividend: with the goals at hand the orchestrator can usually answer a fork question itself instead of stopping the loop to interrupt Sean.

One line of history worth keeping — angle A began precisely to flesh out needed functionality and confirm the logic was sound. It worked, and every other angle exists because it worked.

---

## Phase 1 — Planning

**Precondition:** a concept document, high-level requirements, or an update plan exists. Anything versioned at this stage is below v1.

**Actor:** the thread that starts the work. **That thread becomes the named Build Plan Orchestrator** and stays the orchestrator for the life of the plan.

1. **Fold the concept document into `GOALS.md` first — and its descriptive UX/UI writing into the architecture doc's Functionality & Experience Specification, faithfully.** Take it through the intake ledger first (`AGENTS.md` § V, "Ledger his notes before you plan from them"): saved byte-exact, ledgered, and cold-checked before anything is routed. The twin capture (`AGENTS.md` § V): GOALS keeps the why; the spec section keeps the described behavior and feel per surface, in Sean's words. A new initiative inside an existing project arrives with its own concept document or requirements exactly like a new project does — that is a new north star to accumulate, not just build-plan content (`GOALS.md` never resets; see § V). Then write the build plan beginning at **v1.0.0** from those same requirements, with the now-current goals at the forefront.
2. Run deepening sessions: research, apply findings, surface decisions, push the plan as far as it will go. **Each session that meets its goals bumps PATCH.** Skipping the bump destroys the ability to say which version a finding was written against, and a finding validated against the wrong version is worse than no finding.
3. **For a build with a front end, also:**
   - decide first whether the build needs Phase 1b. It's skipped only when the build adds no new front end, or the UI change is a small tweak. Record the skip, with its reason, in the build plan's front-end section. Phase 1b builds only the surfaces that need Sean's visual review; everything else is written in the build plan. The rest of this step is for builds that run 1b;
   - if `assets/docs/design/` holds a previous initiative's work, move it before any other write to `design/` in the new initiative, an early pass included. Move all of it except `archive/` (the set, `EARLY_PASS.md`, funnel specs and folders, and the anchor) to `assets/docs/design/archive/vX_Y_Z/`, named for that initiative's last build-plan version. Copy the anchor back out if the new initiative keeps the look. If it changes surfaces that already shipped, seed `frontend/` with the app's current files for those surfaces, at a named commit given in the brief, so fixes made after the last build aren't lost;
   - declare the data contract, `assets/docs/design/data-flow.md`: every surface's entities, fields, and actions (`~/.agents/design/FRONTEND_DESIGN.md` § The one invariant);
   - run the functionality-design pass (under Phase 2) on any novel logic, so the front end is built against settled logic;
   - run the early pass on any flow that is genuinely undescribed (§ The Frontend Design seam). It's optional, not the default, and can run at any point in Phase 1, before or during deepening. Its actor is a fresh design session the orchestrator writes a kickoff for, like the Frontend Design session;
   - set the look: run the design funnels when the direction is open (`~/.agents/design/DESIGN_FUNNEL.md`), then distill the anchor (`tokens.css` plus `controls.html`). A human-direct session or a locked brand doc can supply the anchor instead.

**Exit condition:** the orchestrator judges the plan deep enough for formal preparation, with step 3 done for a build with a front end. A build that runs Phase 1b goes there next; any other build goes to Phase 2.

## Phase 1b — Frontend Design

**Precondition:** Phase 1 exited, with its step 3 done: `data-flow.md` declared, novel logic designed, and an anchor in place (from the funnels, a human-direct session, or a brand doc).

**Actor:** the Frontend Design session (see The cast), working from a brief and kickoff the orchestrator wrote. Sean reviews and comments on artifacts. The orchestrator runs the fold. Full method: `~/.agents/design/FRONTEND_DESIGN.md`.

1. **Brief:** the complete UI build list, the harvested per-surface behavior, `data-flow.md`, the funnel picks, and the anchor (`tokens.css` plus `controls.html`).
2. **Build and polish:** the funnel pieces become one real front end, written as files in the repo and published as artifacts. Sean comments until he approves it. This is where polish happens, while it's cheap. Any edit Sean made directly on an artifact is read back, diffed against the repo files, and committed before he approves. His approval names that commit.
3. **The fold:** the line-by-line trap hunt over every front-end file, then every entry in `BACKEND_NEEDS.md` folded into the build plan or rejected in writing, then the build plan's front-end section written with the files pinned. A pre-gate review follows, as after any significant fold, and the fold bumps PATCH.

**Exit condition:** all five hold. Sean approved the front end by a named commit. Every back-end need has a written disposition. The front-end section is written and pinned, the architecture doc's design-system section is current, and the session's Experience Notes are harvested into the Functionality & Experience Specification. The pre-gate review's findings are folded. PATCH is bumped. Then Phase 2 opens on the whole plan, front end included.

## Phase 2 — Pre-gate: cheap reviews first

**Precondition:** Phase 1b exited, or Phase 1 exited for a build that skips 1b. **Actor:** the orchestrator, plus the two pre-gate reviewers.

1. **Compact the orchestrator forward.** The fresh instance runs a **self-review**, validates its own findings against live text, folds the real ones, and repeats until a pass returns nothing that survives validation.
2. **Always a pre-gate review after any significant fold.** Validate, fold, repeat until they return only polish. When a round's findings are few and narrow, scope the next pair to what the fold changed, and say in its brief that the narrowing is deliberate. Never narrow their bar to reach the gates sooner: a gap fixed here is cheaper than one the gates find, and it leaves the gates room to find what only they can.
3. **The build's code is written and run here.** Every script the build needs is written as a file beside the plan (`archive/vX_X/code/`, laid out as it will sit in the repo, pinned like the front end), then run in a throwaway clone with the plan's own printed commands. The builder reads it as code and tries to break it, and the visitor walks the finished result. On the portfolio build, three review rounds had ended on polish over scripts described only in words. Writing and running them then found six load-bearing defects, and about a dozen places where the words were wrong. The next round, told to work every control by touch and keyboard, on every screen at every size, and to load each page cold, found nine more in front-end files that every earlier round had passed. So brief the visitor's walk that way from the first round, not the last.
4. **Each round builds on the last.** Two things are kept beside the plan for the reviewers, outside the build's own files:
   - **The finished build,** left by the fold, so no reviewer builds from scratch without a reason. Keep it where a restart can't reach it (on a Mac, `~/Library/Caches/<project>-review/`), never in the scratchpad: a restart wipes that folder, and did, twice, on the portfolio build.
   - **The review kit** (`archive/vX_X/review_kit/`): helpers, pictures for judging by eye, a safe rehearsal of the printed commands, and a README that lists every question already asked and what answers it. Reviewers read it first, then spend their time on new questions. A reviewer never reruns a shared check that's already printed, and never works only from the kit: a new question gets a new script, and each report lists the scripts its author wrote and why.
   - **The fold moves the reusable ones in.** A script that would be written again next round joins the kit, or the build's own checks if it can pass or fail. It's run on the broken version first, to see it fail. On the portfolio build, 11 agents had written 223 one-off scripts, many of them the same, while the next round's load-bearing findings came from questions no shared script asked.
5. **Each completed loop bumps PATCH.**
6. **Completion prep:** bump **MINOR** so the formal reviews open in a fresh `assets/docs/archive/vX_X/` → generate `REVIEW_PROMPTS.md` at the same version.

**Exit condition:** self-review and pre-gate review both exhausted, MINOR bumped, prompts generated.

**The functionality-design pass — when the logic itself is not settled yet.** Review *validates* a plan; it does not *design* one. When a slice carries genuinely novel functional logic — a flexible payment schedule, a collaborative editing model, anything where "how it should work" is still open — trying to evolve that logic through review folds is using a proofreading tool to write the chapter. Each reviewer sees a different corner, the folds pull in different directions, and the design never coheres.

**When it runs.** For a build with a UI, run it at the end of Phase 1, before Phase 1b, wherever deepening has shown logic that is not designed yet, so the front end is built against settled logic. For any build, when the self-review or the pre-gate review here surfaces "this logic is not designed yet" — and they usually will — **run it right here**, before the formal gate opens. If it changes a surface Sean already approved, that change is a plan edit in the same fold (§ The Frontend Design seam, "Folds that touch the approved front end"). A peer instance whose only job is to design how the feature works, emitting one focused design document, which then folds into the build plan and the architecture doc. Run a pre-gate review on the result, and only then proceed.

It fires only for slices with real novel logic; infrastructure and mechanical slices do not need it. It is distinct from the gate (design versus validate) and distinct from Frontend Design (functional logic versus the front end — different axis). It can run alongside the early pass, since walking a flow often shows what logic is undesigned. One constraint it imposes upstream: the schema a novel feature will need must be made **accommodating at its foundation slice**, even before this pass runs, so the eventual design lands without a migration.

**Hard rule: the gate is never the first reviewer.** When basics reach the gate, an expensive round and Sean's loop-time get spent rediscovering what a self-review would have caught for nearly nothing — and the round comes back so full of noise it buries the findings only the gate could have found.

---

## Phase 3a — The A loop

**Precondition:** Phase 2 exited. **Actor:** Sean, with the file and block the orchestrator prepared. What comes back is validated and folded (§ Orchestrator hygiene).

**Angle A is COLD / SELF-CONTAINMENT / COMPLETENESS.** It gets **one file: the whole build** — **and NO repository access.**

**The one file** is the build plan, followed by every file the build reads, ports, or runs, word for word, each at its pin: the front-end files, the data contract, the surface map, the schemas and tables, and the architecture doc's Functionality & Experience Specification and design system. `~/.agents/tools/one_file_plan.py` builds it from a short list kept beside the plan (`A_FILES.txt`), checks every part against git, and prints what is left out and why. The separate files stay separate in the repo, because Sean reviews them by eye and the build ports them; the one file is a generated copy, never edited and never committed. Leave out what the build doesn't use: a brief the plan overrides, a needs list the plan already disposed of, preview-only files, and architecture sections describing what the build replaces.

**The absence of the repo is the entire point.** A reviewer that cannot open a file cannot quietly fill a gap from the code, so wherever it gets stuck is exactly where the builder would have had to guess. Being *told* not to look isn't enough: it fails silently and invisibly. So A runs where it *cannot* look.

**How A runs.** Sean runs it by hand in claude.ai: one upload and the pasted block, in a new plain chat each round, on Opus at its highest thinking, with web search and connectors off. Never a Project, since a Project searches large knowledge instead of reading it. The orchestrator puts the one file and the block in a folder of their own, and Sean downloads the findings file. claude.ai and Claude Code share one usage limit, so a round starts at the top of a window.

**Why not a locked run in Claude Code.** It was tried on the portfolio build (`claude -p --restricted`, told to split the file among helpers), and three runs gave no result. The third cost about $58 at API prices in 24 minutes. The file was about 350,000 tokens. Its ten helpers each read far more than a small part, filled up at 370,000 to 390,000 tokens, were compacted, and began reading again, all on Opus at maximum effort, with a checker to follow for each. `--restricted` ignores the settings file that allows 1M before compacting, which is the likely reason (not proven). The untried alternative is a peer agent defined in `.claude/agents/`: `tools: Read, Glob, Grep, Write`, `omitClaudeMd: true`, its own `model` and `effort`, and a `PreToolUse` hook that blocks any read outside its folder. Unlike a locked run, it can pick up again after a usage limit. Plant a file it shouldn't be able to read and ask for it before trusting the hook.

**How to tell that A is working.** Pre-gate reviews are thorough now, so a first round that returns only polish can be a good sign. It can also mean the reviewer missed things, and from the outside the two look the same. So a thin first round gets a control: run the same setup on an earlier version of the one file whose load-bearing defects are known and can be found by reading it. If it finds most of them, the result stands. If it misses them, the round can't be trusted, so it runs again in a new chat. Record both results here, with the date.

**Every reviewer, every angle, writes `vX_X_X_REVIEW_<angle>.md` ending in exactly one verdict:**

- **READY TO BUILD**
- **NEEDS ANOTHER PASS**
- **NEEDS ANOTHER PASS (NARROW)** — "almost there, bounded area left." NARROW is load-bearing rather than a softer failure: it triggers the condense pass and lets the next pass be scoped tight instead of re-sweeping to re-find what everyone already knows.

**The loop, in order:** findings to the orchestrator → it makes the call on each load-bearing one → a fresh fold agent validates every finding against the live text and folds the real ones → a fold check → fix what it finds → regenerate `REVIEW_PROMPTS.md` → bump PATCH → run A again.

**The fold check.** Before the gates, the pre-gate review is the deep one, so it's slow on purpose. Inside them, the gate is the deep review: it reads everything fresh each round. What's needed between rounds is narrower, so it has its own name, to keep it from growing back (Sean, 2026-12-14: "we want to make sure that folding in findings doesn't break anything but don't want to get bogged down").
  - **It reads** the fold record, the diff since the last reviewed version, each changed file whole, and whatever else names or uses what changed.
  - **It asks:** does each fix cover every case of its rule, not only the one the finding named? Did it break what it touches? Does the plan still say one thing, with its numbers, pointers, and pins right? Can each new check fail?
  - **It doesn't** reread the whole plan, rewalk the whole build, rerun checks the fold already printed, or look for new gaps. It reports one if it trips on it.
  - **Size:** one agent, with a helper for each changed area, at the same time. Aim for 15 to 20 minutes. A fold that only changes words needs a read of the diff by the orchestrator, and no agent.
  - **If it finds something load-bearing,** that gets fixed and only that fix is checked again. Then the gate runs.
  - **When a fold is large** (a slice redesigned, a new surface), call it what it is, and run a full pre-gate review.

**Loop exit condition: A returns READY TO BUILD.** Do not advance on anything else. Advancing on a NEEDS ANOTHER PASS with "we'll catch it in B" does not work — B reads with the repo open and will fill the gap from the code exactly the way the builder would.

**Expect convergence to be non-monotonic.** A clean-looking pass can still surface something, and **a fix can create the next finding** — a fold that closes one gap has been the direct cause of the next round's bug, including a data-loss bug introduced by the previous round's own repair. That is why the exit condition is *a fresh pass that finds nothing load-bearing*, never *it feels close*. It is also why **every** fold is checked, not only the ones made while first drafting: what just changed is exactly what to look at, and it's cheap insurance against a regression the fold itself created. The check stays advisory. It's a backstop, never a substitute for the gate.

**The condense pass** runs when the next A looks like it may be the last. Rounds of surgical edits leave stray references to removed sections, notes that were true two versions ago, dated mentions, and accumulated version history. **Strip the archaeology** — it is the wrong context for an executable plan, and it is precisely the material a builder misreads as current instruction. Then a fold check against the version before it, for anything lost, then a straight **end-to-end read** to confirm the plan still flows as one document.

**On READY:** bump **MINOR** and copy the build plan into a new `vX_X/` directory — a clean workspace for B, C, and D. Copy it as a fresh document, not a patched one: anything that still reads as edited over gets rewritten clean, and the rewrite gets checked for accuracy (`AGENTS.md` § X).

## Phase 3b — B / C / D, in parallel

**Precondition:** A returned READY and the new workspace exists. **Actor:** three peer agents, each launched from its verbatim block. All three get the full repository plus the build plan and, for a Phase 1b build, the whole Frontend Design set.

- **B — fidelity.** Every quoted before/after block **byte-matches** the real code; every new block applies cleanly and references only things that exist. The same bar applies to the decided blocks in the front-end section. A before-block that drifted by one character turns a mechanical apply into a debugging session the builder was never scoped for.
- **C — integration.** Reads the **living architecture document first**, then checks scoping, idempotency, auth, resource caps, conventions, conflicts, and stale pointers. **C audits the pipes** — whether a call can happen at all: routing, rewrites, auth gating, ordering, platform limits.
- **D — contract seam.** **D audits the payload** — what the call carries: shapes, fields, ownership, mock fidelity.
  - **Always**, D walks every surface against every endpoint **in both directions**: each surface's data need traced to a providing endpoint, each endpoint's response traced to a consuming surface. Orphans either way are findings. **Exempt machine-called endpoints — webhooks, crons, OAuth callbacks — up front in the prompt**, or round one burns itself out on false orphans and the real ones drown in the pile.
  - **Once real UI spec exists**, D also reviews design correctness: renders right, accessible, responsive, matches the front-end files at their pins. After Phase 1b that spec is the approved front-end files, part of the plan, so D checks that the plan connects them to the data exactly as `data-flow.md` and `BACKEND_NEEDS.md` say.
  - **Watch D's yield** (Sean, 2026-12-02). With the front end designed and folded before the gate, D may find less than it used to. It stays, because it is harmless. Record its findings count, and how many were load-bearing, in the orchestrator's memory for each round, so a later protocol change can be decided from evidence.

**Cross-lane findings get reported anyway**, tagged with the lane that probably owns them; the orchestrator assigns lanes at fold time. A reviewer that suppresses an out-of-lane finding because it is not "its job" is the specialization failure the three-part lens exists to prevent.

**Angles close one at a time, not in lockstep.** An angle that returned READY re-runs **only** when a fold lands in ITS lane, and then it is scoped narrow: told it already passed, given the named change, asked to confirm only that, and told **explicitly that the narrowing is deliberate and is not a violation of the don't-shrink-scope mandate.** Omit that last sentence and a well-instructed reviewer obeys the standing mandate, re-reads everything, and manufactures a fresh pile of work on a document that was already clean.

**Loop exit condition:** all three return READY, with a fold check after each fold. No full review follows: the gates have just read the whole plan, and every fold has been checked (Sean, 2026-12-14). When B, C, and D's folds land in the same round, one fold check covers them together, since their changes meet in one document.

## Phase 4 — Final cuts

**Precondition:** every angle READY, the last fold checked. **Actor:** the orchestrator.

The cut is a clean rewrite into a fresh document, never a round of deletions over the reviewed text, and its accuracy is checked against the reviewed plan before the handoff.

Strip everything that is the wrong context for the *execution* orchestrator: changelog, provenance, slipped-scope rationale, resolved edges, owner-decision tags, review framing, excess prose. **Keep the byte-exact anchors** — those are the load.

Move substantial rationale to a sibling **`_RATIONALE.md`**, with a note in the build plan telling the reader not to open it unless they must. Broad context helps an LLM but must not be *forced*: near ~100k tokens the plan has to still feel manageable to the agent executing it.

**This cut drives a MAJOR bump.** The document stops being a plan and becomes an execution artifact. It ships with a **recommended orchestration pattern**, so the execution agent starts elevated instead of designing its own parallelism cold at the moment it should be building.

**Exit condition:** MAJOR bumped, `_RATIONALE.md` and `_KICKOFF_PROMPT.md` written, `REVIEW_REPORT.md`'s At a Glance written, plan handed to execution.

---

## The reviewer prompts

Auto-generated. **Never hand-written per round, never assembled by Sean** — hand-assembly is where a landmine ledger goes missing or a stale charge survives a version bump.

One fully self-contained copy-paste block per angle, each carrying inline:

**1. The three-part lens — all three parts, in every angle's block.**

- **(a) The goals / north star, as the value lens.** Can a user actually do this, with the least friction? A capability that reads "covered" but is not truly drivable is a real gap.
- **(b) The broader mandate.** The north star is the primary *functionality* lens, **NOT a filter on what counts as a gap.** Search the whole build, every element. Explicitly **do not neglect the front end** (its section and its files) even if you are "not the design reviewer" — the value is many eyes on the whole, not tidy specialization. Hunt anything not truly exclusively-executable, any unvalidated assumption, and any design-correctness failure: a spec that applies cleanly but renders wrong is a defect.
- **(c) Read in full, co-design, flag-don't-assert.** Read every provided document end to end; **do not ration tokens** — grep-reading has produced real mis-diagnoses. **Co-design rather than audit:** a gap is a gap whether it is a flaw in what was written or something the build should address and simply omitted. When a finding depends on runtime or code you cannot see, **FLAG it as needing verification; never assert "broken."** Whole rounds have been lost to confident broken-calls the code then disproved. The orchestrator validates every finding before folding.

**2. The landmines ledger — "Settled, do not re-raise."** Verified findings from prior rounds. Current-only and bounded: a superseding fold **REPLACES** its entry and never appends a contradiction, because a ledger holding both sides of a settled question is worse than no ledger. **Inline the full ledger inside EVERY angle's block — the duplication is deliberate.** A block gets copied out on its own, and a shared ledger at the top of the file has been missed at launch more than once; a review run without its landmines burns an entire round rediscovering settled truth. **Every fold updates every copy identically.**

**3. The angle's specific charge.**

**4. The explicit instruction to WRITE the findings file, and exactly where.**

**5. What that angle is handed.** A reviewer never opens a file it was not given, and angle A physically cannot. For A, **that is one file, the whole build** (§ Phase 3a), never pasted and never a folder of pieces. The block says what its parts are, and the file's own list names each part and what is left out, so the reviewer can say when something is missing rather than quietly reviewing a partial build.

**6. No manufactured persona.** Lead with the task and the lens, not "you are a senior engineer." The model gets its role from context; the costume only displaces real instruction.

**7. A self-review before the file is written.** The reviewer thinks as it reads, drafts its findings, then checks its own work: every finding against the text it rests on, its coverage of the whole packet, and one more walk through the build as the person who has to execute it. It writes the file only when a sweep adds nothing that survives its own check. Each finding carries its evidence and a confidence mark, and the file ends with a coverage list. Without this step, a first draft goes out as the final file: false findings cost the orchestrator a validation each, and a skimmed section reads exactly like a clean one. Sean, 2026-12-09: "we should encourage them to think and review their work to be thorough."

**For a DELTA build on a shipped, tested system, every block says so:** the current system is the fixed substrate, review the delta and whether it fits, do not re-litigate settled shipped behavior. Without that line, reviewers manufacture blockers out of proven production code and the round returns nothing usable.

**The loud repeated instructions — read in full, don't ration tokens, don't shrink scope, flag-don't-assert, check your own work — are counter-reflex instrumentation.** They read as redundant because they are fighting a default. Never trim them for tidiness; the tidy-up reopens exactly the narrowing they were written to beat back.

### The per-block skeleton the generator fills

```
### ANGLE <X> — <CHARGE NAME>   [build vX_X_X]

WHAT YOU ARE HANDED
- <exact filenames of every doc in this packet; for A, the one file and what its parts are>
- <repo access: full repo | NONE — and, for A, why none>

NORTH STAR / GOALS
<GOALS.md, inlined, without its "How Decisions Get Made" section>
Read this as the VALUE lens: can a user actually do this, with the least friction?
A capability that reads "covered" but is not truly drivable is a real gap.

MANDATE
The north star is the primary functionality lens, NOT a filter on what counts as a gap.
Search the whole build, every element. Do NOT neglect the front-end section and files
even if you are not the design reviewer. Hunt: anything not exclusively-executable, any unvalidated
assumption, any design-correctness failure (applies cleanly, renders wrong).

HOW TO READ
Read every provided document end to end. Do not ration tokens. Do not grep-read.
Co-design, do not audit: a gap is a gap whether it is a flaw in what was written or
something the build should address and omitted.
If a finding depends on runtime or code you cannot see, FLAG it for verification.
Never assert "broken."

HOW TO WORK
Before you start, list every document, slice, section, and front-end file in your packet.
Think as you read. After the first full read, draft your findings, then review your
own work before you write the file:
- Check each finding against the text it rests on. Quote the line, or name the
  section. Drop any finding the text disproves. Mark any you can't confirm as FLAG.
- Check your coverage. For each item on your list: did you read it closely and test
  it against your charge? Re-read anything you skimmed, and add what that turns up.
- Walk the build once more as the person who has to execute it, start to finish.
  Note every point where you would have to guess, look elsewhere, or stop.
- Use helpers if you can start them. Read the plan whole yourself. Give the other
  parts to helpers by area, run them at the same time, and have each one check
  another's findings against the text.
Repeat until a full sweep adds nothing that survives your own check. Then write.

SETTLED — DO NOT RE-RAISE
<the full current landmines ledger, inlined here, identical in every block>

[DELTA BUILDS ONLY]
The shipped system is fixed substrate. Review the delta and whether it fits.
Do not re-litigate settled shipped behavior.

YOUR CHARGE
<the angle-specific charge>

OUTPUT
Write your findings to: assets/docs/archive/vX_X/vX_X_X_REVIEW_<X>.md
Rank the gaps by how likely each is to derail the build: location, what is wrong or
missing, the concrete fix, the evidence (the quoted line or the section), and a
confidence mark (CONFIRMED in the text, or FLAG for verification).
Add the single most important "if you fix one thing" insight.
Add a coverage list: every item in your packet, marked read closely.
Write it for any reader: categorical headings, short sentences, no em-dash run-ons,
at most one emphasis per bullet, each formatting device used for one purpose.
End with exactly one verdict line:
READY TO BUILD | NEEDS ANOTHER PASS | NEEDS ANOTHER PASS (NARROW)
```

---

## Peer agents — five guardrails

1. **The verbatim block IS the entire prompt** — byte-for-byte, nothing prepended, appended, or trimmed. An orchestrator "tightening" a reviewer's prompt at spawn time is the conflict-of-interest leak: the author of the plan quietly shaping what its critic is allowed to see.
2. **A new instance per pass.** A reused instance defends its earlier read instead of finding the gap.
3. **Independent findings transport.** The reviewer writes its own file. **Sean reads the FILE**, never the orchestrator's summary of it; verdict lines are quoted verbatim in chat. A summarized finding is a finding filtered by the party being reviewed.
4. **Every launched pass is numbered and kept standing — none discarded.** A crashed pass is recorded as crashed. A pass that returns nothing at all, not even polish, is suspect: record it, and run a fresh one. This kills verdict-shopping, and the standing trail is an audit log Sean can count.
5. **Sean starts the gates once.** One kickoff covers the loop: A until READY, with Sean running each A round, then B, C, and D, each round logged with its verdict line quoted. The loop never skips a gate, never calls a round READY that its reviewer didn't, and stops for Sean if a round shows the plan's goals need to change.

## Orchestrator hygiene

- **Immediately after each fold, its check, and the new prompts, compact** — with a forward-looking note written *as if the reviews just prepped are already done*, so a later resume returns a correctly-compacted orchestrator rather than one re-prepping work it already dispatched.
- **Let the orchestrator write its own compact note.** It knows what it is carrying; a note written for it drops the thing it was about to need.
- **Delegate the fold, keep the calls** (Sean, 2026-12-13). A new peer agent per round validates the findings, folds the real ones, and writes a fold record: each finding, fixed and where, or rejected and why. The orchestrator decides the load-bearing calls before it starts and reads the rejections after. Two things follow:
  - the loop can fit in one session, since only short reports reach the orchestrator. A session per round is no longer the rule. Compact when the context needs it;
  - the plan's owner no longer rules alone on criticism of its own plan, and the fold check (a pre-gate review, before the gates) checks the fold agent's work.
- **Mind the usage window.** A limit stops running agents, and a peer agent resumes from its transcript when messaged. With usage credits turned on, nothing stops: the work goes on and spends them.
- **Keep memories throughout.** The loop is far too long for one context, and a context that fills mid-round starts summarizing the plan from memory instead of reading it.
- **Each round ends with a compact argument,** so the next one starts clean. Err toward one round per compact whenever the round also carried folds. If the session ends mid-loop, it hands Sean the kickoff that resumes it.

---

## The Frontend Design seam

Nearly every build with a front end goes through **Frontend Design** (Phase 1b). It runs inside Claude Code, with the artifact and `/design` tools that now live in every Claude chat: the session builds and polishes the real front end, Sean comments on artifacts, and the result is baked into the plan before the gate. The full method is `~/.agents/design/FRONTEND_DESIGN.md`. What belongs here is where the seam lands in the build sequence.

**The order:** planning basics → design funnels (when the direction is open) → Frontend Design → the fold into the build plan → the gates → one execution orchestrator, following the build plan's orchestration pattern, then testing, then Sean's last review on the dev deployment (`design/FRONTEND_DESIGN.md` step 7), where his notes are fixed in code. There is no new design phase after the build.

**There are TWO seams. Frontend Design is the main one, before the gate. An early pass can come first.**

### The early seam — a walk during planning

**A prototype is a gap-finding instrument, and it finds a class of gap that no review can.** Writing an end-to-end UX/UI description and building a prototype are **the same mechanism**: both force the *sequence* of a user's experience, and implied back-end decisions live in the sequence. **A review reads a plan. A prototype walks it.** A plan can pass every angle and still be missing an entire workflow, because no reviewer was ever made to move through it as the user.

**Run the early pass when**: a surface's behavior is described but its flow has never been walked · the owner cannot produce the prose (it is expensive and not summonable on demand) · or an agent is about to make flow-shaped decisions that only look like detail decisions. Full mechanics, including the `PROVISIONAL` data-shape carve-out and its four conditions, are in `FRONTEND_DESIGN.md` § The early pass.

**The early pass is NOT the default, and reaching for it by reflex costs a round.** Skip it whenever the UI needs are already defined — which, once Sean has written his descriptive UX/UI prose, is the normal case rather than the lucky one. His lived experience across builds up to and including an entire storefront admin back end: the ordinary design arrives final or near-final and its back-end needs are minimal, so an early prototype round would have been a step backwards. Route to it only when a flow is genuinely undescribed. And if a live Frontend Design session reveals mid-flight that the shape is moving under you, back up to the early pass *then* — that call reads far better from inside the session than from the planning thread guessing at it in advance. To back up: the Frontend Design session pauses those surfaces, lists them in a Moving Surfaces section of `INTEGRATION.md`, commits, and tells Sean, who takes it to the orchestrator. The orchestrator writes an early-pass kickoff and `EARLY_PASS_BRIEF.md` for just those surfaces, folds the findings into `data-flow.md` and `brief.md` (a PATCH bump), and Sean resumes the session from the updated brief. Approvals Sean already gave on unaffected surfaces stand.

**The trap it prevents, stated plainly because it has already cost a project a round**: an agent planned a whole client-facing negotiation workflow and surfaced one narrow fork — whether two fields were editable. The owner answered the field question correctly, with no idea a workflow had been decided. **When a fork question is about one control inside a flow nobody has walked, asking it is worse than not asking, because a confident answer to the small question reads as sign-off on the large one.** Ask for the walk instead.

**Expect the plan to move, and price it correctly.** Findings that supersede careful work are the method succeeding. A decision revised before code exists costs a paragraph; the same decision revised after the back end is built costs a rebuild. The "we already decided that" reflex is the cost of the old ordering, not evidence of waste — and the reviewer or planner feeling it is usually the one who did the superseded work.

### The main seam — Frontend Design, then the fold, then the gate

**The gate certifies a plan that already contains the front end.** Frontend Design produces real front-end files that Sean has approved. The fold makes them the build's byte-exact source: the build plan's front-end section references them by pin rather than inlining them, with every back-end need disposed of. The build ports them from the pin. After a re-pin mid-build, the executor re-applies the changed files from the new pin, as the fold that re-pinned them says. Only then does Phase 2 open. Reviewers then read three things together for the first time, so each can be checked against the others: the front end, the data contract, and how the front end connects to the data.

**Inside the build, the front end usually integrates last,** in dependency order, because it sits on the data layer. Some testing happens earlier through APIs and JS, and that is fine. Because the front end was polished hands-on before the gate, the final test pass mostly verifies how the front end connects to the data.

**Back-end needs.** Building the UI surfaces back-end needs nobody planned — the act of making the interface pushes a requirement into existence. The canonical case is a temperature *readout* next to the change-temperature dial in a climate-control UI: obvious the moment it is drawn, invisible in every prior pass. The Frontend Design session knows what is in the build from the carefully assembled brief, so it details these precisely and may propose solutions.

**Disposition, at the fold, by size:**

- **Small → fold it.** A field, a state, an endpoint parameter: written into the build plan like any other fold.
- **Large → back up.** Deepen the affected slices, research if needed, and run the self-review and a pre-gate review on them before Phase 2 opens. The mistake would be patching a large back-end need in as a paragraph because the phase was nearly done.

**Folds that touch the approved front end.** Before the build, a gate finding, a functionality-design pass, or a large back-end need may change an approved front-end file or `data-flow.md`. The front-end files are part of the plan, so that change is found and fixed during review, as a plan edit. The fold that makes it edits the file, re-pins it in the build plan's front-end section, and is checked like any other fold. There's no separate pass back through Frontend Design, and nothing waits on Sean mid-run (`AGENTS.md` § V). **The everything-pass list:** each such change he'd judge by eye gets one line in the front-end section, and he sees them at his everything pass on the dev deployment.

**A gap found during the build is a plan bug,** not a reason to redesign. The executor finishes its current unit safely, stops, and commits the gap with a descriptive message (`AGENTS.md` § III and § VI). The orchestrator folds it, bumps PATCH, and re-runs the owning angle scoped narrow before execution resumes. If the fix changes an approved front-end file, the same fold edits and re-pins it, listed for his everything pass. A bug found in testing is fixed in code. By then the build has ported the front end, so the app's files are the live copy; record the fix in the build's `BUG_REPORT`, and no re-pin is needed.

**A later polish round, after the build ships, is a new initiative:** its own Phase 1b, fold, and gates, at the size the change needs.

**The takeaway: Frontend Design is the one place that needs more flexibility than the rest of the build.** Everything else is rigid by design. This phase is hands-on and iterative by nature, and pretending otherwise is the error. Its flexibility ends at the fold: what comes out of it enters the gate like everything else.

---

## After execution

**Bring the living architecture doc current as a distinct task, run by a FRESH agent** — never as the tired tail end of the executing session. A nearly-full context summarizes from memory instead of reading, silently drops detail, and the stale lines it leaves behind poison every future cold review that trusts the doc.

The fresh agent reads the architecture doc **end to end, linearly, like a human**; walks the executed build plan and the git history as the change source; and folds changes in with the **actual code as tiebreaker**, citing `file:line`.

Two landmines, both recurring: the doc's **Status/Version header often drifts a release behind the code** — treat it as suspect first, not ground truth. And **stale `file:line` anchors survive code growth** — re-open the file before trusting any cited line.

---

## Appendix — round-handoff templates

Every compact argument and kickoff below also carries the project's decision mode, from its `GOALS.md` (`AGENTS.md` § V).

**Compact argument, review fold.** *"The X-Type reviews are complete and ready to be validated and folded in, driving vN. This needs a thorough understanding of the final state of the docs and of what comes next."*

**Kick-off, review fold.** *"Here are the findings from review number N, X-Type. Check whether they are valid to fold in, driving the build plan to vN, working toward exclusively executable. A fold check follows once the document updates land."*

**Compact argument, peer-run round.** *"The vN packet and its REVIEW_PROMPTS are ready; next is running the B/C/D-Type reviews in-session as peer agents. The session needs the current docs, the five peer-agent guardrails, and what follows the round."*

**Kick-off, peer-run round.** *"Run the B/C/D-Type reviews in-session as peer agents from `<path to REVIEW_PROMPTS>` — each block VERBATIM as the entire prompt, in parallel, a new instance per pass, each writing its own REVIEW findings file. Quote each verdict line verbatim when reporting. Then validate every finding against live text (flag-don't-assert), fold the real ones, run the fold check, update memory, and hand back the compact argument plus the next kick-off prompt."*

**Kick-off, re-scoping an angle that already passed.** *"Angle X returned READY last round and a fold landed in its lane — re-run it scoped and narrowed: name the folded changes, ask it to confirm ONLY those, and state that the narrowing is deliberate and not a violation of the don't-shrink mandate. Do not re-open the full review."*

**Condense pass.** *"The build docs have had many surgical edits over time, leaving stray references and mentions of previous version changes. Condense: remove outdated notes, excess context, and version changelog history. Then a fold check against the version before it, for anything lost, fix what it finds, then a straight end-to-end read to confirm nothing is missing and it all flows."*

---

## Changelog

- **v6.0.0** (2026-12-09) — Renamed from `GAP_REVIEW.md`, and findings files from `GAP_REVIEW_<X>` to `REVIEW_<X>`. One build plan replaces the IMPLEMENT and its addenda. Full history: `protocol/CHANGELOG.md`.
