# [Project] — Design Funnel Spec

<!--
  This is the design TARGET every funnel agent reads first (the `SPEC_PATH` in design_funnel.mjs).
  Fill every bracket. § 0 is standing: copy it as is. Keep it self-contained — the funnel agents see only this file, not the repo.
  Copy this file to the project (e.g. assets/docs/design/DESIGN_FUNNEL_SPEC.md) and point SPEC_PATH at it.
  Author "§2 The bar" by choosing from ~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md.

  NOTE (v2 framing, see DESIGN_FUNNEL.md): funnels are planned bespoke per run — this template matches
  the worked-example script (design_funnel.mjs). A bespoke funnel adapts or trims these sections to fit
  its own script; keep the invariant that whatever spec you write is SELF-CONTAINED for the agents.
  Funnels run in Claude Code with peer agents. Frontend Design never works from this spec; it gets the final picks and a UI build list.
  If the renders will be published as claude.ai artifacts, §3 must name the allowed script hosts and Google Fonts,
  and say how project media is embedded (see DESIGN_FUNNEL.md, Calibration, "Publishing renders as artifacts").
-->

## 0. How You Work (Standing)

<!-- Copy this section into every funnel brief as is, never trimmed: render agents, rebuilders, and critics alike. It holds whatever the rest of the brief says. Sean, 2026-12-08: "the kind of general operational things that we want to always be applied". Add to it when a run teaches something general. -->

You're a designer on this, not a typist. These hold for every funnel, whatever the rest of this brief says.

  - **The goal outranks the recipe.** Every number and method below is a starting point, unless it's marked as the human's words or a hard technical limit (§ 3). If following it makes the result look worse, depart from it, and note what you changed and why.
  - **Common sense wins.** If you can see something is wrong, don't finish it as is. That covers a render that looks bad at actual size, one that's worse than what it was built from, or a rule that produces something no designer would ship.
  - **When a rule blocks the look, turn in two.** One version follows the brief. The other is a copy that breaks the blocking rule, named for the rule it breaks, with the reason.
  - **Come back to the orchestrator** when you're stuck, when you're unsure what the human meant, or when you think the brief is wrong. Asking costs minutes; a bad render costs a round. Stopping with a plain explanation beats finishing something bad.
  - **Judge your own work before you return it,** at actual size and zoomed in, beside its reference or source. Is it the same kind of object? Is it beautiful? Would you be proud to show it?
  - **Report in your own words:** what you did, what you changed from the brief and why, and what still falls short. Never claim a match you can't see.

## 1. What this is + who it's for

- **Product**: [one line — what it is]
- **Primary user + context**: [who, on what device, doing what — e.g. "a maker on a phone in the studio"]
- **The job**: [the single thing a visitor/user must be able to feel or do]
- **Adapting or exploring** (required in every spec, the first funnel included): [adapting an existing design: name its code as the base, attached byte-exact / exploring a new look: say so]

## 1b. Settled voice (required once any funnel in this initiative has picks)

<!-- See DESIGN_FUNNEL.md, "Carry the settled voice into every spec". Quote; don't summarize. If the owner asked this funnel to depart from the voice, fill "Departure" and keep only what still stays below it. -->

- **The voice, in the owner's words**: [quote their description of the decided look]
- **Decided so far**: [the composite picks from earlier funnels, quoted, with the render each came from]
- **Keep exactly**: [the existing polished pieces, with their code attached byte-exact]
- **Departure** (only if the owner asked for one): [what this funnel moves away from, in the owner's words, and what still stays]

## 2. The bar — the design direction to diverge across

Chosen from `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md`. This is what makes the funnel render *distinct* worlds.

- **Archetype**: [scroll-narrative / single-task / practical-dashboard / data-decision / mobile-collection]
- **Motion budget**: [high & narrative / low & functional / minimal & orienting — per the archetype map]
- **Axis leanings** (set the ones that matter; leave the rest open for the funnel to explore):
  - tempo: [languid ↔ kinetic]
  - easing character: [weight / bounce / mechanical]
  - motion trigger: [ambient / scroll-linked / pointer / state-data]
  - depth: [flat / parallax / card / 3D]
  - texture/finish: [paper-grain / glass / neon / print / concrete]
  - density: [airy ↔ dense]
  - interaction model: [OS / Deck / Terminal / Canvas / Feed / Document / Form-flow]
- **Named starts to diverge across** (paste these into `STARTS` in the script; leave blank to let R3 pick the most distinct):
  - [Start A — e.g. "Cyber-Noir Terminal"]
  - [Start B — e.g. "Warm Naturalist Trail"]
  - [Start C — e.g. "Weight-not-Bounce Studio Slate"]
- **Ambition**: [Safe / Bold / Avant-Garde — push at least one direction toward Bold or Avant-Garde]

## 3. Hard constraint — the stack

- **Build target**: [e.g. vanilla HTML/CSS/JS, no framework/build; GSAP + ScrollTrigger + Lenis allowed]
- **Non-negotiables**: [accessibility, prefers-reduced-motion, mobile-first, performance budget…]
- **Phone sizing**: copy the "Size for Real Phones" section of `~/.agents/design/MOBILE_DESIGN.md` here verbatim. Agents oversize mobile by habit, and the spec must stand alone.
- **Fonts**: no visible fallback face. Text settles or fades in once its face is ready.
- **Published as artifacts**: [yes / no. If yes: scripts only from cdnjs.cloudflare.com, cdn.jsdelivr.net/npm/, unpkg.com, cdn.tailwindcss.com, code.jquery.com; fonts only from Google Fonts or inlined; no external images, so project media is embedded as data URIs; 16 MiB page cap]
- (Match this to `STACK` in the script; the Engineering exec holds a hard veto on anything not buildable here.)

## 4. Information architecture / content

- **Sections / surfaces**: [the ordered list of sections or the surface inventory]
- **The content** (in the client's voice; the funnel animates good copy, it does not invent claims):
  - [headline / key copy / the data / the CTA — embed the essentials so the spec is self-contained]

## 5. Functional / content requirements

<!-- For each requirement, state its purpose first, quoting the owner, then the specifics. Mark any number the owner hedged as an estimate. Cite feedback or ledger IDs where they exist. -->

- [Requirement 1 — its purpose, then what each surface must do or say]
- [Requirement 2]
- [Requirement 3…]

## 6. The concepts the design must make feel obvious

- [The one or two ideas a visitor should *feel* without being told — these become the meaning-bound interactions]

## 7. The deliverable

- The funnel returns **N distinct named directions**, each rendered as self-contained HTML that opens in a browser.
- [Name the render targets — the primary surface + which signature components each direction must show.]
- **The surface list is the whole surface.** Add no UI it doesn't name (no counters, badges, extra controls, decorative marks). Return anything you think is missing in the `proposed_additions` field instead.
- **Verify glass, blur, and blend effects in Chromium,** phones included: `node ~/.agents/tools/shot.mjs <file> <dir> --engine chromium --sizes 1440x900,390x844`. Playwright WebKit doesn't paint `backdrop-filter`. Never drop `backdrop-filter` or another standard technique because a test tool can't show it. Don't run `--engine safari`; the orchestrator checks every finalist in real Safari after the run.

## 8. Success criteria

- The rendered directions are **genuinely distinct** (different interaction models / lineages), not recolors of one idea.
- Each passes the craft bar in `~/.agents/design/INTERACTIVE_DESIGN_LANGUAGE.md`.
- [Project-specific: e.g. "feels like walking a trail, not scrubbing a slideshow."]
