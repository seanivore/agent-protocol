# Agent Protocol

A working method for doing real work with agentic tools, such as Claude Code. It started as a method for building software, and now runs every kind of session: product builds, design, writing, research, and a job search.

It rests on one inversion: **with today's tools, generating code is fast and cheap, so the plan is where the work is.** Roughly 90% planning and 10% building, measured, not a slogan. The rest of it is machinery for making that real, and for keeping a person in the loop without making them do the agents' work.

**Current version:** v6.11.2, December 2026. See [What's New](#whats-new), and the full history in [`protocol/CHANGELOG.md`](protocol/CHANGELOG.md).

---

## Start Here

**[`AGENTS.md`](AGENTS.md)** is the entry point: the one document an agent reads at the start of every session. It maps everything else.

The core of it, briefly:

  - **Plan until it's *exclusively executable*.** The agent that builds it arrives with no prior context, looks nothing up, and decides nothing. It only locates and applies. If the builder has to decide something, the plan failed: it could decide wrong, and you won't be there.
  - **You can't certify your own plan.** An author is structurally the worst judge of their own gaps, filling them from memory while reading. Certification takes many perspectives, each a clean instance that shares no conversation state with you.
  - **There's always something left, and that's the design.** A residual gap survives every round. Findings are the method working. A review that returns nothing has told you about the review, not about the plan.

---

## Who Reviews a Plan

No code is built into the product until these reviewers are done with the plan. Each one is a fresh agent with its own point of view, and each reads for something the others can't see.

| Reviewer | When | Reads as | Asks |
| --- | --- | --- | --- |
| **The builder** | Before the gates | An engineer who runs every command in a throwaway copy | Does it run, and can I break it? |
| **The visitor** | Before the gates | The person it's for, with a minute to spare | Does this work for me, on my phone, on a bad connection? |
| **Gate A, cold** | First gate | A builder with one file and no repository | Where would I have to guess? |
| **Gate B, fidelity** | After A passes | A proofreader with the real code open | Does every quoted line match, and apply cleanly? |
| **Gate C, integration** | After A passes | The systems it has to live in | Can each call happen at all? |
| **Gate D, contract** | After A passes | The data on both sides of each call | Does what's sent match what's expected? |
| **The fold check** | After each round of fixes | Someone who sees only what changed | Did the fix work, and did it break anything? |

**How they run:**
  - **Builder and visitor** work at the same time, for up to an hour, until they find only polish.
  - **Gate A** repeats until a fresh reader finds nothing that would stop the build. Then B, C, and D run at the same time.
  - **The fold check** is short, 15 to 20 minutes, because the next gate reads everything fresh anyway.
  - **Nobody reviews their own work.** A fresh agent validates every finding before it fixes anything, and the orchestrator makes the calls.

The full method is in [`protocol/REVIEW.md`](protocol/REVIEW.md).

---

## What It Covers

**Every session starts the same way.** Each session reads the protocol, then routes its work:
  - **Feature:** a software build, which gets the full planning loop and the review gates;
  - **Patch:** a known bug fix, done and verified, with git as the record;
  - **Not a build:** writing, research, content, job-search work, and exploration, which get self-review and the human's review, with no gates.

**Every session also states its decision mode:** the lens the agent makes calls through, and how many items reach the human. The human answers about ten one-line items, each with the agent's default in brackets, instead of being asked about everything.

**The parts:**

  + **The review gates** (the star; [`protocol/REVIEW.md`](protocol/REVIEW.md)), for feature builds:
    - Everything before the gates is the plan, in one build plan document, with the approved front-end files part of it. Nothing is built into the product until the gates pass.
    - A plan being "exclusively executable" is a claim. The gates test it with cold instances trying to break it before any code exists.
    - Four gates, A to D, each with its own point of view ([Who Reviews a Plan](#who-reviews-a-plan)).
    - Each pass is a new instance. The loop ends when a fresh pass of each angle finds nothing load-bearing, never when it feels close.
  + **The intake ledger** ([`AGENTS.md`](AGENTS.md) § V), for the human's feedback:
    - Long notes are saved byte-exact.
    - A fresh agent splits them into a ledger of quoted rows, each with its purpose, and a cold agent checks the ledger before anyone plans from it.
    - A single read compresses a person's prose into the agent's paraphrase, and the paraphrase drifts. The ledger lets the person write as it flows.
    - Voice notes settle their transcript first.
  + **Cold and context-primed review** of outward work, such as copy, a profile, or a page:
    - **A cold reviewer** sees only the assets.
    - **A context-primed reviewer** also reads the narrative they were written from.
  + **The design method** ([`design/`](design/)), for anything with a UI:
    - **Design funnels:** multi-agent runs that render several real directions for the human to rank and compose from. They include a component mode for one hard piece, built to a measured reference image.
    - **Frontend Design:** the picks are built and polished into the real front end before the plan is gated, so the review certifies a plan that already contains the UI.
    - **Corrective phone sizing,** because agents oversize mobile by habit.
    - Renders and designs are published as private artifacts that the human reviews and comments on at claude.ai. The design session runs in Claude Code, so design and build share one set of files.
  + **The session loop:** a standing `NEXT_SESSION.md` handoff and `KICKOFF.md` prompt, rewritten at every close. Every session ends with a roadmap, a compact argument, and the next kickoff, so a fresh instance never reconstructs where things stood from git alone.
  + **Dashboards and two session types:** each project keeps a Per-Project dashboard and the hub keeps an All-Project dashboard, as private artifact pages built for a person to scan, decide, and leave notes on. Sessions hand off through them ([`protocol/DASHBOARDS.md`](protocol/DASHBOARDS.md)). All-Project sessions run from the hub; Per-Project sessions run in the project's own repo as a named thread.
  + **Orchestration:** a standing yes for multi-agent runs (peer agents and scripted workflows), right-sized to the job, with the scale stated at launch.
  + **A tools ledger** ([`references/TOOLING.md`](references/TOOLING.md)): the proven tool for each job, a standing yes to install what keeps the work agentic, and shared installs in [`tools/`](tools/), such as a headless screenshot script with a real-Safari engine.
  + **One writing standard** ([`AGENTS.md`](AGENTS.md) § IX): one clear structure for every reader, whether a person or an agent.

---

## What's New

The last few versions, newest first. The full history is in [`protocol/CHANGELOG.md`](protocol/CHANGELOG.md).

  + **v6.11.2** (2026-12-29): dashboard notes Sean writes while an agent works are never lost: a delete is version-checked, and a refused one means re-read and archive (`protocol/DASHBOARDS.md` v2.3.5).
  + **v6.11.0** (2026-12-16): dashboards follow Sean's model as he wrote it: an entry lives in one space and is pinned elsewhere as a link, entries with several parts complete when every part is checked, each task gets its own pointer, and every entry says who it's for (`protocol/DASHBOARDS.md` v2.3.0).
  + **v6.10.0** (2026-12-16): the finished work is checked against Sean's saved words by a cold agent before the close, and only that check ticks the ledger; no plan skips a check to save time (`AGENTS.md` § V).
  + **v6.9.0** (2026-12-16): dashboards get Sean's entry-and-space vocabulary, items both sides finish, and note fields worth writing in; design adds a pinch that only magnifies, a tablet setting in every style guide, and embedded pages at a real device's size.
  + **v6.8.0** (2026-12-15): the dashboards become a two-way channel: one component set across every dashboard, one For-you list that clears as it's answered, wide rows, and page notes archived word for word before they're applied (`protocol/DASHBOARDS.md` v2.1.0).
  + **v6.7.0** (2026-12-14): angle A runs by hand in claude.ai again, and helpers get a small part on a cheaper model, with the cost worked out first (`protocol/REVIEW.md`).
  + **v6.6.0** (2026-12-14): inside the gates, a short fold check replaces the full review after each fix, and reviewers split their reading among helpers. The breadth pair is now the pre-gate review, by a builder and a visitor (`protocol/REVIEW.md`).
  + **v6.5.0** (2026-12-14): every project keeps one `assets/docs/archive/REVIEW_REPORT.md`, with each review round's time and findings, and `tools/round_times.py` reads the times from the transcripts (`templates/REVIEW_REPORT.md`).
  + **v6.4.0** (2026-12-14): reviewers share a kit. The finished build, the scripts, and the list of questions already asked carry over, so each review round builds on the last (`protocol/REVIEW.md` § Phase 2).
  + **v6.3.0** (2026-12-13): angle A runs in-house, in a folder it can't see out of, with a control run when its first round comes back thin. The build's scripts are written as code and run before the gates (`protocol/REVIEW.md`).
  + **v6.2.0** (2026-12-13): angle A, the reviewer with no repository, gets the whole build in one file. `tools/one_file_plan.py` builds it from the plan and every file the build uses, and checks it against git (`protocol/REVIEW.md` § Phase 3a).
  + **v6.1.0** (2026-12-10): design artifacts are numbered (`1.1-8 Modal`; a render `1.1-8.3`), with `Polish:`, `Mockup:`, and `Notes:` for the rest, and every review artifact meets one bar (`design/DESIGN_FUNNEL.md` § Naming and the review artifact).
  + **v6.0.0** (2026-12-09): one build plan, one review. `GAP_REVIEW.md` is now `protocol/REVIEW.md`, and `vX_X_X_IMPLEMENT.md` with its addenda becomes one `vX_X_X_BUILD_PLAN.md`, testing included. Everything before the gates is the plan, front-end files included; a change to them during review is a plan edit, not a separate pass.
  + **v5.24.0** (2026-12-09): a build is sized by the experience it delivers: everything that experience needs, planned and gated together, instead of a stream of small runs.
  + **v5.23.0** (2026-12-09): gap reviewers check their own work before writing: evidence and confidence on every finding, a coverage list, and a last walk through the build as its executor.
  + **v5.22.0** (2026-12-09): the session handoff runs through the dashboards (a Next session section with the items for the human and a small roadmap; silence takes the default, within limits; a short last reply); per-section content rules; a look per project. `DASHBOARDS.md` moves to `protocol/`.
  + **v5.21.0** (2026-12-09): nothing waits on the human mid-run, so questions come once, at the end; rewrite docs clean instead of adding disclaimers; the gap review keeps protocol notes and runs fresh documents at its stage points.
  + **v5.20.0** (2026-12-09): dashboards (`protocol/DASHBOARDS.md`), with a Per-Project Dash for each project and an All-Project Dash in the hub; All-Project and Per-Project sessions; "reverse gaps" are now back-end needs (`BACKEND_NEEDS.md`).
  + **v5.19.0** (2026-12-08): `tools/quote_check.py` checks ledger quotes in seconds; cold checks read for meaning, and long notes fan out by section.
  + **v5.18.0** (2026-12-08): the last design review runs on the dev deployment, not an artifact (`design/FRONTEND_DESIGN.md` step 7).
  + **v5.17.0** (2026-12-08): a cloud environment's setup script (`tools/cloud-setup.sh`) syncs the protocol before each session starts.
  + **v5.16.0** (2026-12-08): a new `DESIGN_AGENTS.md` for every design job; design agents run as peer agents with creative control, never scripts, and every design funnel gets a common-sense critique round before the human sees anything. Components fitted into a host are redesigned at the new size, and agents stop when the look is lost.
  + **v5.15.0** (2026-12-08):
    - Cloud sessions fetch the protocol from GitHub, and local sessions pull it first.
    - Ledger writers run on Sonnet, and the cold checker on Opus.
    - Cloud sessions push protocol edits on the human's in-session okay, never as a pull request.
    - Design funnels gain a component mode.
  + **v5.14.0** (2026-12-07):
    - Public working repos keep raw intake in a private companion repo.
    - The session loop (`NEXT_SESSION.md` and `KICKOFF.md`).
    - A local permissions copy.
  + **v5.13.0** (2026-12-04):
    - Voice-note transcripts settle before the ledger.
    - Cold and context-primed review.
    - Agent browser runs stay headless.
  + **v5.12.0** (2026-12-03):
    - The intake ledger.
    - Real-Safari checks for glass effects.
    - The settled voice carried into every design funnel.
  + **v5.11.0** (2026-12-02):
    - Frontend Design replaces the separate Claude Design pass.
    - The decision mode.
    - The *Not a build* route.
    - A permanent tools folder.
  + **v5.10.0 and v5.9.0** (2026-12-02 and 11-30):
    - Mobile sizing.
    - How funnel runs execute.
    - The tools ledger and the standing yes to install.
  + **v5.8.0** (2026-11-30):
    - Claude Design lives in Claude.
    - A standing yes for orchestration.

---

## The Documents

| | |
|---|---|
| [`AGENTS.md`](AGENTS.md) | the always-on starting point; read in full, every session |
| [`DEVELOPER_PROFILE.md`](DEVELOPER_PROFILE.md) | who the agent is working with, and how |
| [`protocol/REVIEW.md`](protocol/REVIEW.md) | the review gates, end to end: the heart of the method |
| [`protocol/DIRECTORY_PROTOCOL.md`](protocol/DIRECTORY_PROTOCOL.md) | naming, versioning, retention |
| [`protocol/GIT_AND_DEPLOY.md`](protocol/GIT_AND_DEPLOY.md) | branching, tags, environments, key discipline |
| [`protocol/MEMORY_ROUTING.md`](protocol/MEMORY_ROUTING.md) | which tier a given fact belongs in |
| [`protocol/CHANGELOG.md`](protocol/CHANGELOG.md) | every version, with its reason |
| [`design/`](design/) | funnels, Frontend Design, the design language, phone sizing |
| [`references/`](references/) | tooling, CDN, Stripe, research, copywriting, writing layout |
| [`templates/`](templates/) | a project's architecture doc, README, goals, build plan, and review report |
| [`tools/`](tools/) | shared installs, such as the screenshot script |

---

## Why It's One Repository

This used to be a single large file, copied into every project and synced by hand. It reached about 12,700 words after a year of appending, each hard-won lesson arriving as a new paragraph beside the old ones. Agents started searching it instead of reading it, which defeats the point of a must-read document.

So it was rewritten from its concepts, split into purpose-built documents, and moved to one canonical copy. Projects hold a one-line pointer and nothing else. `.agents/` is the cross-tool convention, and it's used here deliberately. Where a tool insists on its own file, that file is a redirect.

---

## Using It Yourself

**On your own machine,** clone it to `~/.agents/` and point your tool at it:

```bash
git clone https://github.com/seanivore/agent-protocol.git ~/.agents
mkdir -p ~/.claude
echo '@~/.agents/AGENTS.md' >> ~/.claude/CLAUDE.md
```

The `@` line makes Claude Code load the protocol into every session automatically. Pull it at the start of a session (`git -C ~/.agents pull --ff-only`), so edits made from other machines or cloud sessions arrive.

**In cloud sessions,** which clone only the project repo, nothing from your machine is there: not `~/.agents`, not your `~/.claude/CLAUDE.md`, and not your settings or memory. A cloud session does load the repo's root `CLAUDE.md`, so give every project one that fetches the protocol:

```markdown
This project follows the Agent Protocol. Read ~/.agents/AGENTS.md in full first.
If ~/.agents exists: git -C ~/.agents pull --ff-only
If it's missing (a cloud session): git clone --depth 1 https://github.com/seanivore/agent-protocol.git ~/.agents
```

Two details from the Claude Code docs:
  - Cloud threads inside a Claude Project don't apply the repo's `.claude/settings.json`, including hooks and the commit `attribution` setting. That's why the protocol carries its rules as text that the agent follows, for example "no commit trailers".
  - A cloud environment's setup script can clone the protocol before the session starts: paste the body of [`tools/cloud-setup.sh`](tools/cloud-setup.sh) into the environment's "Setup script" field. Its result is cached for up to about seven days, so keep the `CLAUDE.md` pull as well.

**What stays local:** `skills/` is managed by the [skills CLI](https://github.com/vercel-labs/skills), and `tools/node_modules/` installs with `npm ci --prefix ~/.agents/tools`. Both are gitignored, as is a personal permissions copy (`tools/claude-settings.json`). Only the protocol text travels through GitHub.

The repository is licensed under [Creative Commons Attribution 4.0 International](LICENSE) (CC BY 4.0): reuse and adapt it with credit.

Fair warning: [`DEVELOPER_PROFILE.md`](DEVELOPER_PROFILE.md) and parts of `references/` are specific to one person and one set of services. The method in [`AGENTS.md`](AGENTS.md), [`protocol/`](protocol/), and [`design/`](design/) is the portable part.

---

By [Sean August Horvath](https://github.com/seanivore).
