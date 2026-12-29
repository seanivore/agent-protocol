# Changelog

One line per meaningful change to this protocol. Full history and rationale live in this repository's git log.

Version numbers here track the protocol itself, not any project.

---

## v6.11.2 — 2026-12-29 — Notes written mid-run

- `protocol/DASHBOARDS.md` v2.3.5: a delete uses the `ifVersion` of the archived read. A refused delete means he wrote since: re-read, archive, and treat it as new, never re-read and delete in one move.

## v6.11.1 — 2026-12-29 — One kickoff

- `protocol/DASHBOARDS.md` v2.3.4: the last reply copies the kickoff from the project's `KICKOFF.md`, the same text the dashboards carry, never a hand-written one.

## v6.11.0 — 2026-12-16 — Dashboards built to his model, as he wrote it

**Why**: Sean found, on his first look, entries with several things to finish and no way to complete them, and one button for several tasks; a cold check found more parts of his dashboard model dropped by a paraphrase.

- `protocol/DASHBOARDS.md` v2.3.0: one shared space per entry, with highlights linking to the origin; progress, where checking every part completes the entry; one pointer per task; This week's keep toggle; who each entry is for; the data checked against his words before publishing.
- `protocol/DASHBOARDS.md` v2.3.1 to v2.3.3: approvals need his word, never a tick; the agent's own parts are read-only to him; the strategies space refreshed at every close.

## v6.10.0 — 2026-12-16 — The finished work is checked against his words

**Why**: a session skipped its ledger checks ("his points are already itemized"), built from a paraphrased spec, and ticked its own ledger; Sean found misses on his first look. His words: "If we're policing the creation of directions, we should be policing the application of the directions as well."

- `AGENTS.md` § V, the ledger: step 5, a cold check of the result against his saved words (`CHECK_RESULT.md`), which alone ticks the ledger; no plan skips a step to save time, and no area is exempt for being internal.

## v6.9.0 — 2026-12-16 — Dashboard entries and spaces; zoom, tablets, and embeds

**Why**: Sean worked through the rebuilt dashboards ("much more natural and way faster") and handed over a vocabulary for them, plus post-launch notes on the portfolio: a pinch should only magnify, a tablet needs its own setting, and an embed should show its project exactly as designed.

- `protocol/DASHBOARDS.md` v2.2.0: Entries and Spaces; Got it, More details, and Done on every item; note fields that collapse, grow, and remember; several inbox notes with subject, urgent, and draft; folds closed on load; one type style; board indicators; a strategies space; the diary.
- `design/MOBILE_DESIGN.md` v1.1.0: Zoom, Tablets, and Embedded Pages.

## v6.8.0 — 2026-12-15 — The dashboards become a two-way channel

**Why**: after launch, Sean asked for the dashboards to be "something we can communicate through": he changes things on the page, and the next session reads them, with no copying over. And: "copy concepts across dashboards so they 're familiar and only need to be optimized once."

- `protocol/DASHBOARDS.md` v2.1.0: one component set across every dashboard; one For-you list whose answered rows leave his view; Next session last, as an urgent checklist linking to its rows; wide rows instead of narrow folds with fields; less on screen; his page notes archived word for word before they're applied; files through the `downloads` capability.

## v6.7.0 — 2026-12-14 — Angle A goes back to claude.ai, and helpers get a budget

**Why**: the in-house run cost about $58 at API prices in 24 minutes, with no result, because its helpers took parts too big to hold, were compacted, and read again. Sean: "we wanted them to delegate the work, but why did that happen to mean "not optimize" the work".

- `protocol/REVIEW.md` § Phase 3a: Sean runs angle A by hand in claude.ai, one upload to a new plain chat.
- § The cast: a helper is never a fork. It gets a small named part, on a cheaper model. The orchestrator works out the cost first, and usage credits need Sean's yes.

## v6.6.0 — 2026-12-14 — The fold check, and helpers asked for by name

**Why**: Sean, timing the loop: the checks after a fold had the depth of a full breadth round, at up to an hour each, inside a gate loop that rereads everything anyway. He also asked whether the agents could start their own helpers. They can, and 16 of this project's 375 had. Nobody had told the reviewers to.

- `protocol/REVIEW.md` § Phase 3a: once the gates open, one agent with helpers checks what the fold changed, in 15 to 20 minutes. The full review is for before the gates, and for a large fold. It no longer runs again after B, C, and D.
- **New names.** The breadth pair is now the **pre-gate review**, by **the builder** and **the visitor**. The letters A to D belong to the gates alone, since "breadth A" and "angle A" read alike. Findings files are `PREGATE_BUILDER` and `PREGATE_VISITOR`; past files keep their names.
- § The cast, § The per-block skeleton: reviewers split the reading among helpers and read the plan whole themselves.

## v6.5.0 — 2026-12-14 — One review report per project, at one path

**Why**: round times were never saved, so judging whether the reviews were getting shorter meant rebuilding them from transcripts. Sean: projects often look at "the files of a previous project regarding gate review flow", and a formal report would make "the info [...] faster to identify".

- New template `templates/REVIEW_REPORT.md`, kept at `assets/docs/archive/REVIEW_REPORT.md` in every project: a summary per build, then each round's time and findings.
- New tool `tools/round_times.py` reads each agent's minutes, tool calls, and script count from a session's transcripts.
- `protocol/REVIEW.md` § The documents, § Phase 4, § Peer agents: who keeps the report and when. A review that returns nothing at all is suspect, and gets a fresh run.
- `protocol/DIRECTORY_PROTOCOL.md`: its place.

## v6.4.0 — 2026-12-14 — Reviewers share a kit, and each round builds on the last

**Why**: Sean, watching the portfolio's reviewers work: "I'm watching them use the same names each round, presumably all writing the same short scripts." A count found 223 one-off scripts from 11 agents. Sharing them also tells a reviewer what was checked before, so it can think of "a more novel approach that isn't in the list of scripts".

- `protocol/REVIEW.md` § Phase 2: the finished build and a review kit carry over between rounds. Reviewers start from them, ask new questions, and list the scripts they wrote; the fold moves the reusable ones in.

## v6.3.0 — 2026-12-13 — Angle A runs in-house, locked; the build's code is written and run before the gates

**Why**: angle A stayed manual on the evidence of one build, from before a run could be locked out of the repo. Sean: "This protocol should be designed and improved around what the natural behavior of the tools is." Separately, the portfolio plan described its scripts in words, and three breadth rounds read past defects that running the code found at once.

- `protocol/REVIEW.md` § Phase 3a: A is a locked `claude -p --restricted` run with helpers that check each other. A thin first round gets a control run on an earlier version with known defects; claude.ai by hand is the fallback.
- § Phase 2: every script is written as code beside the plan and run in a clone before the gates.
- § Peer agents: one kickoff from Sean covers the whole gate loop.
- § Orchestrator hygiene: a fresh peer agent validates and folds each round; the orchestrator keeps the load-bearing calls. The whole loop can fit in one session.

## v6.2.0 — 2026-12-13 — Angle A gets the whole build in one file

**Why**: angle A always got one document, at most three with addenda, because the plan held all the code. When the front end moved into files of its own (v5.11.0), a line here told A to upload each file separately, and the portfolio's packet reached 42 files, more than a chat accepts. Sean: "Every project we've run through the gap/gate reviews had, for gate A, typically 1 file".

- `protocol/REVIEW.md` § Phase 3a, § The reviewer prompts: A gets one generated file, the plan plus every file the build uses, word for word.
- New tool `tools/one_file_plan.py` builds it from a list beside the plan and checks every part against git.

## v6.1.0 — 2026-12-10 — Naming design artifacts, and one bar for review artifacts

**Why**: Sean, reviewing the portfolio's funnel artifacts that a hiring manager will click through in order: creative names didn't tell him which render was which ("My memory is all about numbers and patterns"), two review artifacts linked render names where the others used buttons, two runs had no review artifact, and "showing it means we can't have the user getting through the rest and by the end being like 'hm well that got lazy or something'."

- `design/DESIGN_FUNNEL.md` v2.9.0, § Naming and the review artifact: funnels are `<batch>.<run>-<count> <Element>` and renders add `.<n>`; `Polish:`, `Mockup:`, and `Notes:` name the other artifacts; one bar for every review artifact, follow-ups included; misses are kept.
- `design/FRONTEND_DESIGN.md` v4.1.0: polish-round review pages take the same naming and bar.

