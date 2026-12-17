# Mobile Design

**Version**: v1.1.1 · **Last Updated**: 2026-12-16
**Purpose**: objective viewport facts for iPhone, iPad, and Mac, plus corrective sizing defaults for phone layouts. Agents oversize mobile type, spacing, and decoration as a habit. Read this before designing or briefing any UI, and copy its sizing section into every design funnel spec.
**Sources**: Sean's Apple UI measurement notes (kept with their diagrams at `~/Development/_resources/apple-ui-design/`), measurements of the live august.style mobile build, and an iPhone screenshot of a major news site (2026-12-02). All measurements are approximate and have room to flex. Update this file as builds teach more.

---

## Size for Real Phones

Desktop renders from agents come out polished. Phone renders tend to come out oversized, like early-2010s mobile sites: big type, fat padding, and decorative elements sized like touch targets. These defaults correct that.

  + **Visual size and touch target are separate**
    - A control needs a hit area of about 44 × 44 px.
    - Its visible parts can be much smaller. A 12 px link or a 3 px line motif gets its hit area from padding or a larger invisible box.
    - Never scale a decorative motif up to finger size.
  + **Side margins:** 16 px is standard, 20 px at most for running text. Avoid 24 px or more on a phone.
  + **Type at a 390 px viewport,** measured from a polished, tested build and from a news site on an iPhone:

| Role                         | Size        | Notes                                     |
| ---------------------------- | ----------- | ----------------------------------------- |
| Page or section heading      | 24–28 px    | Bold display; 32 px only for a hero line  |
| Story or tile headline       | 17–27 px    | Serif headlines read well near 26 px      |
| Body and deck text           | 16–18 px    | Line height about 1.4–1.6                 |
| Secondary text, list items   | 13–15 px    |                                           |
| Labels, dates, metadata      | 11–13 px    | Tracked caps work well at 12–13 px        |
| Nav and contact links        | 12–14 px    | Hit area from padding                     |
| Buttons                      | 15 px text  | About 44–52 px tall, full width if useful |

  + **Spacing:** compact. Vertical gaps between related items are about 4–12 px, and between sections about 32–56 px. A phone screen should show more than one idea at a time.
  + **Decoration scales down,** not up. Rules, marks, and motifs get thinner and shorter on a phone than on desktop.
  + **Check it:** screenshot at 390 × 844 and compare type sizes against this table before calling a phone layout done.

## Mobile-First, Meant Literally

  + **Mobile-first is often claimed and not practiced.** The signs:
    - hover states planned that a phone can't show;
    - a layout that doesn't feel made for a portrait screen;
    - landscape never considered.
  + **Think in portrait**
    - Good: one chart, with a control to change the metric shown.
    - Bad: a row of charts stacked vertically, or left unchanged.
    - Mediocre: a horizontally scrolling row of charts.
    - Best: design the phone layout first, without a desktop layout in mind.
  + **Landscape must feel intentional.** The visitor should sense they're moving to fuller content. A brief on-screen prompt to rotate can help: show it only if they haven't rotated, and let it fade quickly.
  + **Design for fluid widths and heights**
    - Viewport sizes aren't strict. Narrower screens must not shift the layout.
    - Wider screens shouldn't just enlarge an image and its type. Add a narrow column beside it, or give the subject more white space.
    - Height depends on content. Don't design to a fold; design a vertical, scrollable experience.
  + **Scroll animations that fit phones**
    - Content dipping just below the fold: make it smaller, then let the padding above it grow much slower than the scroll, so it ends with generous white space.
    - Then, as details below the subject come in, let the subject shrink slowly, so it stays in frame with them longer.
  + **Assets:** use high-density, vector-based assets. Fall back to @3x images only when there's no vector option; @3x accounts for device pixel ratio and stays sharp on retina screens.

## Zoom, Tablets, and Embedded Pages

