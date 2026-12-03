# Project Name — Goals & North Star (the review yardstick)

**What this is**: the durable capture of *why this project (or this initiative within it) exists and what "done" means as a whole product* — the thing every gap review measures the build against. The build docs (`assets/docs/archive/…`) say *how*; this says *what for*. When a reviewer asks "is this done," they measure against THIS — not against the build's own internal consistency. Sourced from [the concept document / high-level requirements / descriptive UX-UI writing that started this].

*(This doc is never written once and closed. A project's goals accumulate at its start; each new initiative inside the project adds its own north star from its own concept document — same mechanism, same file. See `~/.agents/protocol/GAP_REVIEW.md` for how reviews use it.)*

*(**The twin capture**: the descriptive UX/UI writing that seeds these goals is ALSO captured, in full fidelity, in the architecture doc's **Functionality & Experience Specification** — this file keeps the WHY; that section keeps the described behavior and feel, per surface, and every brief, including Frontend Design's, harvests from it. See `~/.agents/AGENTS.md` § V.)*

---

## Enduring project goals (the why — these outlast any single build)

- [North star 1 — what this project is fundamentally for, in the user's own words where possible]
- [North star 2]
- [Constraints that shape everything: budget, platform commitments, non-negotiables]

## This build's (or initiative's) North Star

[What "done" looks like for the current slice of work — one paragraph.]

## The whole-product intent (the part reviews keep missing)

**This is not a bag of features; it's a system whose pieces feed each other.** The per-feature work being built is table-stakes. The *goal* is the value loops the vision implies — and "done" means these are **wired**, not just present side-by-side:

- [Value loop 1 — e.g. "output of feature A becomes the input to feature B"]
- [Value loop 2]

## The standing mandate: requirements are NOT capped

A gap review's job includes **finding the capabilities and connections the plan doesn't yet have** — not only verifying that what's written works.

## How Decisions Get Made

Every main session states this in one line in its first reply, so Sean can change it (`~/.agents/AGENTS.md` § V, "State the decision mode"). Every kickoff prompt and compact argument carries it forward, exceptions included.

- **The lens:** [whose eyes small and medium calls are made through. Examples: a hiring manager's, the client's customers', the store owner's on a phone.]
- **What reaches Sean:** a fact only he knows, his own files, his hands (a credential, a sign-off), a taste call that needs his eyes, and any destructive or outward-facing action his delegation didn't cover. Everything else is decided, with a one-line reason in the decisions record: the active IMPLEMENT when the session is working on that build; a Frontend Design session's `INTEGRATION.md` (an early pass: `EARLY_PASS.md`); otherwise a Decisions section in the project's README (create it if it's absent).
- **Not a small or medium call:** a question about one control inside a flow nobody has walked. Bring Sean the walk instead.
- **The list:** about ten one-line items, each ending with the agent's default in square brackets, so he can answer by exception.
- **Exceptions for this project:** none yet. (For example: "design renders always need his eyes." A project that holds more than one kind of work, such as a product build and job-search sessions, names the lens for each kind here.)

## How reviews use this doc

Angle A (and any product-holism pass) measures the build against THIS: *does it deliver these goals, and are the pieces connected into the system described above?* **Missing functionality and missing valuable interconnections are first-class gaps** — especially early, before code exists, when integration is cheapest to add.

---
*Living doc. Update the North Star at each new build or initiative; keep the enduring goals + whole-product intent current as the vision sharpens. Hand this to every reviewer.*