## v6.0.2 — 2026-12-09 — Phase 1b builds only the surfaces that need Sean's visual review; everything else is written in the build plan (`REVIEW.md`, `FRONTEND_DESIGN.md`).

## v6.0.1 — 2026-12-09 — Cold-check fixes to v6.0.0

- Pins after a review-time re-pin, a stray change at the copy treated as a finding, live addenda merge at the next MINOR copy, "the review" is Phases 2 and 3, and about 200 words of repetition cut (`REVIEW.md`, `FRONTEND_DESIGN.md`, `DIRECTORY_PROTOCOL.md`, `templates/BUILD_PLAN.md`, `README.md`).

## v6.0.0 — 2026-12-09 — One build plan, one review

**Why**: a build session planned a pass before the gate that connected the front end to the real data, though all building waits for the review gates. The confusion traced to the move away from a separate design tool, and to names that blurred what gets reviewed. Sean: "Code and build is only done after the code is written and reviewed in the plan. Is "gap" review making it less clear that it is for the whole project?" On addenda: "I think we should completely ditch addendems." And: "We should probably just call it a build plan. And then just review."

- `protocol/GAP_REVIEW.md` is now `protocol/REVIEW.md`, "Review", subtitled the review gates. A new § The flow states the intended order: planning drafts the needs; the front end that needs Sean's eyes is built first, since it can surface back-end needs; the finished front-end files and the plan go through review together; the build orchestrator executes a plan whose code was all written in planning. Everything before the gates is the plan, front-end files included, and nothing is built into the product until the gates pass.
- Addenda are removed. One build plan, `vX_X_X_BUILD_PLAN.md` (was `vX_X_X_IMPLEMENT.md`), holds the whole plan: a front-end section with the pins, the pointer to `INTEGRATION.md`, and how the front end connects to the data, plus a testing section. Testing as a section is an agent call, open to his override: Sean hedged ("Maybe testing separate still makes sense").
- Findings files are `vX_X_X_REVIEW_<X>.md` (were `vX_X_X_GAP_REVIEW_<X>.md`). The Build Guide Orchestrator is the Build Plan Orchestrator. "Wiring" is gone from the protocol's text.
- No separate pre-gate pass for the front end. A change to an approved front-end file is found and fixed during review as a plan edit, re-pinned in the fold; a change Sean would judge by eye is listed for his everything pass on the dev deployment.
- Existing projects keep their old filenames for past versions; the new names apply from each project's next version (`protocol/DIRECTORY_PROTOCOL.md` § Filenames).
- `design/FRONTEND_DESIGN.md` v4.0.0; `templates/IMPLEMENT.md` is now `templates/BUILD_PLAN.md`, with Front end and Testing sections. Pointers updated in `AGENTS.md`, `README.md`, `protocol/DIRECTORY_PROTOCOL.md`, `protocol/MEMORY_ROUTING.md`, `design/DESIGN_FUNNEL.md`, `references/RESEARCH_PROTOCOL.md`, `references/SHARED_REPO_SITE.md`, and the other templates.

## v5.24.1 — 2026-12-09 — Dev hosts where routing reads the host

**Why**: a build fold read "do not create a custom staging subdomain" as an absolute and planned to test host-based routing on production after launch. Sean: "this is a weird rule ... there are other options"; the rule was meant to stop a dev subdomain for every project by default.

- `protocol/GIT_AND_DEPLOY.md`: a third exception, routing keyed to the hostname, gets real dev hosts on the `dev` branch (one DNS record per host), with host checks run there before launch. The rule's purpose is stated.

## v5.24.0 — 2026-12-09 — Size a build by the experience it delivers

**Why**: Sean keeps correcting agents who propose small runs (a bug here, a settings screen there) instead of one planned upgrade, and traces the habit to pre-AI tools and processes.

- `AGENTS.md` § VI: a new paragraph beside "Route it first". The experience change being sought sets a build's size; everything it needs is planned together; no stream of small runs; the daily-use tool stays as it is, apart from real breakage, until the polished upgrade ships; the aim is fewer bug hunts and fewer loops.

## v5.23.0 — 2026-12-09 — Reviewers check their own work

**Why**: Sean noticed the gap-review prompts hadn't been revisited in months, and asked that reviewers be encouraged "to think and review their work to be thorough."

- `protocol/GAP_REVIEW.md` § The reviewer prompts: a seventh element, the self-review, and a HOW TO WORK block in the skeleton. The reviewer lists its packet, thinks as it reads, drafts, then checks each finding against its text, checks its coverage, and walks the build once more as its executor, until a sweep adds nothing. OUTPUT now asks for evidence and a confidence mark on each finding, and a coverage list.

## v5.22.0 — 2026-12-09 — The handoff runs through the dashboards

**Why**: Sean found the dashboards an "epic shift in workflow" and asked to end sessions with the dashboard links and a short call-out, instead of long closing messages, since pages improve his "accuracy, speed, and responsiveness in a way that blocks of text and lists in terminal or app chat never could."

- `protocol/DASHBOARDS.md` v2.0.0, moved from `references/`: a Next session section on every dashboard (For you items with defaults, a small roadmap, the kickoff); choosing a default needs no action, except when the page's storage can't be read, for public voice, and for design review; a kickoff that points at the page; a short last reply; content and length rules for every section; titles that are the project name only, and a look per project. Agent additions are marked [proposed] until he confirms them.
- `AGENTS.md` § V: the session loop's close updates both dashboards and ends with the short last reply.
- Pointers updated in `README.md`, `protocol/MEMORY_ROUTING.md`, and `protocol/DIRECTORY_PROTOCOL.md`.

## v5.21.0 — 2026-12-09 — Uninterrupted runs, clean rewrites, protocol notes

**Why**: Sean, before the first gap review in a while: in past runs, agents asked many small questions, scattered them through documents, and stopped reviews and builds to ask. The habit of patching docs and adding disclaimers, instead of rewriting them clean, kept costing him time.

- `AGENTS.md` § V, decision mode: nothing waits on Sean mid-run. Decide with defaults, record the call, and collect what truly needs him into the one short list at the end.
- `AGENTS.md` § X: rewrite, don't disclaim; stage points are when to make fresh documents; once a protocol doc is right, it can restart clean with a dated "polished" line.
- `protocol/GAP_REVIEW.md`: a new section, "Running This After Protocol Changes", with a standing order that the orchestrator keeps `PROTOCOL_NOTES.md` and turns it into clean fixes at the end of the loop. A's READY workspace and the final cuts are clean rewrites, checked for accuracy.

## v5.20.0 — 2026-12-09 — Dashboards, two session types, and back-end needs

**Why**: Sean found that a formatted project tracker page read far faster than the same words as plain text, and asked for a dashboard per project and one across all of them. He named the two kinds of session they imply. He also asked that dated material be rewritten rather than carry disclaimers, since agents read whole files.

- `references/DASHBOARDS.md`, new: what goes on a dashboard (load control first, decisions capped at about ten with defaults, FYI kept secondary, done items cleared) and how it's built:
  - each section type gets its own look;
  - headlines show, with details folded;
  - checkboxes only for progress;
  - confirm controls, notes, copy buttons, and workshop fields, kept in the artifact's `db` storage so agents read and write them;
  - the hub layout and the update at every close.
- `AGENTS.md` § V: Session types and dashboards. An All-Project session runs from the hub. A Per-Project session runs in the project's own repo as a named thread, since `CLAUDE.md`, skills, and auto-memory load only from the launch folder. Every close updates the dashboards.
- `protocol/MEMORY_ROUTING.md`: tiers for `NEXT_SESSION.md` and `KICKOFF.md`, and for the hub's `dash/`. `protocol/DIRECTORY_PROTOCOL.md`: where they live.
- "Reverse gaps" are now **back-end needs**, in `BACKEND_NEEDS.md`. The concept is unchanged: everything the built front end needs from the back end beyond the data contract, folded into the plan at the fold. The old name came from a handback by a separate design tool, which no longer exists. Changed in `design/FRONTEND_DESIGN.md`, `protocol/GAP_REVIEW.md`, `AGENTS.md`, and `protocol/DIRECTORY_PROTOCOL.md`. `FRONTEND_DESIGN.md`'s History note is replaced by a plain statement of today's flow.

## v5.19.0 — 2026-12-08 — A script checks quotes; cold checks read for meaning

**Why**: Sean, waiting on another ledger check: "why are simple mistakes being made when copying text form one place to another". The same slow review of copied text was happening in another project. Models retype quotes rather than copy them, so drift is normal, and a reader is a slow way to find it.

