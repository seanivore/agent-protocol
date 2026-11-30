# Tooling Ledger

**Version**: v1.0.0 · **Last Updated**: 2026-11-30
**Purpose**: the tools that have proven out on this machine, one per job, with the gotcha each one taught us. Reach here first. Look for something new only when no entry covers the job, or the listed tool fell short.

---

## The Standing Permission

Keep the work agentic. If a tool would let you do a job yourself instead of handing it to Sean, find it, install it, and use it. You don't need to ask first (`AGENTS.md` § III, "Reach for the documented mechanism").

  + **The balance:** this ledger holds what has already been learned, so agents don't re-research a solved job or install a second tool for it.
    - Use the listed tool for its job.
    - Look further only when there's no entry, the entry failed, or a clearly better tool has appeared. Check current docs; training data is dated.
  + **When a new tool proves out,** it replaces the old entry rather than sitting beside it. Record what made it better. This keeps the ledger a set of preferences instead of a pile.
  + **Keep installs scoped:**
    - prefer a project-local or scratch install (`npm i` in a scratch folder, `uv run --with`) over a global one;
    - a global install is fine for a tool that recurs across projects (everything below).
  + **Never** install anything that needs Sean's credentials without telling him, and never put a key in a command line or a file in a repo.

## By Job

### Screenshots, Recordings, and Driving a Page

  + **Playwright** (Node), installed per task in a scratch folder: `npm i playwright`.
    - Point `executablePath` at the cached Chrome for Testing: `~/Library/Caches/ms-playwright/chromium-<rev>/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`. Use the highest `<rev>` present.
    - Use it for exact viewports (1440×900, 390×844), full-page shots, `recordVideo`, and console and failed-request logs.
    - Gotchas:
      - Claude-in-Chrome can't set an exact viewport, so recordings and design checks use Playwright.
      - Image-heavy pages tear in `recordVideo`; build those videos from per-frame screenshots.
      - A single Google Fonts request can fail with a connection reset on one shot. Reshoot before calling the page broken.
  + **Claude-in-Chrome:** for interactive checks on a live or preview URL, where its own Chrome and the console readers help.
  + **A reusable shot script:** `360-design/assets/docs/design/funnel-r1/tools/shot.mjs` saves desktop and mobile, with a hash state, and logs errors. Copy it instead of rewriting it.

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

### Design Review in claude.ai

  + **The `Artifact` tool:** publishes renders as private pages Sean views and comments on.
    - **Media goes in the `files` map** (relative paths), not data URIs. Confirmed 2026-11-30: published files list with their types and load in the page.
    - **The page skeleton adds its own doctype, `html`, `head`, and `body`.** Strip those from a full-document render before publishing.
    - **Give each copy its own `<title>`;** renders built from one brief often share one.
    - **Script:** `360-design/assets/docs/design/funnel-r1/tools/prep.py`.

### Python

  - **`uv`:** isolated runs and throwaway dependencies (`uv run --with <pkg>`). Run any script that reads downloaded files with `python3 -I`.

---

## Changelog

  - **v1.0.0** (2026-11-30): first version, from the portfolio rebuild sessions, prompted by Sean's note that the install-what-you-need permission kept that work moving, and that learned preferences should travel with it.
