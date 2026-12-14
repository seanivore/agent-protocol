# Tooling Ledger

**Version**: v1.2.4 · **Last Updated**: 2026-12-13
**Purpose**: the tools that have proven out on this machine, one per job, with the gotcha each one taught us. Reach here first. Look for something new only when no entry covers the job, or the listed tool fell short.

---

## The Standing Permission

Keep the work agentic. If a tool would let you do a job yourself instead of handing it to Sean, find it, install it, and use it. You don't need to ask first (`AGENTS.md` § III, "Reach for the documented mechanism").

  + **The balance:** this ledger holds what has already been learned, so agents don't re-research a solved job or install a second tool for it.
    - Use the listed tool for its job.
    - Look further only when there's no entry, the entry failed, or a clearly better tool has appeared. Check current docs; training data is dated.
  + **When a new tool proves out,** it replaces the old entry rather than sitting beside it. Record what made it better. This keeps the ledger a set of preferences instead of a pile.
  + **Keep installs scoped, and permanent when they recur:**
    - a one-off dependency goes in a project-local install or `uv run --with`;
    - a tool that recurs across sessions or projects gets a permanent home: a global install, or `~/.agents/tools/` for Node tools (its `package.json` pins them, and `node_modules/` is git-ignored);
    - never install a recurring tool in a session scratchpad. A restart wipes it, and the next session reinstalls it.
  + **Clean up only what you made:**
    - never `brew uninstall` a tool you tried without `HOMEBREW_NO_AUTOREMOVE=1`. Homebrew otherwise also removes every package it thinks nothing needs. On 2026-12-13, dropping one test tool took 11 others with it, OpenSSL and Python included. They were reinstalled, and checked;
    - work in your own subfolder of a shared scratchpad, and delete only that folder. A `rm *.mjs` at its top level the same day erased other agents' scripts.
  + **Never** install anything that needs Sean's credentials without telling him, and never put a key in a command line or a file in a repo.

## By Job