- `tools/quote_check.py`, new: confirms every quote in a doc is verbatim from its sources, and prints the closest real passage for each miss.
- `AGENTS.md` § V, steps 2 and 3: run the script first. The cold agent then checks coverage and meaning, not quote wording. Long notes (past about 80 lines or 30 points) fan out by section across parallel ledger agents, and routing can run one agent per doc.
- `references/TOOLING.md` § Validation: the entry.
- `design/DESIGN_AGENTS.md` v1.1.0: design briefs carry only the latest words on a component, never older notes as context or limits (Sean: "cut and dry").
- Model and effort, set explicitly: the ledger writer and the routing agents run on Sonnet at medium effort, as separate agents; the cold meaning checks run on Opus at normal effort. Line citations inside quotes, such as "(L7)", are ignored by the script, and chat replies get their own `SOURCE_*.md` like any note.

## v5.18.0 — 2026-12-08 — The last design review runs on the dev deployment

**Why**: Sean, reviewing his portfolio's front end: "the real last design pass, though hopefully with no feedback, should always be on the dev deployement not an artifact. It could even soak that way". The hard break, where design ended before the build, existed because Claude Design and Claude Code were two different tools.

- `design/FRONTEND_DESIGN.md` v3.1.0: step 7, the last review on the dev deployment, and the reason for it. It's an everything pass, covering design and function together (Sean: "it will be about funcitonality too"); an artifact can't show the real spacing, the footer, or the flows. Notes from that review are fixed in code and logged in `BUG_REPORT`, with no re-pin. Artifact rounds stay the review surface before the gate.
- `protocol/GAP_REVIEW.md`: the order ends with that review, and "no return trip" becomes "no new design phase".

## v5.17.0 — 2026-12-08 — Cloud environments sync the protocol in their setup script

**Why**: Sean asked whether the protocol noted the cloud environment's setup script, which an earlier cloud agent suggested could pull the protocol and the other things cloud sessions lack. Only the README mentioned it, as an optional one-liner, and no script existed.

- `tools/cloud-setup.sh`, new: clones or pulls the protocol and installs `tools/`, never exits non-zero. Pasted once into each cloud environment's "Setup script" field.
- `AGENTS.md` § V, "Cloud sessions": the setup script, why the root `CLAUDE.md` pull still runs (the setup result is cached for up to about seven days), and why permissions can't travel this way.

## v5.16.0 — 2026-12-08 — Component funnels keep the look at the new size

**Why**: the portfolio's glass-keys round 3 fitted picked keys into the site's header. Every spec check passed, and the look was lost: the ridge band shrank into hard hairlines and the crystal bevel into flat rings. No agent stopped, and the orchestrator passed it on placement. Sean: "that should have been reason for them to stop and either regroup internally, to you, or hard stop".

- `design/DESIGN_AGENTS.md` v1.0.0, new: how every design agent works, whatever the job. Pick the mode (funnel, builder, artifact chat, component, Frontend Design), peer agents and never Workflow scripts for design, design agents as designers, keep the look at a new size, make two, and the critic. The general rules moved here from `DESIGN_FUNNEL.md`, which now points to it. `AGENTS.md` lists it first in § VII, and § II exempts design from Workflow runs (Sean: "AVOID USING A SCRIPT").
- `design/DESIGN_FUNNEL.md` and `AGENTS.md` § VII: when you know what you want, use a builder, not a funnel; small changes to one design can go through the artifact's own chat (Sean: "we didn't need a funnel anyway, we needed a builder").
- `design/DESIGN_FUNNEL_SPEC.md`: a standing § 0, "How You Work", copied into every funnel brief: the goal outranks the recipe, common sense wins, turn in two, come back to the orchestrator, judge your own work, report in your own words.
- `design/DESIGN_FUNNEL.md` v2.8.0: design funnels run as peer agents with the Agent tool, not Workflow scripts (Sean: "i'd rather just run them as normal peer agents instead"). A render agent is a designer, not an execution builder; THE CORE #3 is scoped to software builds.
- `design/DESIGN_FUNNEL.md` v2.8.0: R5, a common-sense critique round in every funnel. A fresh critic per render, beside what it was built from, passes it or sends it back, at most twice, so obviously bad work never reaches the human (Sean: "critical thinking common sense rounds").
- `design/DESIGN_FUNNEL.md` v2.8.0, component mode: fitting into a host is a redesign at the new size, with the look as the goal and latitude to change the recipe; every builder, reviewer, and the orchestrator judge the look at actual size and stop when it's lost; builders get creative control, with firm and starting constraints marked, and a builder blocked by a constraint makes a second render that breaks it, named, rather than freezing.

## v5.15.0 — 2026-12-08 — Cloud sessions fetch the protocol; ledger models; component funnels

**Why (cloud)**: Sean began running sessions in the cloud, from a Claude Project. A cloud session clones only the project repo, so it never saw `~/.agents`, his `~/.claude/CLAUDE.md`, his settings, or memory. Its commits carried trailers, and its protocol edits reached GitHub but not his Mac, which then needed a manual pull. Per the Claude Code docs, a cloud session loads the repo's root `CLAUDE.md`, and cloud threads in a Claude Project don't apply the repo's `.claude/settings.json`, so a settings hook can't be the fix.

**Why (ledger models)**: Sean asked whether ledger writers need Opus: "it gets reviewed anyway".

**Why (component mode)**: the portfolio's glass keys missed twice from prose, then matched in structure once built to a measured reference image.

- `AGENTS.md`, top: sync before reading. Pull with `--ff-only` on the Mac, or clone with `--depth 1` in the cloud.
- `AGENTS.md` § IV: `_git_init/` carries a root `CLAUDE.md` with the sync step. Older projects get it the next time a session works in them.
- `AGENTS.md` § V, "Cloud sessions": what a cloud session lacks, no commit trailers of any kind, the handoff carries what memory would, and cloud protocol edits push straight to `main` once Sean okays the push in that session, never as a pull request (Sean, 2026-12-08).
- `AGENTS.md` § V: ledger writers run on Sonnet, and the cold checker on Opus.
- `design/DESIGN_FUNNEL.md` v2.7.0: component mode (optional). It covers a reference image as the target, a measured construction sheet with a cold check, plan-first builders with compare rounds, a fresh reviewer per render, convergence from one shared sheet, an integration review against the host layout, and naming what the medium can't reach.
- `README.md`: rewritten for every kind of session, with a What's New section kept current at each version, and accurate cloud-setup notes.

## v5.14.0 — 2026-12-07 — Public repos keep intake private; the session loop; the permissions copy

**Why**: Thot moved to working in a public repo, where raw notes must stay out of view. Sean also wanted every session to end ready for the next, and a way to keep permissions current without agents editing their own.

- `AGENTS.md` § V: a project with a public working repo keeps intake in its private companion repo, and public docs carry the decision and ledger ID, not his words.
- `AGENTS.md` § V: the session loop. A standing `NEXT_SESSION.md` and `KICKOFF.md`, rewritten at every close, which ends with roadmap, compact argument, and kickoff.
- `AGENTS.md` § V: the permissions copy at `tools/claude-settings.json`, global by default, announced in one plain sentence with the copy command. The copy is gitignored and stays local, since this repo is public.
- `protocol/MEMORY_ROUTING.md` and `protocol/DIRECTORY_PROTOCOL.md`: the intake folder's private home for public repos.

## v5.13.1 — 2026-12-07 — Agent browser runs stay headless

- `references/TOOLING.md` v1.2.3: render and check agents run browsers headless only (`shot.mjs`, or Playwright with `headless: true`), never a headed browser or Claude-in-Chrome. A render agent's visible window interrupted Sean's other work. The orchestrator's scheduled real-Safari pass is the one visible exception.

## v5.13.0 — 2026-12-04 — Voice-note transcripts settle first; cold and context-primed review

**Why (voice notes)**: a plan put a voice note's mis-transcriptions on an end-of-session question list while the ledger and docs were built from it. Sean: "we need it accurate to do the rest of the work." He expects to send more voice notes, so the order is now protocol.

**Why (review)**: on a topic with a long project history, reviewers called cold had been handed notes, and even a reviewer told nothing reads assets shaped by that history.

