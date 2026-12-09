# Dashboards

**Version**: v2.0.0 · **Last Updated**: 2026-12-09
**Purpose**: how a project's dashboard is built, kept, and read, and how a session hands off through it. Each project on the session loop keeps a **Per-Project dashboard**; the hub keeps an **All-Project dashboard** across them. Both are private artifact pages. Session types are in `AGENTS.md` § V.

A dashboard is where Sean follows a project, decides, and leaves notes, at a glance, between sessions. Formatted, grouped, visual pages read far faster than the same words as plain text. Sean, on why load control matters: it's "the human equivalent of keeping a clean context for an agent." For an agent, a dirty context causes mistakes. For a person, data overload stops progress or slows it to a crawl. And on what the pages replace: "It will improve my accuracy, speed, and responsiveness in a way that blocks of text and lists in terminal or app chat never could."

Sean says "dashboard", not "dash", and agents follow him in titles, docs, and replies.

Rules marked **[proposed]** are agent additions he hasn't confirmed yet. They stand until he changes them, and lose the mark once he confirms them.

## The Handoff Runs Through It

A session can end simply: the dashboards carry what used to be the closing roadmap and the list of items for Sean, and he answers on the page.

  + **Every close updates both dashboards:** the project's Per-Project dashboard and the All-Project dashboard, in every session loop and every wrap-up.
  + **A Next session tab comes first in the jump bar,** and jumps to the Next session section. The section itself sits first on the page **[proposed]**. It holds four things:
    - **Starts on [proposed]:** one or two lines naming what the next session does first.
    - **For you:** the items the next session expects from him, each with the agent's default in brackets. Fewer than ten.
    - **Roadmap:** a small one, five lines at most **[proposed cap]**, one line per step, nearest first. It's direction; the plan lives in the handoff.
    - **The kickoff,** shown with a Copy kickoff button **[proposed]**, exactly as `KICKOFF.md` holds it.
  + **Choosing a default needs no action from him.** At the next start, an unanswered For you item takes its default, and the session records the call. Three limits:
    - **Only when his answers can be read.** If the page's storage can't be read (or the page says notes were saved in his browser only), apply no defaults. Read what can be read, and put the rest at the top of the next close's For you.
    - **Public voice is never settled by silence.** Text that goes out in his voice waits for his word.
    - **Design review is never settled by silence.** It needs his eyes.
  + **The kickoff points at the page.** He weighed having the agent edit the kickoff as items close; the agent's call **[proposed]** is a short, stable kickoff that points the next agent at the handoff and at the dashboards' Next session sections and storage. The agent reads his answers there, so the kickoff doesn't change when he answers, and he never pastes items into it.
  + **The last reply is short:**
    - the dashboard link or links;
    - a call-out of a few lines: what was added to the page, anything urgent for the next session (what it should start on, or what must happen before it can), and anything being waited on;
    - one line naming the next step;
    - the compact note and the kickoff, in code blocks, since he pastes them.
    The roadmap and the For you list aren't repeated in chat.

## What Goes on It

Load control governs everything else. Show only what needs his attention, in priority order.

  + **Choose what to show.**
    - Decisions he must make: fewer than ten, each with the agent's default in brackets.
    - Items he should know, shown as visibly secondary FYI.
    - Anything that needs no attention isn't shown at all.
  + **Clear what's done.** A resolved bug, an answered question, or a confirmed note is removed at the next update, not left checked off. The page shows the present state, not a history.
  + **Big picture early.** The project's thesis and where it's heading come before the lists. A blurb under a section can state that section's guiding idea, and it can improve over time.
  + **For design work, a design-language space.** The written direction is shaped there in small chunks over time, with visual options and links out to design artifacts. Sean looks at the dashboard more often than he sits down for a review, so design thinking can move between sessions.
  + **Every section has set content and a set length.** Agents drift in ways that are understandable but unwanted, such as a list that grows because each item seems reasonable. So each section type has a spec, below, and its caps are hard.

### Section Specs

| Section | What belongs | Cap | Cleared when |
| --- | --- | --- | --- |
| Next session | Starts on, For you, roadmap, kickoff | 2 lines; under 10; 5 lines | rewritten every close |
| Big picture | thesis, phase, where it's heading, start-here | a thesis of 1–2 sentences | rewritten when it changes |
| For you (outside Next session) | decisions not tied to the next session | under 10 across the page | he answers, or silence takes the default |
| Unresolved | items he marked "needs more detail" | none; appears only when used | answered |
| This week | dated items for the next seven days | 7 days | the date passes |
| Next build | the build's steps, with progress | the current build only | the build ships |
| Gaps / bugs | open problems, by severity | open ones only | resolved |
| Design language | settled and shaping direction | short lines | superseded |
| Decisions made | recent calls, dated | the latest 10 **[proposed]** | older ones live in the decision record |
| FYI | what he should know, secondary | 6 **[proposed]** | read and confirmed, or stale |

Sections he hasn't spoken to yet are filled in as he gives feedback on them.

