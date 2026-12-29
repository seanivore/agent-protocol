# Dashboards

**Version**: v2.3.5 · **Last Updated**: 2026-12-29
**Purpose**: how a project's dashboard is built, kept, and read, and how a session hands off through it. Each project on the session loop keeps a **Per-Project dashboard**; the hub keeps an **All-Project dashboard** across them. Both are private artifact pages. Session types are in `AGENTS.md` § V.

A dashboard is where Sean follows a project, decides, and leaves notes, at a glance, between sessions. Formatted, grouped, visual pages read far faster than the same words as plain text. Sean, on why load control matters: it's "the human equivalent of keeping a clean context for an agent." For an agent, a dirty context causes mistakes. For a person, data overload stops progress or slows it to a crawl. And on what the pages replace: "It will improve my accuracy, speed, and responsiveness in a way that blocks of text and lists in terminal or app chat never could."

Sean says "dashboard", not "dash", and agents follow him in titles, docs, and replies.

**A two-way channel (Sean, 12-15).** He works through the pages, not only reads them: what he types or marks saves where the next session reads it, so he never copies anything over. Polishing them is what makes room for more interaction.

Rules marked **[proposed]** are agent additions he hasn't confirmed yet. They stand until he changes them, and lose the mark once he confirms them.

## The Handoff Runs Through It