- `AGENTS.md` § V: a voice-to-text source has its mis-transcriptions settled before the ledger. The orchestrator settles the clear ones and shows them, asks the owner about the rest at once, and records them in `TRANSCRIPTION.md`. Ledger before docs, never in parallel. Every later reader and checker gets the readings. Typed notes are quoted as written.
- `AGENTS.md` § V: reviews of outward-facing work name their kind. A cold reviewer sees only the assets and a one-line role; a context-primed (luke-warm) reviewer also gets the narrative. Both are fresh instances. Findings return to the narrative holder, who polishes with the owner. Accuracy checks and the gate keep their sources, and researchers get the context they need.
- `AGENTS.md` § V: the brief check now reads "the same cold check against the ledger", and the new paragraphs follow the ledger block instead of splitting it.
- `protocol/MEMORY_ROUTING.md` and `protocol/DIRECTORY_PROTOCOL.md`: the intake folder also holds a voice note's `TRANSCRIPTION.md`.

## v5.12.2 — 2026-12-04 — Keep the display awake for Safari soaks

- `references/TOOLING.md` v1.2.2: wrap long Safari runs in `caffeinate -d`; a sleeping display returns solid black captures with no error.

## v5.12.1 — 2026-12-04 — Real Safari needs the everyday Safari quit

- `references/TOOLING.md` v1.2.1: before a real-Safari pass, the owner quits his everyday Safari (otherwise `safaridriver` attaches to it and the session times out); a Safari update can reset automation (`safaridriver --enable`); a locked screen blocks sessions.

## v5.12.0 — 2026-12-03 — The intake ledger, real-Safari checks, and the settled voice

**Why (intake)**: a planner read a long feedback document and an update once, then planned from its own paraphrase. Specifics survived while their purpose dropped, and one intent flipped. Sean caught it in the plan. The fix that worked was an intake ledger (every point quoted with its purpose), with cold checks at each step where his words become instructions. In his words, he'd otherwise have to pare down his notes himself: "it would have taken me until some point tomorrow".

**Why (Safari)**: every agent in a header funnel dropped CSS `backdrop-filter` because Playwright's WebKit painted no blur, and rebuilt the frost on canvas. Real Safari renders it fine (verified through `safaridriver`). The canvas versions broke after sitting idle.

**Why (voice)**: two parallel funnels each spoke in their own voice instead of the one already decided, and added UI nobody asked for. A rule from an exploring funnel ("keep the current UI out of it") had starved an adapting funnel of the design it was meant to level up.