### Screenshots, Recordings, and Driving a Page

  + **Playwright** (Node), installed permanently in `~/.agents/tools/` with its Chromium and WebKit browsers.
    - If `~/.agents/tools/node_modules` is missing (a new machine), install once: `npm ci --prefix ~/.agents/tools && npx --prefix ~/.agents/tools playwright install chromium webkit`.
    - **The shot script:** `node ~/.agents/tools/shot.mjs <html|url> <outdir> [--sizes 1440x900,390x844] [--states ",#ai"] [--scroll 0,0.5,1] [--full] [--reduced] [--engine chromium|webkit|safari] [--soak <minutes>] [--root <dir>]`. Its header documents every option. Copy it or extend it; don't rewrite it.
    - **Phone sizes (width 600 or less) shoot in WebKit, wider sizes in Chromium, by default.** Use WebKit for phone layout and touch behavior.
    - **Playwright WebKit is not Safari** (verified 2026-12-03). It reports `backdrop-filter` as supported and paints no blur, headless or headed. Masks, `mix-blend-mode`, and `background-clip: text` render. Never judge glass or blur from it, and never drop a standard technique because a test tool can't show it. Judge glass in Chromium, phones included (`--engine chromium --sizes 390x844`). A WebKit run prints a note when the page uses `backdrop-filter`.
    - **File names carry the engine when `--engine` is given** (`390x844-chromium.png`), so a forced-engine check never overwrites a default run's shots. `errors.txt` is appended under a header per run.
    - A script that imports Playwright resolves it from its own folder, so a new script that needs it lives in `~/.agents/tools/`, or imports it by absolute path.
    - Use it for exact viewports, full-page shots, scroll stops, reduced motion, `recordVideo`, and console and failed-request logs.
    - **Background and agent runs stay headless** (Sean, 2026-12-07: "it is rad when it all happens in the back end instead of inturrupting me while I"m working on other stuff"). `shot.mjs` runs headless, and new Playwright scripts set `headless: true`. A render or check agent never launches a headed browser and never uses Claude-in-Chrome, because both open windows over his work. The only visible window allowed is the orchestrator's real-Safari pass, which he schedules. Where a visible window can't be avoided, minimizing it right after launch is another option he offered ("I saw once they were opened (maybe that was safari?) and then minimized right away. FYC another option"). `--soak` already minimizes between cycles. Untested for plain Safari shots, which may need the window restored at each capture.
    - Gotchas:
      - Claude-in-Chrome can't set an exact viewport, so recordings and design checks use Playwright.
      - Image-heavy pages tear in `recordVideo`; build those videos from per-frame screenshots.
      - A single Google Fonts request can fail with a connection reset on one shot. Reshoot before calling the page broken.
  + **Real Safari:** `shot.mjs --engine safari` drives this Mac's Safari through `safaridriver` (WebDriver), in a visible window.
    - Needs Safari › Settings › Developer › "Allow remote automation" (Sean turned it on 2026-12-03).
    - **Quit Sean's everyday Safari first (⌘Q).** If it's already running, `safaridriver` attaches to it instead of launching its own automation window: Safari jumps to the front and the run times out with "session not created … timed out while connecting to a Safari instance" or "… Request creation of a new automation session". Ask him to quit it before a pass; never quit it yourself (his tabs).
    - **A Safari update can reset automation.** If sessions still time out with Safari quit, he runs `safaridriver --enable` (asks for his password) and checks the Developer setting again. Both happened 2026-12-04 after Safari 27.2.
    - **A locked screen** also stops sessions from starting.
    - **Keep the display awake for long runs.** A sleeping or locked display makes every Safari capture a solid black frame, with no error logged. Wrap soaks and overnight passes in `caffeinate -d` (for example `caffeinate -d node ~/.agents/tools/shot.mjs … --soak 30`), and check each shot is not black before trusting it. An overnight soak on 2026-12-04 lost every capture after the display slept.
    - **The orchestrator runs it, not render agents.** After a funnel run, one batched pass shoots the finalists (`DESIGN_FUNNEL.md`, "After the run"). Render agents judge glass in Chromium.
    - **Run Safari and soak shots with `run_in_background`.** The queue and soaks outlast the Bash tool's foreground timeout (2 minutes by default, 10 at most), and a killed foreground run loses its place.
    - **One session at a time:** a second session fails with "already paired with another WebDriver session". The script waits its turn, for up to 15 minutes. After a minute it prints a hint: if no other run is active, a stale `safaridriver` holds Safari, and `pkill safaridriver` frees it. Ctrl-C or SIGTERM ends the session and stops the driver.
    - Viewports down to 390 wide work, and it shoots at the screen's pixel ratio. Each state loads fresh, through `about:blank`.
    - **Local files are served over a temporary localhost server,** with range requests for video. It serves the page's git root (or its folder outside a repo), so `../` references resolve; `--root <dir>` overrides. A request it can't serve is logged to `errors.txt` as a 404.
    - It can't set reduced motion and doesn't capture console errors (only uncaught page errors after load), so pair it with a Playwright run.
    - `--soak <minutes>` keeps each view open, minimizing and restoring the window in cycles, then shoots it again (`-soak`). It catches effects that fail after sitting idle. The soak runs once per size and state, one after another, so give it one size.
    - No Xcode is installed, so there's no iOS Simulator; iOS Safari stays unverified until a person opens the page on a phone.
    - **Only Stable features count.** Safari's Feature Flags tab lists Preview and Testable features that visitors don't have.
  + **Claude-in-Chrome:** for interactive checks on a live or preview URL, where its own Chrome and the console readers help.

### Video

  - **`ffmpeg` / `ffprobe`:** cuts, re-encodes, posters (`-ss <t> -i in.mp4 -frames:v 1`), and the pixel size for schema `width`/`height`.
  - A poster is the strongest frame, not the first, so reduced-motion visitors see the work.

### Images

  - **`cwebp`:** PNG or JPEG to WebP, locally.
  - **`gif2webp -lossy -q 80 -m 6`:** animated GIF to animated WebP. Without `-lossy` it's lossless, and the file grows.
  - **ImageMagick `magick`:** crops, resizes, and contact sheets (`magick montage`). `montage` needs an explicit font on macOS: `-font /System/Library/Fonts/Supplemental/Arial.ttf`.
  - **A Cloudinary-backed upload API exists for stills** (`CDN_GUIDE.md`). With the tools above installed locally, conversion no longer needs it. The API stays the route for stills going to the CDN, because it also writes the object.

### CDN (Cloudflare R2)

  - **`aws` CLI v2, profile `r2`:** read `CDN_GUIDE.md` first.
  - **Check that a key is absent through the S3 API** (`aws s3api head-object`), never with a public HEAD, which can leave a 404 cached at the edge.
  - **Set `AWS_REQUEST_CHECKSUM_CALCULATION=when_required`** for uploads.

### Hosting, DNS, and Repos

  - **`vercel`, `gh`, `wrangler`, and the Cloudflare API:** installed and authenticated. Use CLI over MCP (`AGENTS.md` § III).

### Validation

  - **JSON Schema 2020-12:** `npx -y ajv-cli@5 validate --spec=draft2020 --strict-tuples=false -s <schema> -d "<glob>"`.
  - **`jq`:** quick JSON reads.
  - **How long agents ran:** `python3 -I ~/.agents/tools/round_times.py breadth fold --project <folder the session started in>`. It reads each agent's minutes, tool calls, and script count from the session's transcripts, for `REVIEW_REPORT.md`.
  - **Verbatim quotes:** `python3 -I ~/.agents/tools/quote_check.py DOC.md SOURCE.md [...] --blockquotes`. It checks that every quote in a ledger, brief, or routed doc appears in the sources, ignoring case, whitespace, smart quotes, and emphasis, and allowing `[...]` omissions. Misses print with the closest real passage. Without `--blockquotes` it also checks inline "quoted spans", which is advisory, because quotes of other documents miss by design. On the 12-08 portfolio ledger it checked 103 blockquotes in about two seconds. It replaces the slow part of every cold quote check (`AGENTS.md` § V, steps 2 and 3).

### Design Review in claude.ai

  + **The artifact tools** (the `claude-artifacts` MCP server) publish pages as private artifacts Sean views and comments on. They replaced the earlier `Artifact` tool: if a session still lists `Artifact`, use the `claude-artifacts` tools anyway.
    - **Read `guide` (topic `pages`) before the first publish of a session.** It holds the server's current rules.
    - **Publish from files with `publish_files`:** each file with its served path (`as`) and its absolute `path`. The page is `index.html`; media go beside it and load by relative path.
    - **A page is one complete document,** beginning with `<!DOCTYPE html>`. Don't strip the doctype or the `html`, `head`, and `body` tags (that was the old tool's rule).
    - **Fonts:** Google Fonts, or `@font-face` data URIs. A brand face goes in a stylesheet of data URIs that ships as one of the page's own files.
    - **Hashes:** only a plain `#name` passes between the artifact's URL and the page. Name states like `#ai`, never `#tag=ai` or `#/path`.
    - **Give each page its own `<title>`,** and pass the same words as `title`. Renders built from one brief often share one.
    - **The sandbox refuses** `alert`, `window.open` for most viewers, downloads, and iframes of other sites. `mailto:` links fail for many viewers, so show the address as text too.
    - **Media confirmed 2026-11-30:** images and video served as the page's own files load in the page.
    - **Round 1's prep script** (`360-design/assets/docs/design/funnel-r1/tools/prep.py`) was written for the old tool and strips the doctype. Don't reuse that step.

