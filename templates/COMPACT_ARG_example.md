# Compact Arg: A Worked Example

A compact arg is the note you write for the fresh instance that continues after a `/compact`. It re-seeds a memoryless session with everything needed to keep going, at 0% context.

  - You write your own, when Sean asks. Not proactively, and not into a file. Agents' live args stay in chat; only this example is a file.
  - Long is fine. Context restarts at 0%, so carry everything forward.
  - Agents write the best ones once they see how much a good arg helps them. The two-orchestrator pattern, a planning thread and then a fresh execution thread, is where they get sharp, because each writes for the next.

What a good one carries, in this order:

  - **ROLE**: who you are, what work, which branch
  - **HARD RULE**: never touch `main`, how to deploy, safety constraints, the memory index
  - **DECISION MODE**: the lens calls are made through, the size of Sean's list, and any project exceptions (from the project's `GOALS.md`)
  - **STATE**: what's done and verified, with commit hashes
  - **The work itself**: each change, file- and line-specific, with the gotchas that bit
  - **TOOLING LEARNED**: what you found out about the tools
  - **REMAINING**: what's left, and who drives it
  - **RULES**: standing conventions
  - **LIKELY NEXT**: what the next session probably faces

It reads like it was written for the writer, because it was.

---

The example below is invented. The project, files, and hashes are made up; the shape and level of detail match real ones.

**ROLE**: Orchestrator for the post-launch bug-fix pass on Tidepool, a class-booking site for a small pottery studio. Branch `dev`.

**HARD RULE**

  - Never touch `main` until Sean explicitly signs off.
  - Deploying is `git push origin dev`, which auto-deploys the dev preview. The preview URL is in the project README.
  - I can't enter passwords. Sean logs in to the admin himself; his session persists in the Claude-in-Chrome browser, and I drive it from a new tab.
  - API keys live in `.env.local`. Use them in curl; never print them.
  - Memory index: `MEMORY.md`. Key notes: `[[reference_browser_testing]]`, `[[feedback_no_localhost_testing]]`, `[[feedback_short_chat_output]]`.

**DECISION MODE** (from `GOALS.md`): make the small and medium calls through the studio owner's lens, at the front desk on a busy Saturday. Bring Sean about ten one-line items, each with a default in [brackets]. Exception: any change to class prices goes to Sean.

**STATE**: v2.3.1, three booking fixes, done and verified live on the preview. Committed per file, pushed to `dev`, static gate green (`tsc` exit 0, `node --check` pass). Commits: `3f9c2a1` (`api/book.ts`), `8d14e70` (`admin/schedule.js`), `c52b9fe` (`public/booking.js`).

**The three fixes**

  + **#1 Double booking on the last seat** (`api/book.ts`, `reserveSeat`, ~L88)
    - Two requests could both read one free seat and both succeed.
    - The seat count now drops inside one conditional update that fails when the count is already 0. The second request gets a "class just filled" message.
    - Verified with two parallel curl requests: one 200, one 409.
  + **#2 Wrong time zone on the admin schedule** (`admin/schedule.js`, `renderWeek`, ~L140)
    - Class times rendered in UTC.
    - They now format in the studio's time zone, from `settings.timezone`. Gotcha: the weekly grid builds its own `Date` objects, so the fix had to cover the list and the grid.
    - Verified live: a 6 pm class shows at 6 pm in both views.
  + **#3 The waitlist button never appeared** (`public/booking.js`, `showFullState`, ~L212)
    - The full-class check compared `seats === 0`, but the API returns the count as a string.
    - It compares numbers now. Verified live on a class set to full.

**TOOLING LEARNED**

  - `confirm()` dialogs block automation. Stub them with `window.confirm = () => true` through the JavaScript tool.
  - The schedule re-renders after every change, so element references go stale. Find elements again each time.
  - Check attributes with the JavaScript tool. Use screenshots only for the visual.

**REMAINING** (Sean drives; nothing blocks)

  1. Copy for the "class just filled" message. Sean supplies it.
  2. The go-live tail: set the production webhook secret, then run the one-time seat backfill script by hand.
  3. Then fast-forward `dev` into `main`, only on Sean's explicit sign-off.

**RULES**

  - Per-file commits with descriptive messages, and no agent sign-off of any kind (`AGENTS.md` § IX).
  - Run the static gate after edits.
  - Test on the preview, not localhost.
  - When Sean designs out loud, reflect the landed design back in prose and keep going. Don't interrupt with questions.
  - Sean-facing text is plain and short. Long deliverables go in files.

**LIKELY NEXT**: Sean is testing hands-on and batching findings. Expect either more bugs to fix, or the go-ahead to run the go-live tail and fast-forward to `main`.