**What changed**
  + `AGENTS.md` § V: a large intake hands its work to a fresh session, through a cold-checked `NEXT_SESSION.md` handoff and a kickoff, and the session says so at its start (Sean: "just get everything set up helping give a new agent clean context to execute").
  + `AGENTS.md` § V: "Ledger his notes before you plan from them":
    - his words are saved byte-exact first, in `assets/docs/intake/<YYYY-MM-DD>/` (`SOURCE_<PREFIX>.md`, `LEDGER.md` with IDs `<PREFIX>-NN`, and `CHECK_*.md`);
    - a fresh agent writes the ledger, a cold agent checks it, and the routed docs and the work plan are cold-checked;
    - scope: every route, "Not a build" included; short replies and single comments are read directly; Frontend Design and early-pass sessions ledger only a multi-point review, into their own files; execution sessions don't ledger;
    - a brief that carries his requests into work product (a funnel spec, a render or build brief, a kickoff) is cold-checked before it runs; review and research briefs, the checker's own brief, and verbatim reviewer blocks are exempt.
  + `protocol/GAP_REVIEW.md` Phase 1, step 1: the concept document goes through the intake ledger.
  + `protocol/DIRECTORY_PROTOCOL.md` and `protocol/MEMORY_ROUTING.md`: the `intake/` folder and what it holds.
  + `design/DESIGN_FUNNEL.md` v2.6.0:
    - explore versus adapt, stated in every spec (an adapting funnel gets the current design's code as its base);
    - purpose before specifics, with the owner's numbers marked as estimates;
    - the Settled Voice block, quoting the owner's description of the voice, scoped to the initiative, with a stated-departure exception;
    - no silent additions (`proposed_additions`);
    - a cold check of every spec before launch;
    - models: render agents in a refinement funnel are Opus and Fable only, a first funnel has at most one Sonnet render agent, and the funnel's README records which model's render was picked;
    - after the run, the orchestrator checks the finalists in one batched, backgrounded real-Safari pass; render agents judge glass in Chromium;
    - Calibration lessons from the header and nav rounds, with the soak run at one size in the background.
  + `design/DESIGN_FUNNEL_SPEC.md`: "Adapting or exploring" in § 1 for every spec, a § 1b Settled Voice section with a departure line, purpose-first requirements, the no-additions rule, and glass judged in Chromium.
  + `design/design_funnel.mjs`: render agents write their HTML to disk and return `{ name, file, decisions, proposed_additions }`; the render model note follows the new rule.
  + `tools/shot.mjs`:
    - `--engine safari` (real Safari through `safaridriver`, one session at a time, queued for up to 15 minutes, on a free OS port) and `--soak <minutes>` (minimize and restore in cycles, then shoot again);
    - SIGINT and SIGTERM end the Safari session and stop the driver, and a busy wait past a minute prints a hint;
    - each Safari state loads fresh through `about:blank`;
    - the Safari server serves the page's git root (`--root` overrides), logs 404s, sends a UTF-8 charset on text, and handles suffix and out-of-range byte requests;
    - WebKit runs warn when the page uses `backdrop-filter`;
    - `file:` URLs with encoded characters work again, and keep their hash;
    - forced-engine shots carry the engine in the file name, and `errors.txt` is appended per run.
  + `references/TOOLING.md` v1.2.0: Playwright WebKit isn't Safari for glass; the real-Safari engine, its limits, its one-session rule, and running it in the background; only Stable Safari features count.

## v5.11.0 — 2026-12-02 — Frontend Design, the decision mode, and a permanent tools folder

**Why (Frontend Design)**: v5.8.0 updated the Claude Design mechanics but kept the old shape, where a separate "design pass" received a packet, returned mid-build and after the build (Phases B and C), and the front end integrated last, outside the gated plan. Sean: Claude Design now lives in every Claude and Claude Code chat, so "the Claude Design steps are no longer needed". Instead, a Frontend Design phase assembles the funnel pieces and polishes them, surfacing back-end gaps before the plan is finished. The result is baked into the final build plan, which then goes through the gates and to one build agent. Polish happens before the build, while it is cheap, so there is no return trip.

**Why (decision mode)**: "make the calls through the project's lens; bring me about ten items with your default in brackets" kept a long project moving with Sean still in the loop. He said it at one session start and won't always remember to again, much like the install permission. The lens and the list size vary by project, so each project records its own and every session states it.

**Why (tools)**: Playwright lived in the session scratchpad, so every restart wiped it and the next session reinstalled it.

**What changed**
  + **Frontend Design**
    - `design/CLAUDE_DESIGN_COLLAB.md` is renamed `design/FRONTEND_DESIGN.md` (v3.0.0) and rewritten. It now covers where the phase sits, the tools, roles, the brief, the one invariant, the two mechanisms, the early pass (formerly Phase A-0), the ordinary phase, and the fold. Phases B and C are removed.
    - `protocol/GAP_REVIEW.md`:
      - a new Phase 1b, Frontend Design, between planning and the pre-gate;
      - the Frontend Design set listed among the documents in review scope;
      - § The Claude Design seam becomes § The Frontend Design seam. The gate now certifies a plan that already contains the front end, and reverse gaps are disposed of at the fold;
      - angle D reads the baked-in front-end files, with a note to watch its yield.
    - Every reference updated: `AGENTS.md` § VII (plus the UI build order), `README.md`, `design/DESIGN_FUNNEL.md` v2.4.0, `DESIGN_FUNNEL_SPEC.md`, `INTERACTIVE_DESIGN_LANGUAGE.md`, `INTERACTIVE_DESIGN_PLAYBOOK.md`, `references/CDN_GUIDE.md`, and `templates/PROJECT_NAME.md`.
    - Folded from two breadth reviews: Phase 2's precondition names Phase 1b; the functionality-design pass runs before Phase 1b for UI builds; the Frontend Design session joins the cast; `ADDENDUM_DESIGN` is defined as the folded front end, pinned by approved commit, and handed to angle A; folds that touch an approved front end go back through a small Phase 1b pass; one rule for gaps found during the build; angle D always walks surfaces against endpoints; "one build agent" becomes one execution orchestrator; the funnel's last step distills the anchor; leftover handoff wording updated in `AGENTS.md`, two templates, and `DIRECTORY_PROTOCOL.md`.
    - A second breadth round, folded: Phase 1 gains a step for front-end builds (declare `data-flow.md`, design novel logic, the optional early pass, the funnels and anchor, and whether 1b runs); Phase 1b's exit lists all five conditions; the Frontend Design set is unversioned in `assets/docs/design/`, checked against its pinned commit at each MINOR, and handed whole to angle A from that commit; early-pass findings get `EARLY_PASS.md`, not `REVERSE_GAPS.md`; a build gap needing a front-end change gets a narrow pass with re-approval; `DIRECTORY_PROTOCOL.md` gains the `design/` folder.
    - A third breadth round, folded: two pins (the front end at Sean's approval commit, the rest of the set at the fold's commit); the set is exactly five things; the early pass fires only for genuinely undescribed flows, runs any time in Phase 1, and has a named actor; a small reverse gap updates `data-flow.md` without re-approval; the decision mode is for the main session only, tests only the lens line, and carries exceptions forward.
    - A fourth breadth round, folded: the Frontend Design and early-pass sessions read only their brief; the plan references front-end files by pin and the build ports them from it; archiving a past initiative moves all of `design/` to `archive/vX_Y_Z/`; decisions land in the IMPLEMENT only when the session works on that build.
    - A fifth breadth round, folded: execution sessions decide nothing; design sessions record decisions in `INTEGRATION.md` (or `EARLY_PASS.md`); `COMPOSITE.md` gets a path, with screenshots in the brief's `reference/`; GAP_REVIEW's scope line no longer excludes its own Phase 1.
    - Also from the fifth round: design sessions may read `~/.agents/design/`; a later initiative seeds `frontend/` from the app's current files; the pin check runs at MAJOR copies too; artifact URLs go in `INTEGRATION.md`.
    - A sixth breadth round, folded: one stop-and-commit wording in § III and § VI; the second pin names the commit before `ADDENDUM_DESIGN`; the archive move comes before any new write to `design/`; the approved `tokens.css` lives in `frontend/`; test fixes after porting need no re-pin; design sessions read their brief set plus the global protocol.
  + **Routing scope** (Sean: agents in a mixed project once put early planning sessions through gap review)
    - `AGENTS.md` § VI "Route it first" gains a third route, *Not a build*, and *Feature* is no longer "everything else". Route each piece of work, not the project.
    - `protocol/GAP_REVIEW.md` opens with its scope: feature builds only. `DIRECTORY_PROTOCOL.md` scopes versioning to build documents.
    - Investigating a bug of unknown cause is *Not a build*; once a build is decided, it's *Feature*, and its first planning session writes the IMPLEMENT.
    - `design/DESIGN_FUNNEL.md` v2.5.0: an overview artifact after every funnel run is now a default step (Sean).
  + **The decision mode**
    - `AGENTS.md` § V: "State the decision mode."
    - `templates/GOALS.md`: a "How Decisions Get Made" section.
    - `templates/COMPACT_ARG_example.md`: a DECISION MODE line.
  + **Tools**
    - `tools/` (new): `package.json` pins Playwright, and `shot.mjs` is a general screenshot script (sizes, hash states, scroll stops, reduced motion; WebKit for phones). `node_modules/` is git-ignored.
    - `references/TOOLING.md` v1.1.0: Playwright's permanent home, recurring tools never in a scratchpad, and the `claude-artifacts` MCP tools in place of the `Artifact` tool (full documents, `publish_files`, plain `#name` hashes).
    - `AGENTS.md` § I points at `tools/`.

## v5.10.0 — 2026-12-02 — Mobile sizing and how funnels execute

**Why**: Sean's review of a design funnel found every render oversized on phones (a habit across agents), and asked how funnel runs actually execute: parallel or sequential, what the Workflow tool adds, and how to get variety without dictating.

**What changed**
  - `design/MOBILE_DESIGN.md` (new, v1.0.0): Sean's Apple UI measurement notes, polished to their objective content, plus a corrective "Size for Real Phones" section measured from a tested live build and a news site on an iPhone.
  - `design/DESIGN_FUNNEL.md` v2.3.0: how funnel runs execute, pitch-then-dedupe, and free-choice convergence as a signal.
  - `design/DESIGN_FUNNEL_SPEC.md`: § 3 requires the phone-sizing section and no visible fallback font.
  - `design/design_funnel.mjs`: the render prompt points at the mobile doc and says "you are not in a race; sub-delegate checks".
  - `AGENTS.md`: § I counts five design documents, and § VII lists `MOBILE_DESIGN.md`.

## v5.9.0 — 2026-11-30 — A tools ledger and a standing yes to install

**Why**: Sean noted that the portfolio rebuild kept moving because agents could find, install, and use whatever tool kept the work agentic (headless Chrome, video and image tools, the R2 CLI). He also noted that a bare permission line, with nothing learned attached, tends to produce redundant installs and no preferences over time.

**What changed**
  - `references/TOOLING.md` (new, v1.0.0): the proven tool for each job, with its gotcha, plus the standing permission and the rule that a better tool replaces its entry rather than sitting beside it.
  - `AGENTS.md`: § III "Reach for the documented mechanism" now says to install what helps without asking (credentials excepted) and to check the ledger first; § I lists the ledger under References.
  - `design/DESIGN_FUNNEL.md` v2.2.0: Calibration gains the lessons from a render-only run (identical briefs converge on structure; a font warning didn't stop font convergence; render to disk; agents self-check screenshots; artifacts with a `files` map work).

## v5.8.0 — 2026-11-30 — Claude Design lives in Claude; a standing yes for orchestration

**Why (Claude Design)**: the standalone Claude Design site at `claude.ai/design` closes on December 14, 2026. Claude Design is now an artifact type inside Claude, started from Claude Code with `/design`, from claude.ai conversations, the Artifacts tab, or the mobile apps. The design docs described a separate sandboxed tool with no file access, a pasted packet, a 1:1 file mirror back, and sandbox-only shims. Those mechanics no longer exist.

**Why (orchestration)**: Claude Code's Workflow tool needs the user's explicit opt-in, in their own words, before an agent launches a scripted multi-agent run. Without a written standing yes, every session stalls and asks again. Sean: *"I've thought we've always been using multi-agent workflows. I just have been calling them peer agents. We're always okay to go that route; orchestration is a plus."*

**What changed**

  + `design/CLAUDE_DESIGN_COLLAB.md` → v2.0.0
    - Claude Code runs the design pass from a brief in the repo and publishes a private Design artifact; Sean edits and comments on claude.ai; Claude reads the threads and republishes; Claude Code brings the result into the repo by reading the artifact or through Export > Handoff to Claude Code
    - new sections: what changed, how Claude Design works now, and the limits that shape the method
    - the limits: no backend; scripts only from five CDN hosts, fonts only from Google Fonts, every external image blocked; 16 MiB; availability; plan usage
    - dropped: the pasted packet, the GitHub sync channel, the Phase C sandbox mirror, and SANDBOX-ONLY shims. SANDBOX-ONLY becomes ARTIFACT-ONLY.
    - kept unchanged: the one invariant, the `PROVISIONAL` carve-out and Phase A-0, ask for the walk, the under-specification doctrine, `REVERSE_GAPS.md`, the "safe to copy" trap, the fixed-elements list, and the round-trip prompt
  + `design/DESIGN_FUNNEL.md` → v2.1.0
    - funnels still run in Claude Code with peer agents; renders can be published as artifacts so Sean ranks and comments on claude.ai
    - Calibration gains "Publishing renders as artifacts", including the external-host limit for renders that load project media
  + `design/DESIGN_FUNNEL_SPEC.md`: § 3 asks whether renders will be published and names the host limits
  + `protocol/GAP_REVIEW.md` § The Claude Design seam: mechanics updated; the two-seam method is unchanged
  + `AGENTS.md`
    - § II #6 records the standing yes for multi-agent orchestration (Agent-tool peer agents and Workflow-tool runs), quoted, with right-sizing and stating the rough scale at launch
    - § VII describes the collaboration doc for the new model
  + `DESIGN_FUNNEL.md` "How to run" points to that standing yes
  + `INTERACTIVE_DESIGN_LANGUAGE.md` and `INTERACTIVE_DESIGN_PLAYBOOK.md` → v1.0.1, `README.md`, `templates/PROJECT_NAME.md`, and `references/CDN_GUIDE.md`: brief mentions brought in line

**Not confirmed by the sources, and flagged in the docs**

  - Version history on the design canvas. The support article says Claude Design has none yet; the Claude Code docs show a version picker on artifacts. The docs say not to rely on the canvas for rollback.
  - Exports. The support article lists .zip, PDF, PPTX, Google Slides, standalone HTML, and Handoff to Claude Code, with no PNG. The Claude Code docs say each artboard exports as PNG or PDF.
  - Writing a design back into the repo. The support article says `/design` can import a design into a codebase, but no source documents how, and no automatic sync is documented.
  - Whether a Design canvas has the same CSP as an artifact page. The docs assume it does.

---

## v5.7.4 — 2026-11-30 — Profile wording for public readers

**Why**: the portfolio's Agent Protocol entry links this repo, so hiring managers read `DEVELOPER_PROFILE.md`. Two lines read as funnel language ("passive inbound channel", "moves him toward substantial paid work"). Sean approved the new wording.

**What changed**

  - `DEVELOPER_PROFILE.md` L51: the public GitHub is "part of how people find and judge his work".
  - `DEVELOPER_PROFILE.md` L53: weigh whether work is "easier to show, more usable as a product, or more useful to the people it's for", and the em dash became a comma.

## v5.7.3 — 2026-11-30 — A licence: CC BY 4.0

**Why**: the README invites people to clone and use the protocol, but the repo stated no licence, so strangers had no stated right to reuse it. Sean delegated the choice; CC BY 4.0 suits a documentation repo.

**What changed**

  - `LICENSE`: the Creative Commons Attribution 4.0 International legal code, as published at `creativecommons.org/licenses/by/4.0/legalcode.txt`.
  - README: one line in "Using it yourself" names the licence.

## v5.7.2 — 2026-11-29 — README fixes, a softer profile line, and an invented compact-arg example

**Why**: a cold read of the README, as a stranger would read it, found two slips, and the compact-arg template was a verbatim session from a real project.

  - The README said the always-on portion was ~2,950 words. `AGENTS.md` alone is now about 4,000 words.
  - The README's install line used `>`, which overwrites an existing `~/.claude/CLAUDE.md`.
  - `templates/COMPACT_ARG_example.md` carried project-specific details, and its RULES line told agents to add `Co-Authored-By` trailers, which contradicts § IX.

**What changed**

  - README: the word count states the current `wc -w` of `AGENTS.md`, rounded. The install line runs `mkdir -p ~/.claude` and appends with `>>`.
  - `templates/COMPACT_ARG_example.md`: replaced with an invented session in the same shape (ROLE, HARD RULE, STATE, the work, TOOLING LEARNED, REMAINING, RULES, LIKELY NEXT). It has no client names, no credentials, and no trailer instruction. Its intro is restyled to the writing standard with the same content.
  - `DEVELOPER_PROFILE.md`: the opening line is shorter and keeps the systems-first point.

**Not done on purpose**: no license was added; that's Sean's decision. `AGENTS.md` is unchanged, and the rest of `DEVELOPER_PROFILE.md` is unchanged.

## v5.7.1 — 2026-10-27 — Release steps: annotated tags, tag every production push, return to dev

**Why**: Sean shipped a one-entry copy fix to production by following the guides and hit three gaps. The step 4 commands said `main`, but 360-design's production branch is `design-360`, so the push failed. Nothing said how to write the description GitHub shows next to a tag. And no guide said to switch back to `dev`, which leaves the next edit sitting on production. It was also unclear whether a content-only release deserved a tag at all.

**What changed** (GIT_AND_DEPLOY.md)

  - The branches section notes that some projects name production differently and says to substitute that name for `main`.
  - Step 4 now finds the last tag with `git describe`, creates an annotated tag (`git tag -a` with `-m` paragraphs), pushes it, and ends with `git checkout dev`.
  - New rule: every push to `main` gets the next tag. Patch for fixes and content, minor for features, major for rebuilds.
  - "Human-readable labels belong in the commit body or the GitHub release" was replaced: the annotated tag message is the label.

**Also**: 360-design's `ENTRY_SOP.md` § 11 and README now carry the same flow with `design-360` written out. Sean's personal `~/.cheat_sheet` was cut to that one flow.

## v5.7.0 — 2026-10-06 — One writing standard for every reader

**Why**: the protocol split writing into two modes. Agent documents were dense by default, and the readable "human-formatted" layout was opt-in. Sean suspected that the looser agent-to-agent style, especially around gap reviews, had seeped into writing in general. His direction: *"instead of working towards exclusively human-accommodating or non-human-accommodating writing, we should treat the reader as universal, aiming instead for clarity and structure that can benefit us all."* He also asked that the v5.6.0 draft-then-edit order not read as one-size-fits-all.

**What changed**

  - AGENTS.md § IX is now WRITING. It opens with the universal-reader standard. Headings are categorical. Indentation shows belonging. Formatting is used only for emphasis or grouping, each form has one meaning, and emphasis appears at most once per bullet. Sentences are short, and run-ons are rewritten, not stitched together with em dashes. All of these are defaults that serve lower cognitive load, not laws. The "Dense by default" bullet is gone.
  - AGENTS.md § III "Draft, then edit" now describes revision as iterative. Writers reread mid-sentence, restructure, and start again from a better point. Length fits the purpose, so a draft should not be too long or too short.
  - `references/HUMAN_FORMATTING.md` became `references/WRITING_LAYOUT.md`. The opt-in gate is removed. The frame and worked examples stay, and Sean's notes on headings, indenting, and emphasis are folded in.
  - DEVELOPER_PROFILE.md and GAP_REVIEW.md point to the one standard. Gap-review findings files are written to it too.
  - Three project auto-memories that said "stay dense unless asked" now point to the new file.

**Not done on purpose**: older text in these documents was not rewritten. It migrates when someone next edits it substantially. Restyling is not trimming: the change is to shape, never to content, and the repeated counter-reflex instructions stay.

**The general lesson**: a style allowed in one corner of a system spreads to the rest. One standard, with narrow named exemptions, is easier to hold than two modes with a switch between them.

## v5.6.0 — 2026-09-11 — New standing order: draft, then edit, before publishing anything

**Why**: while hand-reviewing a resume document built across many agent sessions, Sean found a claim specific enough to the project it was written for that it was risky left in a document meant to get him hired — the kind of thing a human writer would have caught and cut on a silent re-read, but that survives when a first pass ships as the final pass. His own framing: *"Writing too often is done without reflection... it doesn't mean we shouldn't be making up for that in literally everything being written."* He extended the same complaint to chat output — long, repetitive status messages a human cannot read as fast as they're produced.

**What changed** (AGENTS.md § III STANDING ORDERS): added **"Draft, then edit — before every document and every message,"** placed right after "Read whole." Both orders counter the same reflex — treating a first pass as good enough — one on the input side (skimming instead of reading), the new one on the output side (publishing instead of revising). It applies to documents and to ordinary chat replies alike, and it explicitly says Sean's own message length and speed are never a model to imitate — a fast, unedited message from him is still just data, not a style cue.

**The general lesson, worth carrying**: a rule that only prevents adding bad content is incomplete without a matching rule that catches bad content already drafted. Generation is cheap; the revision pass is where quality actually gets decided, and nothing forces that pass to happen unless it's written down as a standing order.

## v5.5.0 — 2026-08-26 — Two reversals: no custom staging subdomains, and A-0 is not the default

**Why (staging domains)**: the `dev.<apex>` standard was introduced in v5.4.0 on the belief that a branch-pinned custom domain escapes Vercel's SSO wall. v5.4.1 disproved that belief the following day — but only patched the protection claim and left the subdomain mandate standing, so the rule kept costing DNS slots for a benefit that no longer existed. Sean, setting up `rss-feed` and now short on subdomain slots: *"an agent had the inaccurate assumption that using a dev custom URL would eliminate the need to turn off SSO. We confirmed that was not true and two projects created custom dev URLs in the DNS now and I am running out of sub domain spots… We do not create our own staging URLs, it has no actual value."*

**What changed (GIT_AND_DEPLOY.md § Environments)**: the staging URL is the Vercel-generated branch URL; do not create a custom staging subdomain. The one narrow exception — proposed to Sean, never assumed — is a project whose staging must genuinely exercise passkeys/WebAuthn, cookie-domain-scoped auth, or same-registrable-domain CORS, since a `.vercel.app` origin is a separate registrable domain on the Public Suffix List. That registrable-domain fact was the only load-bearing part of the old rule and it is preserved as the exception rather than deleted. Projects that already created a `dev.` subdomain keep it — no churn. The per-project `ssoProtection` decision from v5.4.1 is unaffected and still stands.

**Why (Phase A-0)**: `CLAUDE_DESIGN_COLLAB.md` called A-0 "optional, and increasingly the default," and `GAP_REVIEW.md` echoed it, so a planning thread reached for an early prototype round on a project whose UI was already fully described in Sean's own prose. His correction: *"There isn't really need for a baby step early-protocol for this project because we already have the UI needs almost certainly defined, and any reverse gaps they come back with will be minimal… even with very big build, like the entire admin backend of the web store, there was no point to even pause to bring an early prototype."*

**What changed (GAP_REVIEW.md § The Claude Design seam, CLAUDE_DESIGN_COLLAB.md § Phase A-0)**: A-0 is explicitly NOT the default. It is a fallback for genuinely undescribed flows, and it stays available mid-flight — if a live CD session starts revealing that the shape is moving, back up to A-0 then, a call that reads better from inside the session than from a planning thread guessing in advance. Also recorded: on a project where CD builds the WHOLE front end, the gate lands AFTER the handback, not before — there is no front-end plan to certify while CD still holds it, so what the orchestrator certifies pre-handoff is the packet and the seam, and the gap reviews run on the integrated result where the reverse gaps are finally knowable. Backend slices keep the ordinary ordering.

**The general lesson, worth carrying**: v5.4.1 corrected a premise but not the rule the premise had justified. When a finding kills the reason for a standard, re-derive the standard — do not patch around it and leave it in force.

## v5.4.2 — 2026-08-26 — No agent sign-off on commits; the harness default is switched off

**Why**: an agent working in `get-paid` reported "all nine commits lack the `Co-Authored-By` trailer" as a defect against protocol — and flagged it hard enough to offer a rebase and force-push to fix it. It was not a protocol rule at all. It comes from the Claude Code system prompt, which instructs a `Co-Authored-By: Claude <model>` trailer on every commit in every project regardless of what the project's own conventions say. § IX said nothing about trailers, so the agent had no way to tell the product default apart from Sean's convention and defaulted to the louder one. Sean's own read: *"I don't really see the need for agents to sign off if it is their commit. It is honestly pretty evident which are mine and which were an agents."*

**What changed** (AGENTS.md § IX Writing Mechanics): the commits bullet gains an explicit **no `Co-Authored-By`, no agent sign-off** rule, naming the harness default as the source so a future agent recognizes it rather than obeying it. The default is also switched off at the machine level — `attribution.commit: ""` in `~/.claude/settings.json`, which suppresses the trailer for every project at once. Note `includeCoAuthoredBy` is the deprecated spelling of the same control; `attribution` is the current key. The rule records that a reappearing trailer means the setting was lost, so the fix is to restore the setting rather than to strip commits by hand.

**The general lesson, worth carrying**: where a product default and this protocol disagree, silence in the protocol reads as assent. Anything the harness does automatically that Sean does not want has to be written down here as a negative rule, not just left unmentioned.

## v5.4.1 — 2026-08-12 — Correction: Vercel protection does NOT exempt staging custom domains

**Why**: first end-to-end implementation of the v5.4.0 staging standard (on `dev.thots.august.style`, Thot v6 setup) hit a Vercel SSO wall that the v5.4.0 note said could not happen. Live docs (updated 2026-07) confirm current Standard Protection protects ALL non-production URLs *including custom domains pinned to a preview branch*; `all_except_custom_domains` is a legacy API value that no longer exempts branch domains; domain-level exceptions are Enterprise / a $150-per-month Pro add-on. The v5.4.0 claim was taken from settings inspection, never verified by an actual request against a branch-pinned custom domain (`dev.ckheals.com` was standardized but never created). Also learned: protection is stamped per deployment at build time, so settings changes only affect subsequent deployments.

**What changed** (GIT_AND_DEPLOY.md § Environments): the "protection stays ON, never turned off project-wide" instruction is replaced with a deliberate per-project choice — public-content projects set `ssoProtection: null` so the staging domain is genuinely public; sensitive projects keep Vercel Authentication and use authenticated-browser driving plus Protection Bypass for Automation (or the paid exceptions add-on). The `dev.<apex>` naming rule and the registrable-domain rationale stand unchanged.

## v5.4.0 — 2026-08-11 — The staging domain standard: `dev.<apex>`, protection stays on

**Why**: rooted-joy's staging domain was named `rooted-joy.ckheals.com` (after the Vercel project), which (a) confused the owner three weeks later — the name looks like a product surface, not a testing target — and (b) permanently spends a meaningful subdomain the business can never use for a real landing page. Separately, GIT_AND_DEPLOY still instructed "turn preview protection OFF during development," which live inspection showed obsolete: Vercel's default Standard Protection (`ssoProtection: all_except_custom_domains`) already exempts custom domains, so a custom staging subdomain is publicly reachable for webhooks, auth redirects, and agent browser testing while every raw `*.vercel.app` URL stays protected.

**What changed** (GIT_AND_DEPLOY.md § Environments): every future project's staging domain is **`dev.<apex>`** — grey-cloud CNAME, attached to the Vercel project, and explicitly **assigned to track `dev`** (attaching alone leaves it on production). Deployment protection is never turned off project-wide; the old instruction is superseded in place. Also recorded why staging must live under the apex's registrable domain at all: cookies, CORS, and WebAuthn RP IDs behave as production only there (`.vercel.app` is on the Public Suffix List). Existing projects keep their recorded staging names — no churn.

## v5.3.0 — 2026-07-30 — Prototyping is a gap-finding instrument: the early CD seam (Phase A-0)

**Why**: a rooted-joy planning round finished five design passes, and then the owner wrote one end-to-end UI/UX description that superseded parts of two of them — not because the passes were careless, but because **writing a flow and prototyping a flow are the same mechanism, and a gap review is not that mechanism.** A review *reads* a plan; both of the others *walk* it, and implied back-end decisions live in the sequence, which is why a plan can pass every angle and still be missing a whole workflow. The owner also named the constraint that makes this doctrine rather than preference: the prose is expensive and cannot be produced to order — *"writing that took hours and it is not a skill I can summon… prototyping with CD does the same thing. They are interchangable."* So the protocol must never sit waiting on writing that may never come.

**`design/CLAUDE_DESIGN_COLLAB.md` → v1.5.0** gains **Phase A-0**, an early prototype run *before* deepening whose deliverable is findings rather than a front end; a **`PROVISIONAL` data-shape carve-out** to the one invariant, gated on four conditions (behavior described, shape complete enough to bind a mock, labelled in `data-flow.md`, every divergence landing in `REVERSE_GAPS.md`) so that discovery is loud rather than silent; and the **ask-for-the-flow-not-the-field** rule. A-0 is explicitly guarded: it never replaces Phase A, never pins the contract, and **only finds gaps in surfaces already on the build list** — breadth remains CC's job and still comes first.

**`protocol/GAP_REVIEW.md` § The Claude Design seam** now names **two seams instead of one** — integration stays last, prototyping can be first — and records the CONTRACT-PAYMENTS trap as doctrine: an agent planned an entire negotiation workflow and surfaced a single fork about whether two fields were editable; the owner answered the small question in good faith with no idea a workflow had been decided. **A confident answer to a small question reads as sign-off on the large one, so asking it is worse than not asking.** Both documents also price the consequence honestly: findings that supersede careful work are the method succeeding, and the "we already decided that" reflex is the cost of the old ordering, not evidence of waste.

---

## v5.2.1 — 2026-07-29 — State the CD collaboration's whole point where nobody can miss it

**Why**: the model's purpose was present in `CLAUDE_DESIGN_COLLAB.md` but buried three levels deep as a sub-bullet ("pin the contract EARLY … not a guess"), so a rooted-joy session inverted it — surfaces with fully-described behavior reached the packet without their data shapes, and the owner watched an agent conclude his own written specs were missing. His read afterwards: *"the whole point of what we're doing should be clear in the collab agent doc — if not, we'll prob have issues."* Correct.

**§ The one invariant now opens with the point as a headline**: CC declares the data in and out BEFORE CD designs, so CD never does back-end work and `REVERSE_GAPS` only collects what the prototype pushes BEYOND what was declared. Three consequences stated under it: a surface arriving without its contract forces CD to invent one (a back-end decision made by the design side, found at handback); `REVERSE_GAPS` degrades from a delta channel into a dumping ground for our own undone homework, burying the real findings; and the owner's prose is the INPUT to that declaration, with deriving entities/fields/states/endpoints from it named as CC-side work.

---

## v5.2.0 — 2026-07-28 — The twin capture: Sean's UX/UI prose is the functional spec, collected from the start like goals

**Why**: the CD-collab shift created an ownership gap — when planners also built the UI, carrying Sean's descriptive UX writing was automatically their job; "CD owns design" quietly read as "UX isn't mine," and in rooted-joy his multi-paragraph surface descriptions (present since the first requirements doc) were presented back to him as "no scope or plan exists." His division of labor is explicit and now doctrinal: he supplies how a feature works AND how it feels; deriving the backend/data shapes from that prose is the agent's job.

**`AGENTS.md` § V gains "Capture the experience with the same discipline — the goals' twin"**: his prose routes faithfully, at arrival, into the architecture doc's **Functionality & Experience Specification** (the canonical behavior repository; GOALS.md keeps the distilled why). Distillations harvest from it, never thin it, and **no surface may be called unscoped/data-free/pending until the corpus has been harvested** — the only valid gap-flag is "described behavior X lacks endpoint/envelope Y."

**`templates/PROJECT_NAME.md` gains the Functionality & Experience Specification section** (per-surface: what it does / what the user experiences and feels / implied states) with the capture-and-harvest instructions inline. **`templates/GOALS.md`** notes the twin capture so the two files name each other.

**`GAP_REVIEW.md`**: Phase 1 step 1 folds the concept doc's UX writing into the spec section alongside the goals fold, and "Goals are load-bearing" gains the UX-shaped twin of the absence-vs-intent failure with the harvest-before-declaring-unscoped rule.

**`CLAUDE_DESIGN_COLLAB.md`** Phase A: the brief's per-surface descriptions are HARVESTED from the spec section (never re-derived thin); a surface enters the brief as data-free only after the harvest confirms nothing was described; described surfaces ship with declared data shapes in `data-flow.md` — CD designing without a declared shape is CD doing the backend, and REVERSE_GAPS only works when the shape was declared first.

---

## v5.1.0 — 2026-07-28 — GOALS.md becomes a full core file; a named cron exception

**GOALS.md gets the same treatment as `PROJECT_NAME.md` and `README.md` now**: a template exists (`templates/GOALS.md`), § IV creates it explicitly at project start (seeded from the concept doc), and `GAP_REVIEW.md` Phase 1 makes explicit that a new initiative inside an existing project folds its own concept document into `GOALS.md` too, the same way a new project does — previously asserted as an outcome with no action step behind it.

**§ V names "the core files"** — auto-memory, `GOALS.md`, `PROJECT_NAME.md`, `README.md` — as the four things every session checks and leaves true, and broadens the auto-memory habit from the two-orchestrator pattern specifically to a universal leave-a-note-on-what's-next practice.

**`GIT_AND_DEPLOY.md` gains a named cron exception**: Vercel Cron fires only on the production deployment, never preview, so a project with scheduled tasks needs a narrow, still-signed-off early push of the minimal keep-alive/dispatcher slice to `main` to prove it fires — the smallest correct shape of the exception, not a corner cut.

**Stale references fixed in `templates/PROJECT_NAME.md` and `templates/README.md`**: both still pointed at the retired `.agent/DEV_RULES.md` and the old bare `docs/` path, having survived the v5.0.0 rewrite untouched because templates aren't read at session start the way `AGENTS.md` is.

---

## v5.0.0 — 2026-07-28 — Rewritten, and moved to one global home

**The whole system was rewritten from its concepts rather than edited, and relocated to a single canonical copy at `~/.agents/`.**

The old `DEV_RULES.md` had reached 490 lines and ~12,700 words after a year of appending — every hard-won lesson had arrived as a new paragraph beside the old ones, with its own war story and hedges, and nothing had ever been re-argued from scratch. Agents began commenting on its size and searching it instead of reading it, which defeats the purpose of a must-read protocol. It was also duplicated into 22 project directories and synced by hand.

**What changed structurally:**

- `AGENTS.md` is the single always-on starting point — 175 lines, replacing 490. Everything else is reached from its map, marked must-read-always, must-read-when-relevant, or reference.
- The gap-review procedure, which was 43% of the old document, became `protocol/GAP_REVIEW.md`.
- Naming, versioning, directory layout, and retention became `protocol/DIRECTORY_PROTOCOL.md`.
- Branching, deploys, and environment-key discipline became `protocol/GIT_AND_DEPLOY.md`.
- The memory-tier routing became `protocol/MEMORY_ROUTING.md`.
- The human profile became `DEVELOPER_PROFILE.md`, merging what had been split across three files.
- Design, references, and templates moved into `design/`, `references/`, and `templates/` as-is — they were extracted deliberately in v4.3.0 and never suffered the accretion problem.
- 27 changelog entries collapsed into this one; the detail is in git.

**What changed in substance:**

- **`GOALS.md` is now load-bearing and stated as such.** It had one thin line in the entire old system. The plan is built around the goals end to end, and they are the lens *every* review reads through — self-review, breadth pass, and formal gate alike. Without them a reviewer reads missing functionality as intentional design rather than a gap.
- **The Claude Design seam is placed.** The CD return packet integrates last in the build guide, immediately before testing. Reverse gaps get disposed of by size: small ones like bugs, large ones by backing up and re-planning with at least light gap reviews. The CD collaboration is named as the one place that needs more flexibility than the rest of the build.
- **"Take the time, never budget tokens" was promoted into THE CORE**, carried by Sean's own words, rather than sitting among the standing orders.
- **`references/STRIPE_CHECKOUT.md` was replaced with the newer copy** that had only existed in one project. It carries the 2026-03-25.dahlia breaking change — `ui_mode` renamed `custom` → `elements`, API version pinning, and the guide's own oldest rule about `initCheckout` now inverted. The fleet copy predated it and would have actively misled.
- **`GAP_REVIEW_WORKFLOW_PROMPTS.md` was folded in as the round-handoff appendix**, including the peer-round templates that had also only existed in one project despite being referenced fleet-wide.
- **`PROJECT_LESSONS.md` references were dropped.** It was required reading in the old rules and existed in zero projects; per-project auto-memory already does that job.
- **The `docs/` versus `assets/docs/` contradiction was resolved to `assets/docs/`**, matching the project template and every recent project.

**How it reaches projects now:** `~/.claude/CLAUDE.md` is a one-line redirect here, so it loads in every project on the machine. Each project carries `.agents/AGENTS.md` and `.cursor/CURSOR.md` as redirects for the other tools. Nothing about this protocol is copied into a project, and nothing needs syncing.

The complete pre-rewrite state is archived at `~/Development/_planner/archive/agents-protocol-2026-07-28/` with a manifest and checksums.

---

## Before v5.0.0

The protocol ran from v1 through v4.11.0 as a single `DEV_RULES.md` file distributed to every project. Its version-by-version history is in the git log of that file and in the archived copy above. The load-bearing arc, briefly:

- **v4.0.0** — restructured around *exclusively executable* and the fresh-instance gap review.
- **v4.1.0** — the gap-review loop mechanics formalized: three-part lens, flag-don't-assert, the landmines ledger, the verdict trichotomy, angle-by-angle close, end-game cleanup, "the gate is never the first reviewer."
- **v4.3.0** — the interactive-design method extracted into four dedicated documents.
- **v4.4.0** — retired the separate BUILD, TRACK_BUILD, BUILD_REPORT, and SESH file types; execution now runs directly from the gate-cleared IMPLEMENT, with git history as the progress log.
- **v4.5.0** — shared terminal commands centralized in `~/Development/scripts`.
- **v4.6.0** — landmines ledger inlined into every angle's block; cold-A delivered as uploaded files.
- **v4.7.0** — the functionality-design pass, for slices whose logic is not settled yet.
- **v4.8.0 / v4.8.1** — peer agents established as gate-grade for B/C/D under five guardrails; angle A stays external; angle D given its two charges.
- **v4.9.0** — environment-key discipline: every scope seeded correctly at once.
- **v4.10.0 / v4.11.0** — human-hands items formalized as SETUP, owned by planning and empty before execution opens.
- 2026-08-11 — CLAUDE_DESIGN_COLLAB.md header version corrected v1.4.0 → v1.5.0 (drift: the v1.5.0 changelog entry landed 2026-07-30 without the header bump).