### Python

  - **`uv`:** isolated runs and throwaway dependencies (`uv run --with <pkg>`). Run any script that reads downloaded files with `python3 -I`.

---

## Changelog

  - **v1.2.3** (2026-12-07): background and agent browser runs stay headless; no headed browsers or Claude-in-Chrome from render or check agents, which open windows over Sean's work.
  - **v1.2.2** (2026-12-04): long Safari runs need `caffeinate -d`; a sleeping display returns black frames with no error.
  - **v1.2.1** (2026-12-04): real Safari needs his everyday Safari quit first (otherwise `safaridriver` attaches to it and times out); a Safari update can reset automation (`safaridriver --enable`); a locked screen blocks sessions.
  - **v1.2.0** (2026-12-03): real Safari through `safaridriver` (`--engine safari`, one session at a time, queued) and `--soak`, after Playwright WebKit's missing `backdrop-filter` paint led every agent in a header funnel to drop CSS glass for canvas workarounds that later broke. The orchestrator runs Safari in one batched background pass; render agents judge glass in Chromium. WebKit runs warn on `backdrop-filter`, forced-engine shots name their engine, and `errors.txt` is appended per run. The Safari server serves the git root (`--root`) and logs 404s.
  - **v1.1.0** (2026-12-02): Playwright gets a permanent home in `~/.agents/tools/` with a general `shot.mjs` (WebKit for phones), after the scratchpad install was lost to a restart twice. The `claude-artifacts` MCP tools replace the `Artifact` tool: full documents, `publish_files`, plain `#name` hashes.
  - **v1.0.0** (2026-11-30): first version, from the portfolio rebuild sessions, prompted by Sean's note that the install-what-you-need permission kept that work moving, and that learned preferences should travel with it.
