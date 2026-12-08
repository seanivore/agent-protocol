# Design Agents

**Version**: v1.1.0 · **Last Updated**: 2026-12-08
**Purpose**: how every agent doing design work runs, whatever the job: a funnel, a single builder, a fix, or a critic. Read this before briefing any design agent. The funnel itself is in `DESIGN_FUNNEL.md`. Building the real front end after the picks is in `FRONTEND_DESIGN.md`.

It comes from the portfolio's glass-keys rounds (2026-12-07 and 2026-12-08). Every first output in that project missed, while funnels in Sean's other projects didn't. In his words: "Seems like these scripts just aren't for art!"

## Pick the Mode

Choose by what you already know, not by habit.

  + **The direction is open:** run a funnel (`DESIGN_FUNNEL.md`). It renders several distinct directions for the human to rank and pull pieces from.
  + **You know what you want:** use one builder, not a funnel. That covers fitting a picked component into its host, matching a reference, and polishing. Run one designer as a peer agent, look at its work yourself, and iterate. The glass keys took three funnel rounds after the look was already chosen. Sean: "we know what we want so we don't need a funnel", and "we didn't need a funnel anyway, we needed a builder".
  + **A small change to one design:** the human can push it straight through the artifact's built-in Claude chat on claude.ai. Sean: it's "only handy when it is little things, not a big chunk of feedback". A big chunk of feedback still comes back to the orchestrator, which ledgers it (`AGENTS.md` § V) and briefs the builder.
  + **When words aren't landing, get a reference image early.** It's fast and cheap. Sean made the glass-keys reference in Nano Banana: "that was easy and fast. Super cheap might as well use it more." Ask for one, or offer to help make one, before the second miss, not after the third.
  + **One hard component that keeps missing:** a reference image and a measured sheet (`DESIGN_FUNNEL.md` § Component mode). Then build it, by builder or funnel, under the rules below.
  + **The whole front end, after the picks:** Frontend Design (`FRONTEND_DESIGN.md`).

## Run Them as Peer Agents

  + **Design agents run as peer agents with the Agent tool, never as Workflow scripts.** Sean's call (2026-12-08): "i'd rather just run them as normal peer agents instead".
    - Launch them in the background, and stay in the loop: read each report, look at the work, send a builder back with SendMessage, and let any agent stop and ask.
    - **Why:** every funnel in the portfolio ran as a Workflow script, and every first output missed. Sean's other projects ran funnels as peer agents, with briefs just as strict, and the agents still deviated when common sense said to. "Without the script in the past they just TOOK the freedom."
    - **The mechanics:**
      - a script agent is framed as a function that returns data, often into a fixed form;
      - it can't stop to ask, and the orchestrator can't steer it mid-run;
      - each stage trusts the next one to judge the look;
      - writing for a script pushes the orchestrator toward rulebook briefs.
    - Sean: "why then why use AI that kind of removes the value!"
  + **Scripts stay for checkable work:** validating postings, matching claims against a record, quote checks, and ledgers. There, compliance is the goal, and the fan-out buys speed.

## A Design Agent Is a Designer

  + **Not an execution builder.** `AGENTS.md` THE CORE #3 ("the builder decides nothing") is for building software from a certified plan. It never applies to design work.
  + **Every design brief opens with "How You Work"**, § 0 of `DESIGN_FUNNEL_SPEC.md`, copied as is, whether the brief is for a funnel, a builder, a rebuilder, or a critic. In short:
    - the goal outranks the recipe;
    - common sense wins;
    - when a rule blocks the look, turn in two;
    - come back to the orchestrator;
    - judge your own work;
    - report in your own words.
    Grow that section when a run teaches something general. Sean: "the kind of general operational things that we want to always be applied".
  + **Brief from the latest words only.** When a newer review covers a component, its briefs carry only the human's current words, the reference images, and hard technical limits. Older notes on the same thing are dropped, not carried as context or limits; a hedged question from an earlier round must never become a rule that blocks a newer idea. Sean, 2026-12-08: "seems like this should be all through clean lens, no carried over notes. cut and dry".
  + **Mark what's firm.** Only the human's words (quoted, with their source) and hard technical limits are firm. Every number and method from the orchestrator is a starting value. Say plainly that departures that serve the look are wanted. Sean: "Damn I wish the designers had taking a little creative control in this one".

## Keep the Look

  + **Fitting a component into its host is a redesign at the new size, not a scale-down.**
    - In glass-keys round 3, the picked keys shrank from 108 px to 67 px tall to fit the site's header, and the brief scaled the ridge band and the bevel down with them. The many-line band became a barcode of hard hairlines, and the thick crystal bevel thinned to flat rings. Sean: "it seems very clear to me what was lost in resizing and stuff and i want our process to better take those things into account."
    - So the brief names the look to keep as the goal, and gives the builder room to change the recipe to keep it: fewer strokes, inset lines, a bevel redrawn for the smaller size. Measured numbers are a starting point, never a reason to ship a look that's gone.
  + **Judge the look, not only the spec. Stop when the look is lost.**
    - Every compliance check in round 3 passed (positions, contrast ratios, pixel-aligned ribs), and the result still looked wrong.
    - Every builder and every reviewer answers one question at actual size, beside the reference: does this still read as the same object, and is it beautiful? If not, they fix it. If it can't be fixed within the brief, they stop and report instead of finishing.
    - Sean: "the entire glass effect that was so beautifully achieved in the nano banana image was completely lost here and that should have been reason for them to stop and either regroup internally, to you, or hard stop".
  + **When a rule blocks the look, make two.** The builder copies its work and builds a second version that breaks the blocking rule, named for the rule it breaks and why. The human sees the brief-faithful version beside the one that works. Sean: "its like they're too afraid to make things work. it almost makes me want them to just copy their work and make two if they hit that point".

## Before the Human Sees It

  + **A common-sense critic per result,** in every mode. It's a fresh agent with no stake in the work. It looks at actual size and zoomed in, beside what the work was built from, and answers:
    - what's obviously wrong, the kind of thing a person sees in one second;
    - whether anything is worse than its source;
    - whether it would be proud to show it.
    **Brief the critic with the human's firm words,** quoted, beside the reference. Name every place where they override the reference. Without them, the critic judges against the reference alone: in glass-keys round 3, a critic shown only the reference asked for keys sticking out past the edge, which Sean had ruled out. Sean: "always reads as 'aye, they don't understand the vision'".
    The critic passes the result or sends it back, at most twice. Then the orchestrator drops it, or tells the human plainly that it couldn't get there and why. For funnels this is round R5 (`DESIGN_FUNNEL.md`). Sean: "some kind of critical thinking common sense rounds to save us time on the straight up bad work that is just objectly bad especially when working from something good".
  + **The orchestrator's own review is a taste review,** at actual size and zoomed in, beside the reference. Passing on placement isn't passing. Work that has lost the look never goes to the human as a choice.

## Changelog

- **v1.1.0** (2026-12-08): brief from the latest words only; older notes aren't carried as context or limits.
- **v1.0.0** (2026-12-08): split from `DESIGN_FUNNEL.md` v2.8.0. Covers picking the mode (funnel, builder, artifact chat, component, Frontend Design), peer agents over scripts, design agents as designers, keeping the look at a new size, making two, and the critic. From the glass-keys rounds and Sean's comparison with his other projects.
