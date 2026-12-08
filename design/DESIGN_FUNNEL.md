# Design Funnel

**Version**: v2.7.0 · **Last Updated**: 2026-12-08
**Purpose**: a **loose, per-situation tool** — multi-agent rendering runs that surface several distinct rendered options to rank and pull pieces from. It is deliberately NOT one fixed procedure: funnels are not one-size-fits-all, and each one is **planned on the fly** from two inputs, then scripted bespoke for that run.
**The two planning inputs** (know these before designing any funnel): **(1) what you're working with** — how much vision/palette/direction already exists — and **(2) what you need to figure out** — choosing between whole worlds? nuancing a decided look? surfacing one immaculate execution of a known surface? Once those two are clear, describe the funnel you want to the orchestrator/an agent, and it **authors a bespoke Workflow script for that run** — rounds, layers, agent counts, and models all sized to the job. `~/.agents/design/design_funnel.mjs` is a **worked example** of such a script (the four-round shape below), not THE engine.
**Companions**: `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md` (the axes + named starts to diverge across), `~/.agents/design/INTERACTIVE_DESIGN_PLAYBOOK.md` (how to brief), `~/.agents/design/FRONTEND_DESIGN.md` (building the front end after you pick).

---

## Who does what (this trips people up — read it)

  + **Claude Code runs funnels**
    - the orchestrator and its peer agents, through the Workflow tool
    - a funnel is filesystem, Workflow-tool, and many-agents territory, so it executes here
  + **The renders can be viewed in claude.ai**
    - the main loop can publish them as private artifacts: one HTML page per direction, one comparison page with every direction side by side, or a Design canvas with one artboard per direction
    - the human then views, ranks, and comments on claude.ai instead of opening local files
    - artifact pages load scripts and fonts only from a short allowlist and block every external image (see Calibration, "Publishing renders as artifacts")
  + **Frontend Design comes after the funnels, not inside them**
    - it starts once the funnels are done and Sean has picked, with the picks and a complete build list of all the UI needed (see `FRONTEND_DESIGN.md`)
    - it never works from a funnel spec or an unpicked render, because designing from undecided inputs re-opens decisions the human already made
  + **The human curates**
    - ranks the rendered results
    - pulls the pieces they like from across results at every stage. That is the norm, not the exception, so expect a composite, not a single whole winner.

## When to reach for it

You want something nice, confirmed modern through research, but otherwise don't have a current specific vision. This could mean providing parts you already have like a palette, or types of potential palettes, but it could also mean providing a general vibe or archetype that should be aimed for. If you already can see exactly what you want, then you probably don't need a funnel, unless it is to get a concrete example and put into words what is only in the mind.

It also earns its cost on surfaces you'd never call design-led: a render-heavy funnel over a "boring" `/admin` panel for an online store once returned six similar results — **and one was immaculate and polished in a way no single attempt would have found**. Surfacing that one outlier is the tool's value.

**When you know what you want, don't funnel: use a builder.** A funnel is for choosing among directions. Once the direction is picked and the work left is fidelity (fitting a component into its host, matching a reference, polishing), run one designer as a peer agent with the § 0 brief, look at its work yourself, and iterate. The glass keys took three funnel rounds after the look was already chosen. Sean: "we know what we want so we don't need a funnel", and "we didn't need a funnel anyway, we needed a builder".
  - **Small changes to one design** can go straight through the artifact's built-in Claude chat on claude.ai, where the human pushes it a certain way themselves. Sean: it's "only handy when it is little things, not a big chunk of feedback". A big chunk of feedback still comes back to the orchestrator, which ledgers it and briefs the builder.

---

## How it works — a worked example shape (not a fixed procedure)

The four-round shape below is what `design_funnel.mjs` implements and what the first real runs used. Treat it as a menu of proven rounds to size up or down (see Calibration) — a bespoke funnel might be render-only, might add a composite round, might run two small funnels in sequence.

### The rounds (as implemented in the example script)