Three gaps agents don't cover by habit. Apply them in every build.

  + **A pinch only magnifies,** on a phone, a tablet, and a desktop trackpad alike. The gesture means "let me look closer", so nothing may re-lay out under it.
    - CSS media queries already ignore a pinch. Scripts don't: iOS reports the zoomed view as the window's `innerWidth` and `innerHeight`, so a script that measures on `resize` reads a pinch as a narrower window and rebuilds the layout for it.
    - Any code that measures the window skips its work while `visualViewport.scale` is above 1, and measures the layout viewport, not the visual one.
    - Zoom from the browser's menu or keyboard is different, as observed in desktop browsers: up to 150% it changes the layout itself and the page stays responsive to it; past 150% it magnifies instead, just like a pinch.
    - Check it: in Chromium, `Emulation.setPageScaleFactor` plus a `resize` event must change nothing on the page.
  + **Every style guide has a tablet setting from the start,** beside phone and desktop: an iPad held upright (about 820 to 1024 px wide) and a narrow, tall desktop window. An iPad on its side is close to a desktop's aspect ratio and takes the desktop layout. Responsive rules don't polish the sizes between phone and desktop by themselves; a layout tuned for both ends can still leave a tablet's controls "almost comically large".
  + **An embedded page is shown at a real device's size.** A frame is a viewport to the page inside it, so the page lays itself out at the frame's own width and height.
    - Give the frame exactly the size the page was designed for (for example 390 x 844, 820 x 1180, or 1440 x 900) and scale the whole frame down with a transform. Only its height is ever cut, when the space can't hold it.
    - Never let the page lay out at the space's own size. It was never polished for that size, so headers, type, buttons, and images come out subtly wrong, and patching them one by one leaves a mix of fixed and unfixed parts.
    - Show every embed at one view the same size, so a section of phone views and a section of desktop views each read as a set. Which view an embed shows is an editorial choice per embed, and need not match the visitor's device.

---

## iPhone

  + **The 2026 web viewport:** about 393 × 852 CSS px, or about 375 × 812 on smaller phones.
  + **From the top:** status bar 54 px; navigation bar 96 px, not counting a search bar.
  + **From the bottom:** home indicator 21 px; tab bar 83 px.
  + **Left and right margins:** 16 px.
  + **Navigation:** tabs at the bottom of the viewport, no more than 5.

## iPad

Both orientations offer two navigation patterns.

  + **Sidebar:** shows many items for efficient navigation, with room for customization and actions such as add or drag and drop.
  + **Tab bar:** keeps screen state, so users move quickly between tabs. It has less room, so it suits navigation between a few top-level sections.
  + **Defaults:** collapsed sidebar in portrait, expanded sidebar in landscape.

### Sidebar

  + **Viewport:** 768 × 1024 (portrait) or 1024 × 768 (landscape).
  + **From the top:** status bar 24 px; window grabber 24 px; navigation bar 93 px, not counting a search bar.
  + **The sidebar icon** in the navigation bar is about 31 × 22 px, and expands or collapses the sidebar.
  + **From the bottom:** home indicator 19.5 px.
  + **Left and right margins:** 24 px.
  + **Expanded, the sidebar is 320 px wide** and spans the full height, including the status bar and home indicator areas.
    - It overlays the content, so the layout guidelines don't change.
    - Any color on the sidebar also colors the status bar and home indicator areas.
    - The sidebar icon sits on top of the expanded sidebar.

### Tab Bar

  + **Viewport:** 768 × 1024 (portrait).
  + **From the top:** status bar 24 px; window grabber 24 px.
  + **From the bottom:** tab bar 65 px, with the 19.5 px home indicator on top of it.
  + **Left and right margins:** 24 px.
  + **Tabs** at the bottom, no more than 8.

## Mac

  + **Sidebar navigation only.** The default for a Mac app with a sidebar is expanded.
  + **Reference screen:** 1440 × 900.
  + **From the top:** navigation bar 52 px; sidebar icon about 31 × 22 px. The expanded sidebar is 200 px wide.
  + **Left and right margins:** 20 px.
  + **Collapsed sidebar:** the same guidelines, except the content resizes to span the full width.

---

## Changelog

  - **v1.1.1** (2026-12-16): menu or keyboard zoom stays responsive only up to 150%, then magnifies like a pinch; the tablet setting is an upright iPad and a narrow, tall window (an iPad on its side takes the desktop layout).
  - **v1.1.0** (2026-12-16): Zoom, Tablets, and Embedded Pages: a pinch only magnifies; a tablet setting in every style guide; embedded pages at a real device's size.
  - **v1.0.0** (2026-12-02): first version. Sean's Apple UI notes, polished to the objective content, plus a corrective sizing section from the live august.style mobile build and a news-site iPhone screenshot.
