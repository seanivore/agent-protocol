# Dashboards

**Version**: v1.0.0 · **Last Updated**: 2026-12-09
**Purpose**: how a project's dashboard is built, kept, and read. Each project on the session loop keeps a **Per-Project Dash**; the hub keeps an **All-Project Dash** across them. Both are private artifact pages. Session types are in `AGENTS.md` § V.

A dashboard is where Sean follows a project, decides, and leaves notes, at a glance, between sessions. Formatted, grouped, visual pages read far faster than the same words as plain text. Sean, on why load control matters: it's "the human equivalent of keeping a clean context for an agent." For an agent, a dirty context causes mistakes. For a person, data overload stops progress or slows it to a crawl.

## What Goes on It

Load control governs everything else. Show only what needs his attention, in priority order.

  + **Choose what to show.**
    - Decisions he must make: about ten at most, each with the agent's default in brackets.
    - Items he should know, shown as visibly secondary FYI.
    - Anything that needs no attention isn't shown at all.
  + **Clear what's done.** A resolved bug, an answered question, or a confirmed note is removed at the next update, not left checked off. The page shows the present state, not a history.
  + **Big picture first.** The project's thesis and where it's heading come before the lists. A blurb under a section can state that section's guiding idea, and it can improve over time.
  + **For design work, a design-language space.** The written direction is shaped there in small chunks over time, with visual options and links out to design artifacts. Sean looks at the dashboard more often than he sits down for a review, so design thinking can move between sessions.

## How It's Built

  + **Each section type has its own unmistakable visual form.** He finds a section by its look without reading. So "For you" looks nothing like "Next build", which looks nothing like "Bugs", "Decisions made", "FYI", or "Big picture". Each type gets a different shape, color field, and layout, not the same list under a new heading.
  + **A visual of size and flow**, not only lists: a lane or flow of stages with counts, a stacked bar by group, or progress over time.
  + **Headlines first, details folded.** Every item shows its headline. Its detail is an accordion, so what he already knows never re-enters his head.
  + **Checkboxes where they earn their place.** Use them to show progress through a specific list, such as a build's steps or the overall launch list, and as the confirm mark below. Bugs and similar items don't need one: agents remove them when they're resolved.
  + **A confirm control on answers and notes.** He marks an item "understood", or "needs more detail".
    - "Understood" is the agent's cue to clear it at the next update.
    - "Needs more detail" moves it to an Unresolved section, which the next session answers.
  + **A notes field on items that invite comment,** such as bugs, build items, and decisions. He gathers notes on the page instead of elsewhere.
  + **Copy buttons.** One on each note copies the item's id, title, and note. A "Copy all notes" button gathers every note as grouped Markdown, for one paste into a feedback doc. Artifact comments are for one-off notes; a batch of related notes reaches the agent better as one doc.
  + **Workshop fields.** A shared, editable text block for something worked on together over time, such as a design north star or an entry's story.
    - It has two layers. The long form is a roomy drawer where he writes freely; it folds once it has text. The distilled text is the concise version, shown on top.
    - The agent condenses the long form into the distilled text, and he edits it in place. Thinking often arrives long and ends concise, and the field carries it the whole way.
    - It shows who edited it last and when, and the previous version is one click away.
  + **Links to sources.** Every item's ID or source path links to the file on GitHub (`/blob/<branch>/<path>#L<n>`). Use a plain `<a href>`, since `window.open` fails in artifacts.
  + **Nothing unexplained.** Every visual element explains itself, or it isn't on the page.

## Where It Lives

  + **The hub.** A private repo holds every dashboard: `dash/template/` (one shared renderer), `dash/projects/<project>.json` (one data file per project), `dash/all/` (the All-Project Dash), and `dash/README.md`, which holds the schema, the publish steps, and the artifact URLs. Public projects never carry private status this way.
  + **A data file renders real docs.** Each item cites the doc it comes from: the handoff, a queue, the plan, a tracker. The JSON is a view of those docs, never a new record. The required fields:
    - `id`, `title`, `detail`;
    - `group` and `kind`;
    - `owner`;
    - `source` (repo, path, and optional line);
    - optional `due` and `links`.
  + **Notes and workshop text live in the artifact's `db` storage.** Declare `{db:{}, user:{}}` on the artifact.
    - Storage keeps notes across browser and computer restarts, and across devices.
    - Agents read it with `db_get` and `db_query`, and write drafts with `db_write` and `db_str_replace`.
    - Use one document per item. The page never seeds data on load: the agent writes seeds after publishing.
    - When `db` is unavailable, the page falls back to the browser's storage and says so on the page.

## Keeping It Current

  + **At every close,** the session updates its project's data file in the hub, then republishes that Per-Project Dash with `publish_files`. An All-Project session also republishes the All-Project Dash. Push the hub with the other repos.
  + **At every start,** the session reads the dashboards' `db` notes and confirmations. It routes each note to its tier (`protocol/MEMORY_ROUTING.md`) and ledgers a long batch (`AGENTS.md` § V). Confirmed items are cleared at the next update.
  + **Check before publishing:**
    - headless at 1440 and 390, with no console errors and no sideways overflow;
    - every source path exists;
    - a look at actual size: does each section read as a different kind of thing at a glance?

## Changelog

- **v1.0.0** (2026-12-09): New. Section types each get their own look; headlines show with details folded; confirm controls, notes, copy buttons, and workshop fields; `db` storage that agents read and write; the hub layout; updates at every close. From Sean's notes on the first project dashboard.