A session can end simply: the dashboards carry what used to be the closing roadmap and the list of items for Sean, and he answers on the page.

  + **Every close updates both dashboards:** the project's Per-Project dashboard and the All-Project dashboard, in every session loop and every wrap-up.
  + **The jump bar reaches Next session,** which sits last on the page, below the work and This week (Sean, 12-15). It holds four things, and nothing repeated from elsewhere:
    - **Starts on:** one or two lines naming what the next session does first.
    - **Needed before the next kickoff:** only the urgent items, each a checkbox plus a link to its row. They are entries already on the page, not a second list (Sean, 12-15). Two exceptions: an item that needs his word (an approval, public voice, a design sign-off) is a link only, answered on its row, where Got it and Done wait until he has typed his answer; and an item with parts shows its progress, since it completes only through its parts.
    - **Roadmap:** five lines at most, nearest first, plain text. It's direction; the plan lives in the handoff.
    - **The kickoff,** out of the way behind a "Kickoff text" toggle, with a Copy button, exactly as `KICKOFF.md` holds it.
  + **Choosing a default needs no action from him.** At the next start, an unanswered For you item takes its default, and the session records the call. Three limits:
    - **Only when his answers can be read.** If the page's storage can't be read (or the page says notes were saved in his browser only), apply no defaults. Read what can be read, and put the rest at the top of the next close's For you.
    - **Public voice is never settled by silence.** Text that goes out in his voice waits for his word.
    - **Design review is never settled by silence.** It needs his eyes.
    - **A tick is never his approval.** A production push, public voice, or a design sign-off is a decision in For you that needs his word (no default taken); the checks that lead up to it can be parts, but ticking them approves nothing.
  + **The kickoff points at the page.** He weighed having the agent edit the kickoff as items close; the agent's call **[proposed]** is a short, stable kickoff that points the next agent at the handoff and at the dashboards' Next session sections and storage. The agent reads his answers there, so the kickoff doesn't change when he answers, and he never pastes items into it.
  + **The last reply is short:**
    - the dashboard link or links;
    - a call-out of a few lines: what was added to the page, anything urgent for the next session (what it should start on, or what must happen before it can), and anything being waited on;
    - one line naming the next step;
    - the compact note and the kickoff, in code blocks, since he pastes them. The kickoff is copied from the project's `KICKOFF.md` as it stands, the same text the dashboards carry, never written by hand (his note: a hand-written one drifted from the dashboard's). A project can script the check (get-paid: `dash/tools/close.py` fails while a dashboard's kickoff differs, and prints the text).
    The roadmap and the For you list aren't repeated in chat.

## What Goes on It

Load control governs everything else. Show only what needs his attention, in priority order.

  + **Choose what to show.**
    - Decisions he must make: one For-you list per page, each with the agent's default. It shows the top nine, with "Show all".
    - Anything that needs nothing from him isn't shown at all: no FYI, no Decisions made, no design-language sheet, no agent-facing lists (found leads, back-end notes). Those live in the docs (Sean, 12-15).
  + **Clear what's done.** A resolved bug, an answered question, or a confirmed note is removed at the next update, not left checked off. The page shows the present state, not a history.
  + **What he acts on comes first.** For you, then the project's working component (a jobs board, a fix list), then a field to add more, then the work in order, This week, and Next session. A blurb under a section can state its guiding idea in a line.
  + **Every section has set content and a set length.** Agents drift in ways that are understandable but unwanted, such as a list that grows because each item seems reasonable. So each section type has a spec, below, and its caps are hard.

### Entries and Spaces

Sean's vocabulary for what's on a page (12-16, his dashboard-feedback doc). Build new components from his words in that doc, not from a summary of it, and check the data against it before every publish.

  + **Entries** are what a page lists.
    - An **item** is an entry on a list: it carries a default to accept, takes a short reply, or points to a task.
    - A **task** is an entry on a board: it needs work away from the page, like a job to apply to. A board shows its tasks across a chart space, with search and filters to manage them.
    - **Every entry in the work list and in "Agent queued" says who it's for:** a small "You" or "Agent" mark (from the required `owner`), so he can tell at a glance which ones need him. For you holds only his entries, so its rows carry no mark. Entries for the agent stay visible; he marks them only if he wants to nudge one along.
    - **Every entry he might act on carries a default,** in For you and in the work list alike.
  + **Completions,** the ways an entry is finished and handed to the agent; a space may combine them:
    - a check box that clears it;
    - a saved status that keeps a board accurate and flags it for the next session;
    - a dropdown or a text field, for details that go with it;
    - Got it, which accepts the default or the note;
    - More details, which asks the agent for more;
    - Done, which any item can take;
    - **progress:** an entry with several parts to complete. Each part has its own check box, and checking every part completes the entry, which then leaves its spaces like Done. The ticks save in the store, on the entry's record. He ticks the parts of his entries and shared ones; on the agent's own entries the parts are read-only progress for him, and the agent ticks them.
  + **Pointer buttons: one for each task to complete or related item to find,** opening or downloading what it needs. An entry that covers several tasks never gets one button for all of them: it gets parts, each with its own pointer.
  + **Spaces** hold entries: a **list** holds items, a **board** holds tasks.
    - A **shared** space is where an entry lives, its origin. **An entry is in one shared space at a time.** It can move between them by its tags, and finishing it removes it from all of them. A space with no conditions is isolated: its entries stay where they were made. Never add the same work twice in two spaces: keep one origin and pin it where else it needs to show. Different work about the same thing (sending an application, outreach for it, a check-in) is separate entries; that isn't one entry in two spaces.
    - A **highlight** space pins entries from elsewhere without owning them: For you shows priority and urgent entries, This week shows dated ones. A pinned entry is a link, never a second copy: clicking it opens its origin, conditions applied. For you is also the origin of decisions that live only there.
  + **Tags move entries.** A `group` folds later work under a closed toggle (sprints, waves, "after X"). `priority` (from an optional date on) pins an entry into For you; `urgent` (also with an optional date) puts it on top of For you, marked. On an entry already in For you, the same tags set its order. A `date` pins it to This week.
  + **This week's toggle.** Finishing a dated entry clears it from This week, unless he turns on that entry's keep toggle; then it stays, struck through. The toggle saves in the store.
  + **Ongoing agent work** (a mail check each session) and items he has acknowledged sit in a condensed "Agent queued" list under the work, still open to a note.

### Section Specs

  + **For you.** What belongs: every decision waiting on him, with defaults, and links to urgent or priority entries from other spaces, urgent first. Cap: the top nine shown, "Show all" for the rest. Cleared when he answers (the row moves to Waiting on the agent), the pinned entry is finished at its origin, or silence takes the default.
  + **A working component.** What belongs: the project's own board (jobs, fixes). Open ones first, finished ones folded. Cleared by the work's own states.
  + **Inbox.** What belongs: free note fields for new leads, fixes, notes. One field, more with "+ Note". Archived word for word and emptied by the next session; drafts wait.
  + **The work, in order.** What belongs: entries both sides move, each with who it's for, a default, and Got it, More details, and Done. The current work shows; later waves sit under a closed group. Cleared when done; acknowledged ones fold into "Agent queued" until the agent finishes them.
  + **This week.** What belongs: dated entries, each a link to its origin row. Seven days, plus past due and later. Cleared when the entry is finished (unless kept) or its date passes.
  + **Next session.** Starts on (2 lines), the urgent checklist (9), the roadmap (5 lines), and the kickoff. Rewritten every close.

Sections he hasn't spoken to yet are filled in as he gives feedback on them.

## How It's Built

  + **A jump bar across the top,** so he can get around the page: one tab per section, Next session first. Each tab shows its section's count, and the bar stays in view as he scrolls **[proposed]**.
  + **One component set, shared by every dashboard (Sean, 12-15: "copy concepts across dashboards so they 're familiar and only need to be optimized once").** The same For-you list, row, inbox, calendar, and Next session on every page, built and tuned once in the shared template. One type style everywhere; color alone tells the dashboards apart (12-16: per-page faces made some pages feel poorly designed once the structure was shared). Components still look different from each other, so he finds one by its look.
  + **Wide rows, never narrow folds with a field inside.** Every item is a full-width row: its headline, and when opened, its detail, its note field, and its buttons at full width. A narrow card or chip that expands is poor to write in. Small things that point somewhere (a calendar entry, a checklist line) are links that jump to the full row and open it.
  + **A visual of size and flow** where the work has one, such as a funnel drawn to scale, with counts that move live as he changes things.
  + **Headlines first, details folded.** Every item shows its headline; its detail opens in place. **Every fold starts closed on load, except the For you list** (12-16: an open box of answered rows read as a wall of new work).
  + **Marked as new since he last looked [proposed].** An item added or changed since his last visit carries a small "new" mark, so he reads only the change.
  + **Checkboxes only for progress:** the parts of one entry, or the steps of a specific list. A check mark whose meaning isn't plain ("I feel weird about the check marks on these idk what it means", 12-16) gives way to the marks below.
  + **Got it, More details, and Done on each item,** in For you and in The work alike. One press saves what he typed and the mark together. In For you, the row leaves his list for a small "Waiting on the agent (n)" box; in The work, an item he acknowledged folds into a condensed "Agent queued" list, still open to a note. Each shows his text and can be undone. The next session answers or applies each, then clears it.
  + **Note fields he writes in** (12-16), on every row and in the inbox:
    - three lines when empty, growing with the text; with text, a field loads collapsed to its first line, and a click opens it with the cursor at the end;
    - the height he drags it to, and where it's scrolled, are kept in the store, so they follow him across devices;
    - a line that starts with `-` or `1.` continues the list on Return, and Return on a bare marker ends it;
    - the inbox holds several notes ("+ Note"), each with small toggles: a one-line subject, `!` urgent (read first), and draft (held: the agent leaves it until he turns draft off).
  + **Indicators a board can sort and filter by,** chosen with him: small marks for what matters most when choosing what to work on first (a value threshold, a best-fit mark), and sorts that match how he works through the board.
  + **A space for the agent's strategies, where it has several** (12-16): each one with when it last ran, what it found, and a Focus toggle, so he can steer the next session by mood or need.
  + **Changes he can make on the page,** such as a status with a date, save at once and show as "pending" until the next session writes them into the record.
  + **No copy buttons for notes.** What he types saves to the store; copying over is the failure this replaces. A "Copy my notes" button appears only in the banner shown when the store can't be reached.
  + **Search ignores case and accents.**
  + **Every link off the page opens in a new tab.**
  + **Files he needs** (a resume, a letter) ride inside the private artifact and save through the `downloads` capability, which shows a confirmation; the page's frame can't start a download itself. Never a public link.
  + **Workshop fields** (a component kept in the template, used only when a project needs one). A shared, editable text block for something worked on together over time, such as a design north star or an entry's story.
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
  + **A theme per project, fixed once chosen:** an accent color, recorded in the project's data file and kept stable so he learns it. The typeface is shared (12-16). The page's top band, jump bar, and headings carry it. Section forms and their meaning stay the same across projects; only the theme changes.
  + **The All-Project dashboard has a distinct look of its own,** different from every project's theme, and shows each project in that project's color, so the colors teach themselves.

## Where It Lives

  + **The hub.** A private repo holds every dashboard: `dash/template/` (one shared renderer), `dash/projects/<project>.json` (one data file per project), `dash/all/` (the All-Project dashboard), and `dash/README.md`, which holds the schema, the publish steps, and the artifact URLs. Public projects never carry private status this way.
  + **A data file renders real docs.** Each item cites the doc it comes from: the handoff, a queue, the plan, a tracker. The JSON is a view of those docs, never a new record. The required fields:
    - `id`, `title`, `detail`;
    - `group` and `kind`;
    - `owner` (who it's for; shown on the row);
    - `parts`, when the entry has several things to finish, each with its own pointer;
    - `source` (repo, path, and optional line);
    - optional `due` and `links`.
  + **Notes and workshop text live in the artifact's `db` storage.** Declare `{db:{}, user:{}}` on the artifact.
    - Storage keeps notes across browser and computer restarts, and across devices.
    - Agents read it with `db_get` and `db_query`, and write drafts with `db_write` and `db_str_replace`.
    - Use one document per item. The page never seeds data on load: the agent writes seeds after publishing.
    - When `db` is unavailable, the page falls back to the browser's storage and says so in a banner across the top, not a footnote. Agents can't read that fallback (§ The Handoff Runs Through It, the limits on defaults). Never publish a dashboard without its `db` declared.
    - One collection, `notes`, one document per row; a row that takes a status carries it in the same document. Adding a capability re-declares the existing rules with it, never without them.

## Keeping It Current

  + **At every start,** the session reads the dashboards' `db` notes and confirmations. **His words are archived word for word before anything is applied,** and a document is deleted only after what it asked for is done and checked; never before. **He can keep writing while an agent works,** so a delete uses the `ifVersion` from the read that was archived. If the store refuses it, he changed the document since: re-read it, archive the new version, and treat it as new (route it, or leave it for the next reader). Never re-read and delete in one move. Nothing he writes mid-run is lost: the store keeps it until a reader archives it, and republishing a page's data files never touches the store. A script does the mechanical part (archive, then apply status changes to the record and rebuild the page's data); the rest is routed like any of his notes. Unanswered items take their defaults, within the limits above, and each call is recorded. It routes each note to its tier (`protocol/MEMORY_ROUTING.md`) and ledgers a long batch (`AGENTS.md` § V). Confirmed items are cleared at the next update.
  + **Then triage into batches, one area per session.** The dashboards bring far more of his input at once, across projects: "I'm just giving output as much as I can all over the place naturally, so the triage for grouping and organizing work seems lke a natural important step that used to happen more on my own in the notes I keep personally" (12-16). After archiving, sort his notes into batches by area (one project's build, the job hunt, the dashboards themselves), with quick replies and routing as a small batch of their own. The session runs one batch fully, with every check (`AGENTS.md` § V); the rest is held on the dashboards, each batch tagged for its own session, so he can see what's waiting. The close says which batch it finished and which comes next. Running batches in parallel, one peer orchestrator each, waits on better-planned helpers.
  + **Drafts wait; urgent notes come first.** A note marked draft is archived but not acted on; an urgent one is read before the rest.
  + **Check the data against his model before publishing,** as strictly as the build: every entry has an owner and, where he might act, a default; one origin per entry; parts and one pointer per task wherever an entry covers several; the urgent items carry `urgent`. A paraphrase of his model drops parts of it, so check against his words.
  + **At every close,** the session appends the day's finished work to the diary (a closed fold on the All-Project dashboard, kept for later: resume dates, pricing work), recomputes what one page shows of another (counts carry an "as of" date, since one artifact can't read another's store), rewrites the Next session section, refreshes the strategies space from the newest search log (when each strategy last ran and what it found), updates its project's data file in the hub, and republishes that Per-Project dashboard with `publish_files`. It also updates and republishes the All-Project dashboard. Push the hub with the other repos. Then the short last reply.
  + **Mid-session,** a dashboard needn't be republished. Republish it when something is better said on the page than in chat.
  + **Check before publishing:**
    - headless at 1440 and 390, with no console errors and no sideways overflow;
    - every source path exists;
    - a look at actual size: does each section read as a different kind of thing at a glance, and does the page read as its project?

## Growing the Pattern

The dashboards are built out one step at a time, so a structure is settled before the next is added. Directions Sean has named, for later steps:
  + what agents send him that isn't conversation (reports, lists, status) moves from chat onto the pages; conversation stays in chat;
  + the dashboards feed the archive flow: his notes on a page are saved exact to the private archive before they're applied (settled 12-15); what's cleared from a page landing in its record is still to be settled with him;
  + **Script-built pages (Sean, 12-15: "a future where things can be added to repo in structured, expected way and a script will be able to run to update waht needs to go where on dashboards").** Each project keeps its dashboard-bound facts in structured docs, and one script places them; the job tracker's build script is the first case.

Ideas agents have raised, not yet built **[proposed]**:
  + dictation into the notes fields, since he often thinks out loud;
  + a desktop-app install per dashboard, with its own colored icon and a notification when a session closes.

When he states a preference about the pages, it goes into this doc as a rule.

## Changelog

  - **v2.3.3** (2026-12-16): the agent's own entries show their parts as read-only progress; different work about one thing is separate entries.
  - **v2.3.2** (2026-12-16): the urgent checklist gives an item that needs his word a link, never a checkbox, and its Got it and Done wait for his typed answer.
  - **v2.3.1** (2026-12-16): who-it's-for marks named where they're built (the work list and Agent queued); a tick is never his approval; the strategies space refreshed at every close.
  - **v2.3.0** (2026-12-16): his model applied as he wrote it: one shared space per entry, with highlights linking to the origin; progress, where checking every part completes the entry; one pointer per task; This week's keep toggle; who each entry is for; defaults on every entry he might act on; the data checked against his words before publishing; Section Specs as a list.
  - **v2.2.0** (2026-12-16): Entries and Spaces, Sean's vocabulary; Got it, More details, and Done on every item, with "Agent queued"; note fields that collapse, grow, keep their size, continue lists, and come several to an inbox with subject, urgent, and draft; folds closed on load but For you; one type style, color alone; board indicators and sorts; a strategies space with Focus; the diary; "as of" counts.

- **v2.1.0** (2026-12-15): From Sean's notes on the dashboards after launch.
  - **His rules:**
    - a two-way channel: what he types saves where the next session reads it, so no copy buttons;
    - one component set across every dashboard, tuned once; color and font tell them apart;
    - one For-you list (For you and decisions merged); Got it and More details save his text and move the row out of his list;
    - Next session last on the page, reached from the jump bar: Starts on, an urgent checklist linking to For-you rows, the roadmap, the kickoff tucked away;
    - wide rows, no narrow folds with fields; calendar entries jump to the full row;
    - every outside link in a new tab; search ignores case;
    - less on screen: no FYI, no Decisions made, no design-language sheet, no agent-facing lists;
    - the direction of script-built pages.
  - **Agent additions:** the archive-before-apply rule for his page notes; a loud banner and no publish without `db`; files through the `downloads` capability; pending status changes counted live; the top-nine cap with "Show all".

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