## How It's Built

  + **A jump bar across the top,** so he can get around the page: one tab per section, Next session first. Each tab shows its section's count, and the bar stays in view as he scrolls **[proposed]**.
  + **Each section type has its own unmistakable visual form.** He finds a section by its look without reading. So "Next session" looks nothing like "For you", which looks nothing like "Next build", "Bugs", "Decisions made", "FYI", or "Big picture". Each type gets a different shape, color field, and layout, not the same list under a new heading. A section type keeps its form on every project's dashboard, so learning one page teaches them all.
  + **A visual of size and flow**, not only lists: a lane or flow of stages with counts, a stacked bar by group, or progress over time.
  + **Headlines first, details folded.** Every item shows its headline. Its detail is an accordion, so what he already knows never re-enters his head.
  + **Marked as new since he last looked [proposed].** An item added or changed since his last visit carries a small "new" mark, so he reads only the change.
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
  + **A freshness stamp [proposed].** The page shows when its data was last updated, and by which session.
  + **Links to sources.** Every item's ID or source path links to the file on GitHub (`/blob/<branch>/<path>#L<n>`). Use a plain `<a href>`, since `window.open` fails in artifacts.
  + **Nothing unexplained.** Every visual element explains itself, or it isn't on the page.

## Identity: Telling Dashboards Apart

He should know which project a dashboard is for before reading a word, get around it quickly, and learn each project's look over time.

  + **The title is the project's name only:** "Portfolio", not "Per-Project Dash: Portfolio". The All-Project dashboard is titled "Projects". The title is what the browser tab shows.
  + **Icons.** In a browser tab, the artifact's icon is one generic word, with no color of its own. Each dashboard gets a different word, kept stable; the All-Project dashboard's is its own. He asked for icons in project colors: a dashboard installed as a desktop app from the Claude desktop app gets its own window and icon, which can carry the project's color. Whether to install them is his call.
  + **A theme per project, fixed once chosen:** an accent color, and possibly a display typeface **[proposed]**, recorded in the project's data file and kept stable so he learns them. The page's top band, jump bar, and headings carry it. Section forms and their meaning stay the same across projects; only the theme changes.
  + **The All-Project dashboard has a distinct look of its own,** different from every project's theme, and shows each project in that project's color, so the colors teach themselves.

## Where It Lives

  + **The hub.** A private repo holds every dashboard: `dash/template/` (one shared renderer), `dash/projects/<project>.json` (one data file per project), `dash/all/` (the All-Project dashboard), and `dash/README.md`, which holds the schema, the publish steps, and the artifact URLs. Public projects never carry private status this way.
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
    - When `db` is unavailable, the page falls back to the browser's storage and says so on the page. Agents can't read that fallback (§ The Handoff Runs Through It, the limits on defaults).

## Keeping It Current

  + **At every start,** the session reads the dashboards' `db` notes and confirmations, and his answers to the Next session items. Unanswered items take their defaults, within the limits above, and each call is recorded. It routes each note to its tier (`protocol/MEMORY_ROUTING.md`) and ledgers a long batch (`AGENTS.md` § V). Confirmed items are cleared at the next update.
  + **At every close,** the session rewrites the Next session section, updates its project's data file in the hub, and republishes that Per-Project dashboard with `publish_files`. It also updates and republishes the All-Project dashboard. Push the hub with the other repos. Then the short last reply.
  + **Mid-session,** a dashboard needn't be republished. Republish it when something is better said on the page than in chat.
  + **Check before publishing:**
    - headless at 1440 and 390, with no console errors and no sideways overflow;
    - every source path exists;
    - a look at actual size: does each section read as a different kind of thing at a glance, and does the page read as its project?

## Growing the Pattern

The dashboards are built out one step at a time, so a structure is settled before the next is added. Directions Sean has named, for later steps:
  + what agents send him that isn't conversation (reports, lists, status) moves from chat onto the pages; conversation stays in chat;
  + the dashboards feed the archive flow. The shape is still to be settled with him: his notes on a page saved exact to the private archive, what's cleared from a page landing in its record, or both.

Ideas agents have raised, not yet built **[proposed]**:
  + dictation into the notes fields, since he often thinks out loud;
  + a desktop-app install per dashboard, with its own colored icon and a notification when a session closes.

When he states a preference about the pages, it goes into this doc as a rule.

## Changelog

- **v2.0.0** (2026-12-09): Moved from `references/` to `protocol/`.
  - **From his second note on the dashboards:**
    - the session handoff runs through the dashboards, updated at every close;
    - a Next session tab first in the jump bar, with For you items and a small roadmap;
    - choosing a default needs no action;
    - the kickoff points at the page instead of carrying the items;
    - a short last reply;
    - format and content rules for every section;
    - titles are the project's name only;
    - a look per project, and a distinct look for the All-Project dashboard;
    - "dashboard", not "dash".
  - **Agent additions, marked [proposed]:**
    - the Next session section first on the page, with "Starts on" and Copy kickoff;
    - the caps;
    - limits on silent defaults: not when storage can't be read, never for public voice or design review;
    - the section spec table;
    - per-tab counts;
    - new-since-last-look marks;
    - a freshness stamp;
    - the dictation and desktop-app ideas.
- **v1.0.0** (2026-12-09): New. Section types each get their own look; headlines show with details folded; confirm controls, notes, copy buttons, and workshop fields; `db` storage that agents read and write; the hub layout; updates at every close. From Sean's notes on the first project dashboard.
