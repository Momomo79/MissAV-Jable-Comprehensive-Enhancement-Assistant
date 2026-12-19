# 🚀 MissAV & Jable & 123AV Comprehensive Enhancement Assistant

![Version](https://img.shields.io/badge/version-3.1.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-PC%20(Desktop)-orange.svg)
![Mobile](https://img.shields.io/badge/mobile-Android%20%2F%20iOS-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

A userscript for three sites with automatic desktop / mobile detection. Switch between **Simplified Chinese / English / Japanese** instantly without reloading.

Covers playback, subtitles, audio, page cleanup, metadata aggregation, and three data dashboards.

---

## Table of Contents

| | | |
|:---|:---|:---|
| [1. Playback](#1-playback) | [2. Subtitles](#2-subtitles) | [3. Audio & Output](#3-audio--output) |
| [4. Page Cleanup](#4-page-cleanup) | [5. Filtering & Blocking](#5-filtering--blocking) | [6. Metadata](#6-metadata) |
| [7. Watch Analytics](#7-watch-analytics) | [8. Favorites Dashboard](#8-favorites-dashboard) | [9. Actress Favorites](#9-actress-favorites) |
| [10. Resume Playback](#10-resume-playback) | [11. Utilities](#11-utilities) | [12. Follow List](#12-follow-list) |
| [13. Playlists](#13-playlists) | [14. UI & Languages](#14-ui--languages) | [15. Cross-site Sync](#15-cross-site-sync) |
| [Keyboard Shortcuts](#keyboard-shortcuts) | [Supported Sites](#supported-sites) | [Installation](#installation) |
| [Data & Privacy](#data--privacy) | [Contributors](#contributors) | |

---

## 1. Playback

- Hold `Z` for temporary speed-up (default 3×, range 0.1× – 16×); release to restore. Top HUD shows current rate.
- Draggable quick controls: seek, play / pause, PiP, A-B loop. Docks below the player, becomes floating in fullscreen.
- Automatic highest resolution, four sharpening levels with auto-downgrade on frame drops, keyframe preview on the seek bar, theater mode, native PiP.
- On 123AV the video lives in a cross-origin iframe; quick controls and five capabilities bridge through `postMessage`.
- Mobile only: keep-awake, lock-screen and headset key control, double-tap left / right to seek.

## 2. Subtitles

- Load local `.srt` / `.vtt` / `.ass` / `.ssa`; search 5 online sources (Xunlei / SubtitleCat / SubHD / AVSub / JavSub).
- Handles subtitles inside ZIP archives, auto-detects UTF-8 / UTF-16LE / UTF-16BE / GB18030; rejects Cloudflare challenge pages.
- Each result has separate Apply and Download buttons; the list is resizable from the bottom-right grip.
- Offset `-60s` – `+60s`, font size `12px` – `64px`, vertical position `0%` – `80%`; restores the last subtitle on episode change.
- On 123AV, Apply bridges into the embedded page while Download stays on the outer page.

## 3. Audio & Output

- WebAudio-based gain from `0%` – `600%` with presets; routes sound via `setSinkId`.
- Grant microphone permission once to see real device names; one-click test tone verifies gain and routing.
- Gain, routing toggle, and target device are remembered per site; on 123AV commands bridge to the iframe after 160ms debounce.
- On CORS failure, reloads the media and restores position, with an explanation in the panel.

## 4. Page Cleanup

- Removes ad iframes, floating overlays, and sponsor links; `MutationObserver` keeps scanning new nodes, with heuristic detection for `fixed/sticky` ads.
- Overrides `window.open` to swallow cross-site popups; patches child frames recursively; removes "open in app" overlays.
- Spoofs `document.hidden` / `visibilityState` / `hasFocus` to defeat tab-switch detection, re-applied periodically.
- Whitelist protects the player and script UI; dashboards hide native site nodes and mute background media.

## 5. Filtering & Blocking

- Keyword blacklist, code-prefix blacklist (`FC2` / `SIRO` / `LUXU`, etc.), actress blacklist with 249 simplified / traditional / Japanese variant pairs.
- Minimum duration filter, watched management, dim mode (translucent + grayscale, hover to restore).
- Filter bar attaches to the site title row and shows page total / filtered / remaining, recalculated on DOM changes.
- Idle filter refreshes are skipped on playlist and video pages.

## 6. Metadata

- Three tabs: official stills (grid + lightbox), community reviews (deduplicated from three sources), curated lists.
- Code recognition covers standard IDs, bare six-digit dates, studio-prefixed dates, Tokyo-Hot single letters, double-hyphen IDs, and FC2. URL slugs and free text use separate rules to avoid year false positives.
- Direct links to JavBus / JavDB (search page replaced in place once the real `/v/<id>` is resolved) and X / Instagram.
- Three-stage code resolution keeps stills / reviews / lists working when the API is blocked. Cache TTL 24h, empty results are not cached.

## 7. Watch Analytics

Panel → Data → Open watch analytics.

- Three time ranges, four KPIs (titles / effective time / average investment / deep completion rate), and a generated viewer profile.
- 365-day heatmap, 24×7 time matrix, actress / genre / studio rankings, duration buckets, and continue-watching cards.
- Samples every 2 seconds and flushes on pause or page close. Completion requires ≥92% progress or ≥95% watched ratio.
- On 123AV, records bridge across origins and merge by code; old records gain codes automatically, deleted items stay deleted via tombstones.

## 8. Favorites Dashboard

Panel → Data → Open favorites dashboard, or visit a favorites page with `?favscreen=1#fav-screen`. Press `/` to search, `R` for a random pick.

- Three sites stored independently, each with HTTP + hidden-iframe fallback paths and per-domain rate limiting.
- Deep enrichment (serial on-site detail pages) plus public enrichment from JavBus / DTI official / JavDB / JAV Database.
- Six clickable KPIs, 12-month trend, actress collaboration graph, poster / list views, five sort orders.
- Reads watch progress and shows it on posters; batch select supports unfavorite, link export, and playlist assignment.
- Duplicate detection weighs date, studio, duration, actress, and title to avoid merging different titles sharing a date.
- Modules can be toggled individually; full JSON export and maintenance tools included.
- Sync favorites from the other sites and view all three sites merged in the dashboard (see [15. Cross-site Sync](#15-cross-site-sync)).

## 9. Actress Favorites

Panel → Actress favorites opens a standalone dashboard with per-site storage.

- Profiles cascade **site → JavDB → JavBus → Wikipedia**, stopping as soon as fields are filled; avatars follow the same order and are cached.
- Names are cleaned of trailing counts and follower text; syncing skips navigation, footers, and pagination links.
- Five-star ratings, tags (≤16 chars, 24 max), notes (≤240 chars), four sorts, three views.
- Direct links to site works and external profiles; followed actresses show a "new N" badge and can be toggled inline.
- Full JSON export / import merges by name; visiting an actress page syncs favorites automatically.

## 10. Resume Playback

- Saves every 5 seconds by code; skips clips under 30 seconds or already watched past 95%.
- A toast asks to resume, with undo; manual seeking disables forced restore.
- Falls back to the furthest position in watch history; flushes on page hide or close.
- Keeps 1000 entries per site for 120 days; `__avResumeNotes` in console shows how each entry resolved.

## 11. Utilities

- Auto-login with obfuscated credentials; no retry within 120 seconds after a failure.
- Batch backup: selectable fields, 1 – 2000 entries, local CSV + thumbnails ZIP with no external service.
- Slider values are directly editable (`Enter` confirm / `Esc` cancel / `↑↓` step).
- One-click cache cleanup for script-generated data only — dashboards, settings, and favorites stay intact.
- Tampermonkey menu: hide / show menu, reset panel, and Cloudflare troubleshooting toggle.

## 12. Follow List

- Follow actresses, actors, directors, genres, studios, labels, series, and tags — 8 types detected from URL path segments.
- Add by pasting a link, follow all on the current page, quick button on actress pages, or batch delete.
- Checks for new releases every 6 hours (first run only builds a baseline), with a 60-second cross-tab lock and `99+` unread badge.
- Integrates with the actress dashboard: "new N" badges and two-way follow / favorite toggles.
- Follow buttons, kind labels, and new-release hints update instantly when the interface language changes.

## 13. Playlists

- Organize favorites inside the dashboard; 4-column responsive cards with create / rename / delete / export.
- Add via batch select or the `＋` on a poster; the detail page can remove titles, rename, and export.
- **Site playlists (MissAV only)**: up to 40 directory pages and 200 pages per playlist, 4 workers with automatic backoff on throttling.
- Smart incremental sync skips unchanged playlists using a first-page signature; `Shift`-click forces a full rescan. Each playlist has its own refresh action.
- Jable / 123AV have no site playlists, so the sync button becomes "Export playlist". Limits: 50 playlists / 500 titles each.

## 14. UI & Languages

- Three chips under Settings → Language switch **instantly without reload**, in any order.
- 1399 dictionary entries with en / ja keys fully aligned; CI verifies key coverage and bare Chinese strings.
- Five-stage matching: exact → number normalization → prefix stripping → trailing punctuation stripping → segment translation.
- Only script-owned UI is translated; site navigation, titles, and video names are untouched. User data (playlist names, actress names, codes) is excluded.
- Follow buttons, kind labels, and filter options refresh on language change; `<html lang>` is updated for screen readers.

## 15. Cross-site Sync

The Cross-site sync button in the favorites dashboard toolbar adds favorites from other sites to the current site.

- Pick one or both other sites as sources; previews "To add / Already on this site / Unmatched".
- Add-only; opens each detail page in a hidden iframe and triggers the site's real favorite button (including 123AV's `watch__save`); can stop anytime.
- Falls back to site search when a code URL 404s (handles `-uncensored-leaked` and similar suffixes); titles missing on the target are counted separately.
- Pauses on Cloudflare challenges or login redirects; runs serially with a 120ms gap.
- Optional merged view (off by default): wall, filters, and stats include other sites' favorites, deduped by code with source badges; reads local caches only.

---

## Keyboard Shortcuts

Disabled inside input fields. Keys, rates, and seconds are configurable in the panel.

| Key | Action | Default / Range |
|:---:|:---|:---|
| `Space` | Play / pause | Fixed |
| `P` | Picture-in-picture | Fixed |
| `T` | Theater mode | Fixed |
| `Z` | Hold to speed up | 3× (0.1× – 16×) |
| `X` / `C` | Seek forward / backward | 5s (1 – 600s) |
| `/` | Focus dashboard search | Favorites dashboard only |
| `R` | Random title | Favorites dashboard only |
| `Esc` | Close topmost layer / exit theater | One layer at a time |

## Supported Sites

| Site | Domains |
|:---|:---|
| **MissAV** | `missav.ws` · `missav.live` · `missav.ai` · `missav.com` · `missav123.com` · `missav.fans` · `missav.media` · `thisav.com` |
| **Jable** | `jable.tv` · `www.jable.tv` · `m.jable.tv` |
| **123AV** | `123av.com` · `www.123av.com` (player runs in `sadie-shop.site`) |
| **Mobile** | `m.missav.com` · `m.missav.ws` · `m.missav.ai` · `m.missav.live` |

## Installation

1. Install **Tampermonkey** (or Violentmonkey).
2. Open the [project page](https://sleazyfork.org/zh-CN/scripts/595477-missav-jable-123av-%E7%BB%BC%E5%90%88%E5%A2%9E%E5%BC%BA%E5%8A%A9%E6%89%8B-%E8%A7%82%E5%BD%B1%E8%A1%8C%E4%B8%BA%E6%95%B0%E6%8D%AE-%E5%BD%B1%E7%89%87%E6%94%B6%E8%97%8F-%E5%A5%B3%E4%BC%98%E6%94%B6%E8%97%8F%E5%A4%A7%E5%B1%8F-%E8%BF%9B%E5%BA%A6%E6%9D%A1%E5%85%B3%E9%94%AE%E5%B8%A7%E9%A2%84%E8%A7%88-%E5%A4%9A%E6%BA%90%E5%AD%97%E5%B9%95%E5%8A%A0%E8%BD%BD-%E5%81%8F%E7%A7%BB-%E5%AD%97%E5%8F%B7%E9%AB%98%E5%BA%A6) and click **Raw / Install** on the script.
3. Open a supported site — a floating panel appears. Drag by its title, click the gear to collapse it into a capsule.
4. The bottom button cycles auto / forced mobile / forced desktop, or use `?avplat=mobile` / `?avplat=desktop`.
5. Click Save after changing settings. Dashboards are under Data; actress favorites has its own button.

## Data & Privacy

- All settings and statistics stay on your device (`GM_setValue` / `localStorage`); nothing is uploaded.
- The fallback for stored passwords is XOR + Base64 obfuscation, not real encryption.
- Cross-site requests are limited to subtitles, metadata, favorites sync, backups, and keyframes, all through `GM_xmlhttpRequest`.
- Caches have size limits and TTL; empty results are not cached. Writes are batched and flushed before page close.

## Contributors

<a href="https://github.com/Momomo79/MissAV-Jable-Comprehensive-Enhancement-Assistant/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Momomo79/MissAV-Jable-Comprehensive-Enhancement-Assistant" alt="Contributors" />
</a>

Thanks to everyone who filed issues and sent feedback.

## License

[MIT](LICENSE) © 2026 Momomo