Four rounds, plus R5's critique. Run them as peer agents with the Agent tool (Sean, 2026-12-08), not as a Workflow script; the script below records the shape.

  + **R1 — Research + Pitch** — parallel lenses, each web-grounded
    - angles: current-year trends (fresh vs stale) · palette + type + finish · motion + interaction · archetype-first · innovation/showcase
    - each returns a direction + an IA + one renderable HTML sketch + its sources
    - a compiler folds them into one corpus that *preserves* the distinct directions (does not pick a winner)

  + **R2 — Board Debate** — five exec lenses, each case → critique → rebuttal
    - Design, UX, Product, Brand, Engineering (Engineering holds a hard veto on anything not buildable in the stack)
    - the job is to STRENGTHEN each distinct direction and flag fatal flaws — NOT to collapse them into one

  + **R3 — Curate Directions** — the changed step
    - emits an ARRAY of N distinct named directions, each with its own concept, palette, type, motion, interaction model, IA, and component list
    - explicit instruction: keep them separate; if two collapse into the same idea, drop one and add a bolder alternative
    - this is where the old funnel grafted to one — it no longer does

  + **R4 — Render** — one artifact per direction (× clusters, if configured)
    - each direction rendered as self-contained HTML that opens in a browser, tagged by direction name
    - you rank *directions*

  + **R5 — Common-sense critique** — every funnel, any mode, before the human sees anything
    - **Who:** a fresh critic per render, with no stake in it. It sees the render at actual size and zoomed in, beside what the render was built from: the reference image, the pick it adapts, or the earlier round.
    - **What it answers:**
      - What's obviously wrong, the kind of thing a person sees in one second?
      - Is anything worse than what it was built from?
      - Would I be proud to show this?
      It names the problems in plain words, never as a score.
    - **Verdict:** pass, or send back. A sent-back render goes to a builder for another round with the critique, then to a fresh critic again. After two send-backs, the orchestrator drops the render or tells the human plainly that it couldn't get there, and why.
    - **Why:** the glass-keys funnels only worked once they had extra rounds (round 2's reviewers), and round 3 passed every spec check while its look was lost. Sean: "some kind of critical thinking common sense rounds to save us time on the straight up bad work that is just objectly bad especially when working from something good".
    - It doesn't replace the human's taste. It catches what needs no taste to see, so his review stays on real choices.
  + After the run (the main loop does this, not the script)
    - save each render to its own file, then publish it as an artifact (or open it locally when it must load project media)
    - **by default, publish one overview artifact for the run** (Sean, 2026-12-02: "It was great"): a comparison page with every render side by side, desktop and phone screenshots for each, each render's name, model, and key decisions, and a link to each render's own live artifact. Sean ranks from this page. Its source stays in the funnel folder (`compare.html`), and its link goes in the funnel's README. Example: round 1 of the portfolio funnel, `360-design/assets/docs/design/funnel-r1/`
    - **check the finalists in real Safari, in one batched pass:** `node ~/.agents/tools/shot.mjs <render> <dir> --engine safari --sizes 1440x900,390x844` for each finalist, one after another, run in the background (`run_in_background`). Safari allows one session at a time and drives a visible window, so render agents never run it; they judge glass in Chromium. Add the Safari shots to the overview page.
    - rank the directions; sanity-check them against the raw corpus
    - fold the human's picks into the composite doc (`assets/docs/design/COMPOSITE.md`), naming which render each piece comes from, and distill the anchor (`tokens.css` plus `controls.html`); see Calibration
    - carry the composite doc and the anchor into Frontend Design (`~/.agents/design/FRONTEND_DESIGN.md`)

### Seed divergence through Language

The funnel only renders worlds as distinct as you seed. Two ways to drive it:

  + **Seed-driven (reliable divergence)** — recommended
    - list named starts in the spec's "§2 The bar" and paste them into `STARTS` in the script
    - R3 builds one direction per start, kept true to each — so you get, by construction, N genuinely different worlds
    - pick starts that differ on the interaction-model axis, not just color (a Terminal vs a Document vs a Deck)

  + **Emergent (exploratory)** — leave `STARTS` empty
    - R3 selects the N most distinct directions the lenses surfaced and names them
    - good when you want the research to suggest directions you would not have picked

  + Two modes, named
    - divergent-named-worlds: the default — render several, rank worlds
    - convergent-single: set `N_DIRECTIONS = 1` (or one start) if you deliberately want one — the old behavior, now opt-in

### Regarding peer-agents

Peer agents inherit the orchestrator's model and effort by default. What you can change:

  + **Model — freely overridable per agent**
    - in the Workflow script: `agent(prompt, { model: 'sonnet' })`; the script exposes a `MODELS` block per phase
    - with the classic Agent tool: the `model` param on the spawn
    - use it to run broad research cheaply and reserve a heavier model for the hardest synthesis

  + **Effort — per-agent inside a Workflow, inherited for classic subagents**
    - inside a Workflow script you can pass `agent(prompt, { effort: 'low' })` for cheap mechanical stages
    - a classic Agent-tool subagent inherits the session effort — you change its model, not its effort

  + **On which model is "best" for design**
    - **Render agents in a refinement funnel (a later funnel on a surface already funneled): Opus and Fable only.** A first funnel on a new surface: at most one Sonnet render agent. Process rounds (research, debate) may still use Sonnet. (Sean, 2026-12-03, after the portfolio's funnels: "Seems like Sonnet is not keeping up.")
    - record, in the funnel folder's README, which model's render was picked, so the rule keeps learning. No scorecard beyond that. Promote a summary into Calibration here only when a pattern holds across funnels.

---

### Component mode (optional)

Sometimes one piece needs a funnel of its own: a single component that keeps missing, or one that's hard because it imitates a physical material, such as glass keys cut into a glass panel. Component mode renders that piece alone, without the site around it, so agents "won't get rescricted by what we already created" (Sean). The orchestrator decides whether a project needs it, and which of the steps below to use.

  + **When a description isn't landing, get a reference image.**
    - Ask the human for one. They can make it with an image model (Sean used Nano Banana for the portfolio's glass keys), or with your help.
    - The image becomes the target ("that images is bible"), with any changes the human states stated as overrides.
    - In the glass-keys funnel, two rounds built from prose all missed the same way. The round built from an image matched its structure in every render.
  + **Measure the image before anyone builds.**
    - One agent writes a construction sheet from pixel profiles, never by eye. It holds:
      - every layer, outside in, with its numbers as ratios of the component;
      - one CSS recipe per layer, with no "optional" and no "or";
      - target crops;
      - a 15–20 item visual checklist.
    - A cold agent checks the sheet against the image and the human's words, and the findings are folded before any build.
  + **Builders plan first, then compare.**
    - Each builder writes `render-N.PLAN.md` (the DOM, the layer stack with its CSS, the states, and the phone) before any HTML.
    - It then runs at least two rounds of side-by-side comparison against the target crops, fixing what it finds.
    - In Sean's words, the earlier agents were "jumping in and figuring it out as they go in a flow" instead of "planning out the work first".
  + **A fresh reviewer per render.** A new agent compares each render with the image, scores the checklist, fixes the mismatches, and records them. It looks at the shots before reading the builder's plan.
  + **One shared sheet makes renders converge.** Four renders from one sheet came out nearly alike. If the human should get real choices, vary something per render, such as the construction method, or one named taste parameter like the rim weight or the tint.
  + **Review a component for how it integrates, not only for taste.**
    - A standalone render carries scaffolding the real page won't have. In the glass-keys round, that was a panel shaped like the reference image's, where the site's own panel bleeds off three edges. Sean was confused by it.
    - Say in the overview page what's the component and what's scaffolding. Where you can, show the component placed into a shot of the real layout.
    - An integration reviewer, an agent given the host page's layout, checks size, placement, and what the host already provides, so the human's review can stay on taste. In Sean's words: "components seem like they might always need feedback from a 'how to integrate' perspective, not necessarily always from me".
  + **Name what the medium can't reach.** Flat CSS can't show light refracting through a thick bevel, for example. List such gaps for the human; don't claim them as matched.
  + **Fitting a component into its host is a redesign at the new size, not a scale-down.**
    - In the glass-keys round 3, the picked keys shrank from 108 px to 67 px tall to fit the site's header, and the spec scaled the ridge band and the bevel with them. The many-line band became a barcode of hard hairlines, and the thick crystal bevel thinned to flat rings. Sean: "it seems very clear to me what was lost in resizing and stuff and i want our process to better take those things into account."
    - So the spec names the look to keep as the goal (here, the reference's glass depth), and gives the builder latitude to change the recipe to keep it at the new size: fewer strokes, inset lines, a bevel redrawn for the smaller key. Measured numbers are a starting point, never a reason to ship a look that's gone.
  + **Judge the look, not only the spec. Stop when the look is lost.**
    - Every compliance check in round 3 passed (positions, contrast ratios, pixel-aligned ribs) while the result looked wrong.
    - Every builder and every reviewer answers one question at actual size, beside the reference: does this still read as the same object, and is it beautiful? If not, fix it with that latitude. If it can't be fixed within the brief, stop and report to the orchestrator instead of finishing.
    - The orchestrator's own review before the human sees anything is a taste review too, at actual size and zoomed in. A render that has lost the look doesn't go to the human as a choice.
    - Sean: "the entire glass effect that was so beautifully achieved in the nano banana image was completely lost here and that should have been reason for them to stop and either regroup internally, to you, or hard stop".
  + **Give the builders creative control.** Agents copying a recipe exactly wait for the human to apply taste. Brief the goal and the reason for each constraint, mark which constraints are firm (the human's words) and which are the orchestrator's starting values, and invite departures that serve the goal, recorded with a reason. Sean: "Damn I wish the designers had taking a little creative control in this one".
  + **When a constraint blocks the look, make two.** A builder that finds the brief stopping it from making the thing work doesn't freeze or ship the weaker version. It copies its render and builds a second one that breaks the blocking constraint, named for what it breaks and why. The human then sees the brief-faithful version beside the one that works. Sean: "its like they're too afraid to make things work. it almost makes me want them to just copy their work and make two if they hit that point".

## The setup 

### Authoring a funnel spec

  + **Every brief opens with the template's § 0, "How You Work",** copied as is: the goal outranks the recipe, common sense wins, turn in two when a rule blocks the look, come back to the orchestrator, judge your own work, report in your own words. It's the standing operating layer for every render agent, rebuilder, and critic, and it grows when a run teaches something general.

  + Start from images if words are the hard part
    - hand the orchestrator reference images, a mood board, or screenshots and have it translate them into the "§2 The bar" vocabulary — putting a vision into words is exactly what the planner is for, and it should never block starting
    - this is the "describe what you built" round-trip run the other direction: pictures in, vocabulary out
    - these are your *inspiration* references (translate them into the bar); keep them distinct from current-UI screenshots, which stay out of the funnel (see below)

  + Start from the template
    - copy `~/.agents/design/DESIGN_FUNNEL_SPEC.md` into the project (e.g. `assets/docs/design/DESIGN_FUNNEL_SPEC.md`) and point `SPEC_PATH` at it

  + Fill it from the Language
    - "§2 The bar" is where you choose the archetype, the motion budget, the axis leanings, and the named starts — all from `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md`
    - keep it self-contained: the funnel agents see only the spec, so embed the essential content and constraints

  + Whether the funnel agents need the Language doc themselves
    - default: no — keep the spec self-contained, so embed the concrete meaning of any named start or axis term the spec uses, not just its name (a lens agent should not have to go read a dictionary to render faithfully)
    - option: if you would rather reference than embed, tell the agents in the spec they may read `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md` for the vocabulary — but the spec must still stand alone

  + A reference image (optional, the orchestrator's call)
    - when a description isn't landing, in any funnel, ask the human for a reference image. They can make one with an image model, such as Nano Banana. In Sean's words, it's "another item the DESIGN_FUNNEL.md could suggest", and it's "for the agent orchestrating the project to decide what is needed".
    - Component mode, above, shows how to measure an image and build to it.

  + Know whether the funnel explores or adapts
    - every spec says which, in § 1 of the template ("Adapting or exploring"), first funnel included
    - **Exploring** a new look: keep the current UI out of it. Don't feed agents current-state screenshots; they design to the requirements, not the existing mess (keep those as your own reference).
    - **Adapting a design the human already likes** (a level-up, not a new aesthetic): the current design IS the base. Give agents its code (the CSS and markup), not screenshots, and name the polished pieces to keep exactly. In the portfolio's header and nav round, agents built from scratch and drifted from a look Sean called "already styled to polished perfection".

  + State each request's purpose before its specifics
    - the human's prose carries a goal and, often, estimated numbers. Write the goal first, quoted, then the numbers marked as estimates. Agents can judge a goal ("not overly symmetrical or centered") by looking; they can't tell when an estimated number is wrong.
    - when the human's feedback came through an intake ledger (`AGENTS.md` § V), cite the ledger IDs beside each request so a reviewer can trace it.

  + Carry the settled voice into every spec
    - once any funnel in this initiative has picks, every later spec in it carries a **Settled Voice** block: the composite decisions so far, quoted; the human's own description of the voice, quoted (for the portfolio: "the formal, fine but sturdy aesthetic voice … something that gradients and fades completely change"); and the existing pieces to keep exactly, with their code.
    - the exception is a departure the human asked for, such as a funnel meant to move away from the current look. Then the block states the departure, in the human's words, and what still stays. A new initiative starts without a settled voice, since its predecessor's design work is archived (`protocol/GAP_REVIEW.md` Phase 1, step 3), unless it keeps the look.
    - file lists alone don't carry a voice. Without the quoted description, funnels A and B on the portfolio each spoke in their own voice. Sean asked that every funnel speak in the same voice "so that the funnel variation that we end up with is not irrelelvant [sic] for the picture we're already imagining."

  + No silent additions
    - the spec's surface list is the whole surface. A render adds no UI the list doesn't name: no counters, badges, extra controls, or decorative marks. An agent that thinks something is missing returns it in a `proposed_additions` field instead.
    - in the portfolio header round, unrequested play buttons, entry counts, and dashes beside labels each cost a correction.

  + Cold-check the spec before launch
    - a spec is where the human's words get translated into instructions, which is where drift happens. Before any render agent launches, a clean agent reads the spec against the human's feedback (or its ledger) for anything missing, flipped, or stripped of its purpose, and the findings are folded first.


### Orchestrator compacts, then activates

Discussion with the orchestrator should occur to plan the funnel spec, helping bake in whatever amount of vision does exist so that can be baked in and, if desired, plan what ways this should expand through the funnel research and design flow. Then the orchestrator should provide a compact arg, be compacted, and then that instance can execute the start of the funnel. They should keep project memories throughout. 

  + What a fresh instance needs
    - the scriptPath and the on-disk spec — nothing from the prior chat
    - every agent re-reads the spec itself, so a compacted or brand-new session runs it identically

  + How to run
    - Sean has given a standing yes to Workflow-tool runs (`~/.agents/AGENTS.md` § II, #6), so launch without asking again, and state the rough scale (agents, time) as you launch
    - copy the script into the project's funnel folder first (see "Where scripts live" in Calibration), then `Workflow({ scriptPath: '<project>/assets/docs/design/<funnel>/tools/<name>.workflow.js' })`
    - to resume after a pause or a script edit: `Workflow({ scriptPath, resumeFromRunId })` — unchanged agents return cached results, only new/edited ones re-run

  + The old bootstrap, modernised
    - the everlastings funnel shipped a "compact arg + first message" to re-seed a compacted instance; the `Workflow` tool's `scriptPath` + `resumeFromRunId` is the well-understood equivalent and needs no hand-written re-seed

### The script

  + Where the example lives
    - `~/.agents/design/design_funnel.mjs` — the worked-example R1–R5 script, multi-direction default, with variants and the critique loop
    - `~/.agents/design/DESIGN_FUNNEL_SPEC.md` — the per-project spec template it reads

  + Running the example as-is: what you edit (the block at the top of the script)
    - `SPEC_PATH` — the filled spec
    - `N_DIRECTIONS` / `STARTS` — how many worlds, and which named starts to diverge across
    - `STACK` — the build constraint the Engineering veto enforces
    - `MODELS` — optional per-phase model overrides
    - `RENDER_CLUSTERS` — one showcase per direction by default; add clusters to slice each direction into component sets

  + **Run design funnels as peer agents, not Workflow scripts** (Sean's call, 2026-12-08: "i'd rather just run them as normal peer agents instead"). Launch each renderer and critic with the Agent tool, in the background, and stay in the loop: read each report, look at the render, send a builder back with SendMessage, and let any agent stop and ask. The example script and the shapes below still describe the rounds; the orchestrator runs them by hand.
  + **A render agent is a designer, not an execution builder.** `AGENTS.md` THE CORE #3 ("the builder decides nothing") is for building software from a certified plan. It never applies to rendering a design. Funnels A and B (2026-12-02) were Workflow runs with open, goal-first briefs, and Sean liked them. The glass-keys rounds were Workflow runs with recipe briefs ("follow it exactly", every number from a sheet, "a Call is settled, don't reopen it"), and the agents never deviated, even when they could see it wasn't working. A Workflow agent can't come back to ask mid-run, so a strict brief turns into strict copying. Brief the goal and the look first, mark which constraints are the human's and which are starting values, and say plainly that departures that serve the look are wanted. Sean: "i thikn they make the agents NEVER deviate". Rule-heavy briefs aren't the problem on their own: in Sean's other projects, peer agents with strict briefs still deviated when common sense said to. "Seems like these scripts just aren't for art!"
  + **The script serves the judgment, never the other way round.** A script only routes work: who runs, in what order, in parallel. Every funnel script must let any builder return a second, named variant (make two), loop a critic per render with send-backs (R5), and let any agent stop and report instead of finishing. A script that can't do those is a bad script: rewrite it, or run the funnel by hand with peer agents. Sean: "if it doersnt because of th script then thats a bad workflow and we dont need the script right?"
  + Authoring a bespoke script (the normal path)
    - state the two planning inputs (what you're working with / what you need to figure out), then describe the funnel you want — rounds, how many renders, what gets compared — and have the orchestrator/an agent write a new Workflow script modeled on the example
    - what carries over between funnels is not an engine but the **craft**: render-real-HTML always, keep directions distinct until the human ranks, preserve pitch sketches, expect a composed-from-parts winner, and the Calibration gotchas below

---

## Calibration — lessons from the first real run

Run one (the `workflow.august.style` case-study site): 26 agents · ~68 min · ~2M tokens. It worked, and it taught us how to aim it.

  + **Right-size the funnel to the job — this is the big one**
    - R1 (research) + R2 (board debate) are ~21 of the ~26 agents, and they exist to *choose between distinct worlds*
    - when the aesthetic is **already largely set** and you only want *nuanced-execution* variants, that machinery debates a direction that was never up for debate — nearly all the value lands in R4 (the renders)
    - **refining a look you've mostly decided** → research-light, shrink or skip the board debate, go render-heavy
    - **genuine open exploration** → run it full; that's what it's for

  + **Models — split by what the human actually judges**
    - `research: 'sonnet'` + `debate: 'sonnet'` (process rounds) · `curate` + `render` on Opus (the output a design snob ranks). Worked cleanly.

  + **`RENDER_CLUSTERS` is the apples-to-apples lever**
    - set it to ONE fixed component sheet so **every direction renders the SAME elements**
    - that's what lets the human compare on *nuanced detail* instead of gross direction — "pick the one with the best nuanced details, that's the money"

  + **Do not forget the R1 pitch sketches**
    - every research lens also returns a renderable HTML sketch (`pitches[].components`) — these are NOT just process exhaust
    - in run one, **the single best top-bar + typography execution in the entire funnel came from a *pitch sketch*, not a final render** (it was nearly missed)
    - extract them and show them next to the R4 renders

  + **Expect the human to compose a winner from PARTS**
    - not one whole winner — "the bar from #1, the color pass from #3, the card-fan from #4, re-grounded"
    - fold the picks into an explicit **composite-system doc**, naming which render each piece comes from, before the next render round, so the follow-on agents build one coherent thing
    - after the last round, the orchestrator distills the composite into the **anchor**: a `tokens.css` plus a `controls.html` sample sheet, in the project's `assets/docs/design/`. That anchor, with the composite doc, is what Frontend Design starts from (`FRONTEND_DESIGN.md`)

  + **Mechanics that will bite you**
    - the Workflow task `.output` file wraps the return value under **`.result`** — parse with a script, never read it into context (renders are ~25–50KB each)
    - render agents sometimes **leak a sentence of chatter above `<!doctype>`** and **write stray duplicate files** into the repo — strip the preamble, sweep the strays
    - render agents declare font stacks but **load no webfont at all** — so the type the human sees is a *system fallback, not a choice*. Either instruct them to actually load a face, or tell the human the type isn't a real signal yet.

  + **Publishing renders as artifacts**
    - an artifact page loads scripts only from `cdnjs.cloudflare.com`, `cdn.jsdelivr.net` (selected paths such as `/npm/`), `unpkg.com`, `cdn.tailwindcss.com`, and `code.jquery.com`
    - fonts load only from Google Fonts; tell render agents to use a Google Fonts face, or inline the face as an `@font-face` data URI
    - every external image is blocked, so a render that loads media from a project CDN such as `cdn.august.style` shows blanks. Embed the media as data URIs, or review that render as a local file.
    - the rendered page must be 16 MiB or smaller, which embedded images reach quickly
    - if renders will be published, put the allowed hosts in `STACK` so render agents load GSAP, Lenis, and similar libraries from them
    - each artifact is private until shared; comments on it reach Claude when the human sends the thread to Claude
    - full limits and versions: `FRONTEND_DESIGN.md` § Limits that shape the method

  + **Lessons from a render-only run** (the portfolio homepage, 2026-11-30: 8 agents, one identical brief and component sheet, about 14 minutes and 1M tokens)
    - **An identical brief converges on structure, not only on taste.** All eight renders used the same layout: one wide lead tile, a 2×2 grid, then the repo band. The variety landed in the details: press feedback, tab treatment, type pairing, and modal layout. That's right when execution is what's being judged. When structure is open too, seed distinct layouts on purpose.
    - **Warning agents off trend picks isn't enough.** The brief named the font-convergence problem from an earlier funnel, and six of eight still chose the same title face. To get type variety, assign a face per agent, or give each one a different starting constraint.
    - **Render agents write their HTML to disk and return only a small summary** (name, faces, decisions, sources). A large HTML field in a structured return has come back corrupted before, and a file can be screenshot-checked by the agent itself.
    - **Have each agent check its own screenshots,** with the shared Playwright script (`~/.agents/tools/shot.mjs`), which shoots desktop in Chromium and phones in WebKit, in every state and scroll stop the spec names. WebKit paints no `backdrop-filter`: judge phone glass from `--engine chromium --sizes 390x844`. All eight fixed real defects this way. The orchestrator still looks at every shot, which caught one broken modal the agent missed.
    - **Publishing works as planned:** each render as its own artifact, published from files with its media beside it (`publish_files`), plus one comparison page of screenshots linking to each. Tools and gotchas: `~/.agents/references/TOOLING.md`, "Design Review in claude.ai".

  + **How a funnel run actually executes** (answers to Sean's questions, 2026-12-02)
    - **Agents run in parallel.** The Workflow tool starts every agent in a `parallel()` call at once, up to its concurrency cap (about 16). The "N of 8" counter counts agents that have finished, not a queue.
    - **The Workflow tool and the Agent tool spawn the same kind of agent.** The Workflow tool adds:
      - a deterministic script (fan-out, loops, stages);
      - schema-checked returns;
      - resume from a run id after a pause or an edit;
      - a progress view.
      For a single fan-out of identical renders, spawning agents in parallel with the Agent tool gets the same result. The script earns its keep once there are stages, verification, or reruns.
    - **Where scripts live:**
      - Each run's script is bespoke. Copy it into the project's funnel folder next to its renders (for example `assets/docs/design/funnel-r1/`), so the run can be read and rerun later.
      - `design_funnel.mjs` stays here as the global worked example.
      - Promote a pattern into this doc only when a second project reuses it.
    - **Agents running in parallel can't see each other's work.** A brief that warns against convergence can't stop it, because no agent knows what the others picked.
    - **Variety without dictating: pitch, then dedupe.**
      1. A quick parallel round where each agent returns only a short pitch: name, faces, layout idea, signature move.
      2. A cheap step, a script or one agent, that finds collisions on the axes being explored and asks the colliding agents to change only that axis.
      3. Then render.
      This keeps free choice and spends very little.
    - **Free-choice convergence is a signal.** When agents choose freely and land in the same place, record it: it may mean the choice fits. Force spread only on the axes the human wants explored. Dictating choices up front throws that signal away, and then needs its own rules to stop duplicates.

  + **Lessons from the portfolio's header and nav rounds** (funnels A and B, 2026-12-02; 6 agents each, 2 Opus, 2 Fable, 2 Sonnet)
    - **A test tool's gap became a design decision.** Every header agent dropped CSS `backdrop-filter` because Playwright's WebKit painted no blur, and rebuilt the frost on canvas instead. Real Safari renders it fine. The canvas versions then broke after sitting idle for hours. Render agents now judge glass and blur in Chromium, and the orchestrator checks the finalists in real Safari ("After the run"). Tell agents a test tool's gap is never a reason to drop the platform's standard technique (`references/TOOLING.md`).
    - **Build with the platform.** For a design portfolio, a jerry-rigged effect is itself a flaw. Prefer the standard CSS technique, and accept a workaround only with a verified failure in a real browser.
    - **Soak the finalists.** A render that looks right at load can fail after hours. The orchestrator soaks one finalist at a time, at one size, in the background: `node ~/.agents/tools/shot.mjs <render> <dir> --engine safari --sizes 1440x900 --soak 120`. It keeps the page open, minimizing and restoring the window, then shoots it again. Each extra size or state adds another full soak, and a soak holds the only Safari session the whole time.
    - **Picks by model:** round 1 (tiles and modal), the base came from Fable, and structure pieces from Sonnet. Funnel A (header), the best was Opus. Funnel B (nav bar), the best was Opus, with a Fable render the smoothest; both Sonnet renders were weakest.

  + **Rendered samples are non-negotiable**
    - a design-snob client cannot judge a direction from prose; a "peer-agent brainstorm" that returns *text concepts* misses the entire point. The funnel earns its cost precisely because it **renders**.

---

## Changelog

- **v2.8.0** (2026-12-08) — R5, a common-sense critique round in every funnel: a fresh critic per render, beside what it was built from, passes it or sends it back, at most twice. Component mode: fitting a component into its host is a redesign at the new size; judge the look, not only the spec, and stop when it's lost; give builders creative control, and make two when a constraint blocks the look. From the glass-keys round 3, where every check passed and the look was lost.
- **v2.7.0** (2026-12-08) — Component mode (optional): a funnel for one hard component, rendered alone. It covers a reference image as the target (an image model can make one), a measured construction sheet with a cold check, plan-first builders with side-by-side compare rounds, a fresh reviewer per render, convergence from one shared sheet, an integration review of the component against its host layout, and naming what the medium can't reach. From the portfolio's glass-keys rounds.
- **v2.6.0** (2026-12-03) — From the portfolio's header and nav review. Authoring a spec gains: explore versus adapt, stated in every spec (an adapting funnel gets the current design's code as its base), purpose before specifics, the Settled Voice block (scoped to the initiative, with a stated-departure exception), no silent additions (`proposed_additions`), and a cold check of the spec before launch. Models: render agents in a refinement funnel are Opus and Fable only, a first funnel has at most one Sonnet render agent, and picks are logged in the funnel's README. "After the run" gains one batched, backgrounded real-Safari pass over the finalists, run by the orchestrator; render agents judge glass in Chromium. Calibration gains the header and nav lessons: a test tool's gap became a design decision, build with the platform, soak the finalists (one size, in the background), and picks by model.
- **v2.5.0** (2026-12-02) — An overview artifact (a comparison page linking every render's artifact) is a default step after every funnel run.
- **v2.4.0** (2026-12-02) — The funnel hands its picks to Frontend Design (`FRONTEND_DESIGN.md`), which replaces the Claude Design pass. The shared shot script is `~/.agents/tools/shot.mjs`, and renders publish with `publish_files`.
- **v2.3.0** (2026-12-02) — Calibration gains "How a funnel run actually executes": agents run in parallel, what the Workflow tool adds over the Agent tool, where per-run scripts live, why parallel agents can't avoid each other's choices, pitch-then-dedupe for variety without dictating, and free-choice convergence as a signal. Render prompts now point at `MOBILE_DESIGN.md` and carry the not-a-race, sub-delegate-checks line.
- **v2.2.0** (2026-11-30) — Calibration gains lessons from a render-only run of 8 agents on one identical brief: identical briefs converge on structure as well as taste; a warning against trend fonts didn't prevent font convergence; render agents write to disk and return a small summary; agents check their own screenshots; publishing renders as artifacts with media in the `files` map works.
- **v2.1.0** (2026-11-30) — Claude Design now lives in Claude, so "Who does what" is rewritten. Funnels still run in Claude Code with peer agents through the Workflow tool, and their renders can now be published as private artifacts (per-direction pages, one comparison page, or a Design canvas) so the human ranks and comments in claude.ai instead of opening local files. The Claude Design pass still never sees funnel specs or intermediate renders, now as a sequence rule rather than a tool limit. Added "Publishing renders as artifacts" to Calibration: the script and font host allowlist, blocked external images (project CDN media), the 16 MiB cap, and putting the allowed hosts in `STACK`. "How to run" points to Sean's standing yes for Workflow runs.
- **v2.0.0** (2026-07-21) — reframed per Sean: the funnel is a **loose per-situation tool, planned on the fly** from two inputs (what you're working with / what you need to figure out) and **scripted bespoke per run** — `design_funnel.mjs` demoted from "the fixed engine" to a worked example; added the **Who does what** section (Claude Code + peer agents run funnels; Claude Design never does — it receives only final specs + a complete UI build list; the human composes winners from parts at every stage, as the norm); added the admin-panel lesson (render-heavy funnels earn their cost even on boring surfaces — one immaculate outlier out of six similar results).
- **v1.1.0** (2026-07-14) — added *Calibration* from the first real run: right-size the rounds to the job (full funnel is for choosing between worlds, not refining a known look), the model split, `RENDER_CLUSTERS` as the apples-to-apples lever, don't-lose the R1 pitch sketches, expect a composed-from-parts winner, and the output-parsing / preamble / webfont gotchas.
- **v1.0.0** (2026-07-09) — first version, extracted from `DEV_RULES.md` and generalized from the everlastings portal funnel. Multi-direction rendering is now the default (R3 emits an array of named directions; R4 renders each); the funnel is spec-driven and re-runnable from a fresh instance via the Workflow tool; model/effort levers documented; ships the reusable script + spec template in `_TEMPLATES/`.
