# v[X.Y.Z] Build Plan

**Initiative**: [what this initiative is]
**Revision driven by**: [initial draft / post-feedback / post-cold-review / review fold / final cuts]
**Required reading first**: `assets/docs/PROJECT_NAME.md` · `assets/docs/GOALS.md` · `README.md` · [`archive/resources/*` as applicable]
**One document**: this file is the whole plan. The front end and testing are sections below, not separate documents. For a build with Frontend Design, the approved front-end files are part of the plan too, kept as files and pinned in § Front end.
**If you find missing context**: the architecture doc is living — confirm with Sean and update it. Do not paper over the gap here.

**This plan is built around `GOALS.md`, end to end.** The goals are what the build is for — every slice below should trace back to one, and anything the goals call for that no slice delivers is a gap, not an omission by design. They are also the lens every review reads through, self-review and formal gate alike.

---

## SETUP

Human-present items only. Everything here is done with Sean in chat, facilitated by this orchestrator, during planning — never handed to a later agent and never scattered into the phases below.

Anything that takes under three minutes does not belong here; it gets done now. Mark each remaining item ✓ with the date as it lands.

**This block is EMPTY before execution opens.** By the time an execution orchestrator reads this document, this section is a record, not a task list — it exists so the executor never has a reason to stop.

- [ ] [item — what it is, what Sean needs to click or approve, what the agent drives]

---

## Roadmap — coarse direction, NOT a build queue

[Where this initiative is headed. Brief. These are directions, not version-ships and not execution units. Detailing all of this to executable depth is the failure mode, not the goal.]

---

## Imminent slice — [name]

[The next coherent execution-boundary chunk, detailed to executable depth: phases, `file:line` specifics, the exact current code and the exact replacement for every edit, verification, rollback, and the subagent groupings the execution orchestrator starts from.]

[Sized by execution boundary — a subsystem, a layer, a file cluster — never by feature or version unit. A slice can be large when that is the coherent boundary.]

[The builder LOCATES and APPLIES. It decides nothing. Every decision here is already made.]

---

## Front end

[For a build that ran Frontend Design (`~/.agents/protocol/REVIEW.md` Phase 1b). A build that skipped it records the skip and its reason here instead.]

- **Pins:** `assets/docs/design/frontend/` at [the commit Sean approved]; `data-flow.md`, `brief.md`, `INTEGRATION.md`, and `BACKEND_NEEDS.md` at [the commit that last changed them, made before this section was written].
- **Surface-to-file map:** `assets/docs/design/INTEGRATION.md`, its one source. Not repeated here.
- **How the front end connects to the data:** [per surface: the endpoint or data-layer call that feeds it, the actions it sends, and the SEAM additions ported from `data.js`, in dependency order. Usually last in the build, since it sits on the data layer.]
- **What ports:** PORTABLE files as-is from the pin; SEAM additions only, never mock rows; ARTIFACT-ONLY never.
- **For Sean's everything pass:** [each change to an approved front-end file made during review or the build that he'd judge by eye, one line each. Shown to him at the last review on the dev deployment.]

---

## Testing

[What gets tested, how, and against what: the checks for each slice, the end-to-end runs against the dev deployment, and any render-tune notes. Testing is part of the plan, reviewed with it, and planned to the same executable bar.]

---

## Later — direction only

[Bulleted direction for what follows. Detail arrives as a slice approaches the gate, not before.]

---

## Cross-references

- Architecture, schemas, glossary → `assets/docs/PROJECT_NAME.md`
- What this project is for → `assets/docs/GOALS.md`
- API docs and service references → `assets/docs/archive/resources/`
- How this plan is reviewed and handed to execution → `~/.agents/protocol/REVIEW.md`
- Filenames, versioning, directory layout → `~/.agents/protocol/DIRECTORY_PROTOCOL.md`
- Branching, deploys, environment keys → `~/.agents/protocol/GIT_AND_DEPLOY.md`
