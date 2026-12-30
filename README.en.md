# 🚀 MissAV & Jable & 123AV Comprehensive Enhancement Assistant

![Version](https://img.shields.io/badge/version-3.6.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-PC%20(Desktop)-orange.svg)
![Mobile](https://img.shields.io/badge/mobile-Android%20%2F%20iOS-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

A userscript for three sites with automatic desktop / mobile detection and a manual override in the panel. Switch instantly between **Simplified Chinese / English / Japanese** without reloading.

Covers playback enhancement, subtitles (local files / 5 online sources / preview), audio gain and output routing, page cleanup and tab-switch blocking, content filtering, metadata aggregation (stills / reviews / lists / ratings), three data dashboards, resume playback, follow lists, playlists, cross-site sync, and favorites backup.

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
| [Data & Privacy](#data--privacy) | [Contributors](#contributors) | [License](#license) |

---

## 1. Playback

### Speed-up, rate & seeking

- **Hold to speed up**: hold `Z` or long-press the video (about 240ms to trigger) to play at the boost rate; release to restore. A HUD at the top shows the current rate in real time.
- **Boost rate**: defaults to `3×`, adjustable from `0.1× – 16×` (0.1 steps) in the panel; "Hold key to speed up" can be turned off.
- **Seek forward / backward**: `X` / `C` default to ±5s, range `1 – 600` seconds, supporting continuous seeking while held; all three keys can be rebound in the panel.
- **Rate guard**: if the site's own script resets the playback rate during a hold-to-speed-up, it is applied again automatically; switching the video source (`emptied`) ends the boost and restores the previous rate.
- **Draggable quick bar**: on by default (Settings → Module switches → Quick bar). Contains core `±10s` buttons, outer `±1 / ±5 / ±10 min` long-step buttons, play / pause, picture-in-picture, and A-B loop. Drag the `⠿` grip to move it, double-click to reset. It docks below the player and becomes a centered floating bar in fullscreen or when no dock is available.
- **Responsive width**: hides buttons as space shrinks (`±10 min → ±5 min → ±1 min → ±10 s → play only`) and restores them automatically when space returns.
- **A-B loop**: the `↻` button offers 5s / 10s / 60s presets or a custom number of seconds; loops that duration from the current position and can be turned off at any time.
- **Theater mode**: `T` enlarges the player and collapses the right column; `Esc` exits. Also available as a switch in the panel.
- **Native picture-in-picture**: `P` or the quick bar button.

### Quality, picture & preview

- **Auto highest quality**: switches to the best available quality after playback starts; only active on Wi-Fi / broadband; attempts pause while the page is in the background or the network is offline and resume when the page returns / the network recovers.
- **Picture sharpening**: four levels `Off / Light / Medium / Strong`; Strong uses an SVG convolution filter and automatically drops to Medium when FPS stays below 40.
- **Seek-bar keyframe preview**: hovering the progress bar shows thumbnail frames for that timestamp (data from whos.tv, cached per video, toggle in the panel); retries up to 2 times when whos.tv returns no results.
- **iOS web fullscreen**: takes over the fullscreen key; hold-to-speed-up and external subtitles keep working in fullscreen.

### Mobile-only

- **Keep awake**: prevents the screen from sleeping during playback; released on pause or screen off.
- **Lock screen / headset keys**: Media Session lets lock-screen and Bluetooth headset play / pause / seek keys control the video.
- **Double-tap seek**: double-tap the left / right side of the video to seek ±10s, double-tap the center to play or pause.

### 123AV cross-frame bridge

- **Synced over postMessage**: on 123AV the player runs in a cross-origin iframe (`sadie-shop.site`); the outer page and the embedded page exchange messages both ways — pushing the quick bar, sharpening, audio gain and output routing (160ms debounce), auto quality, keyframe preview and settings (message-driven, with a 2500ms fallback sync; pointer-following updates per frame), and returning playback state, code, and progress for display and statistics.
- **Standalone & deduped**: everything also works when the embedded page is opened directly; when outer and embedded pages load together, a dedupe guard prevents duplicate quick bars.

## 2. Subtitles

### Local subtitles & styling

- **Formats**: load local `.srt` / `.vtt` / `.ass` / `.ssa` files via the panel's "Load local" button.
- **Encoding & archives**: auto-detects UTF-8 (with BOM), UTF-16LE, UTF-16BE, and GB18030 without mojibake; ZIP archives are unpacked to the first readable subtitle automatically.
- **Timeline & style**: offset `-60s` – `+60s` (0.5s steps), font size `12px` – `64px`, vertical position `0%` – `80%`; all three are remembered per site, apply live, and save automatically.
- **Reset & clear**: "Reset offset" zeroes this site's offset; "Clear subtitle" removes the current subtitle and its local snapshot.
- **Snapshot restore**: applying a subtitle saves a snapshot keyed by code (up to 400,000 characters); revisiting the same code restores that subtitle automatically, and clearing the subtitle also removes the snapshot.

### Online subtitle search

Five built-in online sources:

| Source | Returns | Row buttons |
|:---|:---|:---|
| Xunlei | Direct links, with format badge and duration | Preview / Apply / Download |
| SubtitleCat | Direct links | Preview / Apply / Download |
| AVSub | Direct links | Preview / Apply / Download |
| SubHD | External entries (detail page) | Open |
| JavSub | External entries (detail page) | Open |

- **Search**: clicking a source name searches by the current code; on failure (except Xunlei) the matching source search page opens automatically; Cloudflare challenge pages count as failure.
- **List actions**: drag the bottom-right corner to resize, double-click to restore; clicking a whole row applies it; unsupported formats disable "Preview" with a tooltip.
- **Preview layer**: the header shows the subtitle name and code; the body is numbered monospace text; the footer offers Previous / Next / Download. You can switch among previewable entries with the buttons or `←` / `→`, and close with `Esc` or a backdrop click. Focus is trapped while open and returned to the trigger on close; on mobile it becomes a bottom sheet.
- **Preview cache**: preview text is cached by URL (up to 8 entries); after a successful load the row button switches to "Previewed" and persists when the list is reopened; failures are not marked.
- **Apply / Download**: Apply shows the subtitle on the player immediately; Download saves it to a local file without touching the current one (subtitles inside archives are extracted in their real format). On 123AV, Apply bridges into the embedded page while Download runs on the outer page.

## 3. Audio & Output

### Volume boost

- **Range & presets**: WebAudio-based gain from `0%` – `600%` (100% is original volume); the panel provides a slider plus `100% / 150% / 200% / 300% / 450% / 600%` presets.
- **Memory & sync**: gain is stored per site; on 123AV changes are pushed to the embedded page after a 160ms debounce.

### Output device routing

- **Routing**: uses `setSinkId` to route sound to a chosen output device (Chrome / Edge 110+ required).
- **Enable / disable**: turning "Enable routing" off returns to the system default output without affecting gain; the current device row shows the selection.
- **Device window**: "Choose" opens the audio window — list output devices, refresh, authorize device (granting microphone permission exposes real device names), test tone, and save.
- **Site isolation**: gain, routing toggle, and target device are remembered per site, so sites do not interfere; "Save" writes this site's config.

### CORS handling

- **Auto recovery**: when cross-origin media is blocked, the media is reloaded automatically, playback position is restored, and the panel explains why.

## 4. Page Cleanup

### Ads & promotions

- **Ad cleanup**: removes ad iframes, floating overlays, sponsor links, `adsbygoogle`, ad containers and more via selectors and patterns; `MutationObserver` keeps scanning new nodes; `fixed / sticky` overlays are detected heuristically; clears `vx323.com` (`data-campaignuuid`) and common-size (300×250 etc.) ad iframes; removes ExoClick / MagSrv native video-card ads (`msg-native-widget` / `exo-native-widget`) so the video card in the same tile shows again; clears text ads ("限時優惠 / 只需 N 元 / 無限下載" etc.) and collapses emptied ad-slot wrappers automatically after removal.
- **Promo cleanup**: removes promotional outbound links.

### Popups & tab-switch

- **Popup blocking**: overrides `window.open` to swallow cross-site popups, patching child frames recursively.
- **Tab-switch blocking**: spoofs `document.hidden` / `visibilityState` / `hasFocus`, intercepts `visibilitychange`, `pagehide`, `blur`, and re-applies periodically so the site cannot re-hook it.

### Isolation & workaround

- **Whitelist protection**: the player, speed HUD, quick bar, panel, dashboards, and dialogs are never removed by mistake.
- **Dashboard isolation**: entering the analytics / favorites / actress dashboards hides native site nodes and mutes background media; restoring on exit.
- **CF workaround**: if a Cloudflare verification redirect is caused by page-level rewriting, use the Tampermonkey menu's "CF workaround: disable page rewriting" and reload; restore it afterwards with "CF workaround: restore page rewriting".

## 5. Filtering & Blocking

### Rules

- **Master switch**: turning it off disables all filtering and blocking immediately.
- **Title keyword blacklist**: videos whose title contains any keyword are filtered; comma or newline separated.
- **Code prefix blacklist**: codes starting with the listed prefixes are filtered (e.g. `FC2`, `SIRO`, `LUXU`).
- **Actress blacklist**: ships with 249 simplified / traditional / Japanese variant pairs; matching any form filters the video.
- **Minimum duration**: 0 – 3600 seconds (60s steps); videos shorter than the setting are filtered.
- **Hide watched**: hides watched videos using a per-site watched library; opening or playing marks videos automatically (can be turned off on the Data page).
- **Dim mode**: instead of hiding, shows filtered cards translucent and grayscale, restored on hover.
- **Rule packs & subscriptions**: 1 built-in pack (AI deepfake; off by default — tick it on the Filter tab to enable); subscribe via JSON URL, refresh, toggle or remove packs, or paste JSON to import. Packs merge with your manual keywords/prefixes without overriding them.
  - Official rule pack subscription URL (10 categorized packs): `https://raw.githubusercontent.com/Momomo79/MissAV-Jable-Comprehensive-Enhancement-Assistant/main/黑名单规则包.json` — paste it into the "Subscribe to rule packs" field on the Filter tab and click "Subscribe".

### Filter bar

- **Mount & switch**: attaches to the list-page title row (can be hidden via "Show filter bar"); the first chip is the filter toggle for quick pausing.
- **Filter controls**:
  - Badge: All / Chinese subtitles / Uncensored leak / Chinese + uncensored / Standard censored
  - Duration: All / ≥5 / ≥10 / ≥20 / ≥30 / ≥60 min
  - Hide watched, blacklist toggle (marked once rules exist)
- **Search & stats**: current-page search box (instant filter by code / title), filtered count, and a dashboard link.
- **Panel sync**: the panel's Filter tab shows the same "page total / filtered / remaining" counts plus "Re-filter now".
- **Empty state & performance**: when everything is filtered an empty-state banner offers "Show all" or "Reset this page's filters"; list and video pages skip idle rescanning.

## 6. Metadata

### Panel & content

- Video pages automatically mount an "Official stills & community reviews" section (can be disabled under Settings → Module switches; when off it stops fetching and hides), with three tabs:
  - **Stills**: official still grid; clicking opens a fullscreen lightbox (arrow keys to switch, `Esc` to close).
- **Reviews**: merges on-page comments with JavDB, JavBus, and JavLibrary reviews, deduplicated; shows "showing x of y" (y is the number loaded so far, at most 400 rendered per pass) with load-more.
  - **Lists**: JavDB curated lists that expand into movie lists; retry or open JavDB directly when Cloudflare blocks or a timeout occurs; with no entry you can search MissAV.
- **In-page "My notes" card**: placed after the title / external-link row and before the site's native action bar (favorite, playlist, download, share); all three sites share one blue-purple skin (#8fb2ff, matching the script's design token). Collapsed by default into a summary strip (e.g. `4★ Recommend · 2 tags · has notes`; empty: "Tap to rate, add tags or write notes"); click to expand: personal rating (1★–5★, clearable), custom tags (comma / Enter to add, click × to remove), auto-saved watch notes (0.5 s debounce, "Saving… / Saved"), and a bottom row with export `.nfo`, copy yt-dlp command, "Open in IINA", "Open in PotPlayer" and "Copy stream URL".
- **Rating badge**: the header shows a 10-point rating and rating count (count on hover). Data prefers JavDB (app V2 API, falling back to the detail page) with JAVLibrary as a final fallback; the header also shows stills, review, and list counts.
- **Refresh**: the info header has a "Refresh" button that bypasses the cache to fetch stills and reviews again.

### Code recognition & shortcuts

- **Recognition scope**: covers standard censored IDs, bare uncensored dates, studio-prefixed dates, Tokyo-Hot single letters, double-hyphen IDs, and FC2; URL slugs and page titles are parsed separately to avoid year false positives, with a three-stage fallback.
- **Database shortcuts**: auto-generated JavBus / JavDB links resolve the real detail page in the background and replace the link in place, falling back to the search page when needed.
- **Social shortcuts**: X / Instagram links next to actress names (data from JavDB actress profiles).
- **Jable work details**: Jable video pages gain a "Work details" card — actress, release date, studio, director, and series; it displays "Searching" while loading and "Not found" on failure, sourced from JavDB.

### Cache & requests

- **Cache policy**: metadata is cached per code for 24 hours; only cached when stills, reviews, lists, or rating is non-empty — empty results are not cached. Large caches live in the browser's IndexedDB (`avSub-cache` database, `entries` store, 240 entries / 16MB cap), warmed at startup and read asynchronously, falling back to GM / localStorage when unavailable; "Clear cache" also empties IndexedDB.
- **Load order**: the first pass fetches JavDB, then JavBus and JavLibrary in parallel shortly after, merging and refreshing live.

## 7. Watch Analytics

Panel → Data → Open watch analytics dashboard, or visit `#av-analytics` on any supported page.

### Header & range

- **Header**: "Watch behaviour data / Data pro"; stats range (**All time / Last 30 days / Last 7 days**); actions: refresh, export JSON, import JSON, clear, enrich info (fill missing titles and studios, with progress and a cancel button), clean old data, and close.

### Metrics & charts

- **Four KPIs**: total titles watched, real effective time (heartbeat-based, excluding idle and pause), average time per title (minutes), and deep completion rate (furthest progress ≥ 75%).
- **Viewer profile**: generates a persona title and description for the selected range, including active hours pattern, pacing preference, and taste focus; also shows active days in the past year.
- **Continue watching**: sorted by last playback position; clicking a code jumps back to that position.
- **Viewing rhythm heatmap**: daily intensity over the last 365 days.
- **Weekly time-slot heatmap**: a 24×7 weekday × hour matrix.
- **Distribution charts**: 24-hour activity distribution and per-video time investment model, switchable between frequency and duration.
- **Rankings**: Top 10 actresses (frequency / duration toggle), Top 15 genres, Top 8 studios.
- **Rating insights**: rated works, average rating, 5★ count, 4★+ share, star distribution, frequent tags, and top-rated actresses / studios / genres / picks.
- **Watch record details**: search by code / title / actress / genre; loads 25 rows at a time with load-more; stray embedded-page records can be purged, and each record links to the video.

### Recording & storage

- **Sampling & flushing**: samples a heartbeat every 2 seconds on video pages; flushes on pause / ended / background / page close. Records merge by code, tracking watch count, cumulative seconds, furthest progress, and last watched time.
- **Completion & states**: furthest progress ≥ 95% is marked "Finished" on the favorites dashboard; > 2% is "Watching".
- **Cross-frame & compatibility**: on 123AV, records cross the frame and merge by code; old records get codes backfilled; deleted records leave tombstones so old data cannot revive them.
- **Export, import & clear**: export / import JSON covers watch stats, playback progress, and behaviour data, with a preview of the playback-record count change before importing; "Clean old data" deletes records by age in days or by count; "Clear" affects only the current site and cannot be undone.

## 8. Favorites Dashboard

Panel → Data → Open favorites dashboard, or open the current site's favorites page with `?favscreen=1#fav-screen` (MissAV `/saved`, Jable `/my/favourites/videos/`, 123AV `/me/collection`). Inside the dashboard, `/` focuses search and `R` picks a random title.

### Sync & enrichment

- **Sync favorites**: scrapes each site's favorites page — MissAV uses `/saved?page=N` (direct, switching to a hidden frame for paging when blocked), Jable pages through its favorites page, 123AV uses `/me/collection?page=N` (sign-in required); requests are rate-limited per domain. Items no longer in favorites but still in the library are listed with a one-click cleanup.
- **Deep enrich (Deep enrich details)**: serially fetches each video's on-site detail page to fill actress, genre, and studio; batch size selectable among 30 / 60 / 120 / 300 / 600 (default 60), stoppable anytime; pauses with an explanation on 429 / 401 / 403 / challenge pages.
- **Public-data enrich**: anonymously queries JavBus, official DTI, JavDB, and JAV Database for missing actress / genre / studio only; no login needed; a source that hits a challenge or rate limit is skipped for the round.
- **Progress & logs**: progress, logs, and failure reasons stream in real time; "Stop" cancels the run.
- **Duplicate detection**: weighs date, studio, duration, actress, and title to avoid merging different videos from the same day; detected duplicates get a one-click dedupe.

### Stats panels

- **Six clickable KPIs**: total favorites (click to clear filters), actress coverage, genre coverage, code recognition rate, average duration, and pending (click to filter videos missing actress or genre).
- **Favorites trend**: additions over the last 12 months plus total hours.
- **Data ranking**: Top 12 actresses and genre ranking; clicking any row filters the wall below.
- **Codes & mix**: code prefix distribution plus a composition donut (code recognition and metadata completeness).
- **Actress network**: collaboration graph and the top pairing; clickable to filter.
- **Module toggles**: the ⚙ menu shows or hides the 5 modules individually (trend / ranking / codes & mix / network / wall) and offers "Clear all videos (keep detail cache)" and "Clear all detail cache".

### Wall & actions

- **Views & filters**: poster / list views; search box plus actress / genre / prefix / missing-field filters, progress filter (All / Unseen / Watching / Finished), and source filter (when merged view is on).
- **Sort & paging**: Favorite order / Recently added / Code / Duration / Recently watched; loads 48 at a time, and the poster wall renders in batches of 60.
- **Poster cards**: show watch progress (percentage, or "Finished"); buttons copy the code, search JavDB, or add to a playlist; clicking a poster opens the original page.
- **Batch selection**: clicking "Select multiple" opens a bottom action bar:
  - Select all (up to 500) / invert / exit
  - Add to playlist / remove from playlist (inside a playlist)
  - Export links (one `.txt` line each, including items without a code)
  - Unfavorite (removes on site and syncs locally)
  - Remove from list (local only, added to an ignore list; site favorites untouched and not re-imported)
- **Export & cleanup**: the toolbar's "Export" writes all items as JSON; the module menu can clear videos or detail caches; the footer notes that favorites live only on this device.

### Merged view & cross-site sync

- **Cross-site sync entry**: the toolbar's "Cross-site sync" adds favorites from other sites to the current one — see [15. Cross-site Sync](#15-cross-site-sync).
- **Merge display**: the "Merge display" toggle is off by default; when on, the wall, filters, and stats include other sites' favorites (deduped by code with source badges), and a source filter appears (All sources / MissAV / Jable / 123AV). It reads local caches only and makes no extra requests.

## 9. Actress Favorites

Panel → Data → Open actress favorites dashboard, or visit `#av-actress` on the current site.

### Data source & sync

- **Auto-sync**: stored independently per site; MissAV auto-syncs when you open `/saved/actresses`, and 123AV auto-syncs from `/me/actresses` (My actresses, sign-in required).
- **Jable**: has no official actress favorites API — add manually with "Favorite actress" on a Jable actress page; the list stays local.
- **Re-sync**: the dashboard header has "Re-sync favorites page"; syncing skips nav / footer / pagination links and strips stuck "N videos / followers" text from names.
- **Actress-page buttons**: Jable actress pages inject a "Favorite actress" button to the right of the name, aligned with the Follow button; MissAV / 123AV actress pages offer the Follow button.

### Profiles & fields

- **Stats & search**: the header shows total favorites, count with social accounts, and more; search accepts Simplified / Traditional Chinese and Japanese.
- **Cascade order**: **this site → JavDB → JavBus → Wikipedia**, stopping once filled — the site reads 123AV / MissAV actress pages, JavDB adds aliases and avatar, JavBus adds birthday and measurements, Wikipedia is the fallback; avatars follow the same order and are cached.
- **Shown fields**: aliases, birthday / age, height, cup, measurements, JavDB / JavBus counts, Wikipedia entry, social accounts (X / Instagram), site works, watched count, and date added.
- **Profile sheet**: supports a 5-star rating, tags, and notes; "Re-fetch" refreshes avatar and profile in the same order.

### Management

- **Sort & view**: Recently added / Name / Videos watched / My rating; List / Grid / Large; search by actress or tag.
- **Tags & notes**: tags ≤ 16 characters each, up to 24 per actress; notes ≤ 240 characters (stored locally only).
- **Batch actions**: select all, batch tag (comma separated), batch remove, clear selection; can clear all actress favorites for the current site (irreversible).
- **Export / import**: JSON (rating, tags, notes, profile); import merges by name without deleting existing entries.
- **Follow integration**: followed actresses show a "new N" badge, and the favorite / follow buttons toggle in sync.
- **Cache limits**: 400 profile snapshots; 600 extended meta entries (rating / tags / notes); 120 avatars (30 days).
- **Watched average & unwatched filter**: card meta shows the average rating of watched works (mean of personal ratings); the "Favorited, unwatched" toolbar filter shows only actresses you haven't watched yet.

## 10. Resume Playback

### Saving & restore

- **Saving**: saves position per code every 5 seconds; pause, page close, and backgrounding flush immediately; up to 1000 entries per site, kept for 120 days.
- **Auto-resume**: reopening the same code when the last position is ≥ 30 seconds and below 95% of the duration seeks there automatically and shows a toast "Resumed from last position: mm:ss" with a "Play from start" button and a close button.
- **Reset guard**: for 3 minutes after seeking, player resets are pulled back; manual seeking disables the forced restore.

### Fallback & diagnostics

- **History fallback**: without a resume entry, the furthest position in watch history is used; entries already past 95% or with too little time are not kept.
- **Diagnostics**: in the browser console, `__avResumeNotes` explains why entries were skipped (no duration, already finished, too short, etc.).
- **Clear**: clearing watch analytics on a site also clears its resume and behaviour data.

## 11. Utilities

### Auto-login

- **Setup**: under Settings → Site account, enter username / email and password; with Auto-login enabled it submits automatically when signed out; no retry within 120 seconds after a failure.
- **Credential storage**: prefers GM private storage; when unavailable it falls back to XOR + Base64 obfuscation — not real encryption.
- **Save credentials switch**: turning off "Save login credentials" keeps the username / password in the current page session only; they are cleared on refresh or when the page closes.
- **Status**: login status updates live.

### Batch backup

- **Entry & options**: Data → Backup & cleanup → Favorites batch backup; choose a favorites page (auto-detected if blank, or paste any favorites / playlist URL), fields (name / thumbnail / code / actress / genre / studio), and count limit 1 – 2000 (default 50); supports resuming from where it stopped and an "only back up new favorites (incremental)" mode.
- **Output**: progress and logs stream live and can be stopped; the ZIP contains `info.csv` (UTF-8 with BOM), `info.json`, and `img/NNN_code.ext` when thumbnails are selected (missing covers are fetched from JavDB when possible).
- **Local packing**: happens locally without third-party services.

### Data management

- **JSON export / import**: analytics dashboard's Export JSON / Import JSON, actress favorites Export / Import, favorites dashboard Export, playlist export and playlist import (a favorites backup JSON or a single-playlist JSON).
- **Clear & cleanup**: "Clear this site's watched list" affects only the current site; "Clear this site's cache" drops script caches only (stills / reviews / lists / keyframes / actress data, etc., including large caches in IndexedDB) and keeps all three dashboards and settings; the panel shows cache count and approximate size.
- **Direct slider input**: click the number, `Enter` to confirm, `Esc` to cancel, `↑` / `↓` to step.

### Tampermonkey menu

- **Menu items**: hide menu completely / show menu, reset panel position, and CF workaround (disable / restore page rewriting).

## 12. Follow List

### Targets & adding

- **Target types (8)**: actress, actor, director, genre, studio, label, series, and tag, recognized from URL path segments.
- **Paste link**: paste an actress / director / genre / studio / series page link on the Follow tab and click Add.
- **Follow page**: click "Follow page" on any page to follow everything recognizable there.
- **Actress-page shortcut**: all three sites provide a Follow button aligned with native buttons; batch mode with "Delete selected" (layout details in [14. UI & Languages](#14-ui--languages)).

### Checks & integration

- **New-release checks**: every 6 hours (the first run only builds a baseline), or manually via "Check updates"; checks run 3 requests concurrently and can be stopped at any time; a 60-second cross-tab lock prevents concurrent runs; keeps 400 seen codes and up to 100 "new" entries; skips automatically on Cloudflare challenges or host cooldown.
- **Unread badges**: the Follow tab and capsule show the unread count (capped at `99+`); followed actresses in the actress dashboard show a "new N" badge that clears once the page is opened.
- **Two-way sync**: the favorite and follow buttons stay in sync with actress favorites.
- **Languages**: switching the interface language updates follow buttons, kind labels, and release hints instantly; follow card avatars follow the same cascade order as actress profiles.

## 13. Playlists

### Local playlists

- **Management**: "My playlists" in the favorites dashboard supports create / rename / delete / export; up to 50 playlists, 500 titles each.
- **Adding & editing**: add via batch selection → "Add to playlist", or the "Add to playlist" button on a poster card; the detail page can remove videos, rename, export, or delete.
- **Export / import**: "Export this playlist" writes the code list as JSON; "Import playlists" reads a favorites backup JSON or a single-playlist JSON (same-name local playlists merge codes, new names create playlists); playlist cards show title count, visible-in-wall count, and update time.

### Smart playlists

- **Create**: the favorites dashboard's filter bar has "Save as smart playlist", which stores the current actress / genre / code / progress / source / rating / tag / search / sort conditions as a rule.
- **Use**: smart playlist cards appear in the playlist area; clicking one applies its rule and filters live; rules update automatically as favorites and ratings change, and can be deleted.

### Site playlists (MissAV only)

- **Load**: "Load site playlists" fetches existing site playlists — up to 40 directory pages and 200 pages per playlist, 4 workers, automatic slowdown when throttled.
- **Smart incremental**: skips unchanged playlists using first- and last-page signatures (a changed last page triggers a full rescan); `Shift`-click forces a full rescan; each playlist card and detail page also has an individual "Refresh this playlist".
- **Push to site**: local playlists are added code by code through a hidden frame with real clicks, about 3 seconds per title, existing ones skipped, stoppable anytime.
- **Site differences**: Jable / 123AV have no site playlists, so that button becomes "Export this playlist".

## 14. UI & Languages

### Panel & appearance

- **Layout**: the floating panel has 7 tabs (Playback / Subtitles / Audio / Filter / Follow / Data / Settings); drag the title to move it, click the gear to collapse into a capsule (which keeps rate, play, subtitle shortcuts, and the unread badge).
- **Appearance settings** (live preview): normal opacity 0 – 1, normal blur 0 – 20, hover opacity 0 – 1, hover blur 0 – 20; panel width 340 / 372 / 424 (range 320 – 520, default 372); compact UI; full titles (no truncation in lists and the poster wall).
- **Save & logs**: settings save as you change them; "Save settings" writes all toggles and values to storage; "Reset position" returns the panel to the top-left; the bottom log bar expands to show real-time logs.

### Languages

- **Switch**: Settings → Language offers three chips (Simplified Chinese / English / Japanese) that apply **instantly without reload**, and switching back restores just as fast.
- **Dictionaries**: 1610 entries each for `en` / `ja` with fully aligned keys; all 1132 keys used by `t()` / `tv()` have entries; CI (`scripts/check-i18n.mjs --strict`) verifies key alignment, key coverage, and bare Chinese in logs.
- **Matching fallback**: five stages — exact → number normalization → prefix stripping → trailing punctuation stripping → segment translation.
- **Translation scope**: only script-owned UI is translated; site navigation, titles, and video names stay untouched; user data (playlist names, actress names, codes) is in the skip list.
- **Integration**: switching language refreshes follow buttons, kind labels, and filter options, and updates `<html lang>`.

### Platform & accessibility

- **Platform**: auto / force mobile / force desktop (reloads on change); or use `?avplat=mobile` / `?avplat=desktop`.
- **Focus management**: dialogs (cross-site sync, subtitle preview, playlist input and confirm, actress profile, stills lightbox, etc.) share a focus trap; `Esc` closes and returns focus to the trigger.
- **Accessibility**: tabs support `role=tablist / tab / tabpanel` and arrow-key navigation; touch targets are 40 – 44px; the main panel and the favorites dashboard support `prefers-contrast` / `forced-colors` high contrast and `prefers-reduced-motion` (transitions and number animations are disabled when reduced motion is requested); native site UI is unaffected.
- **Actress-page button layout**: MissAV's Follow button sits right of "Favorite / Actress news"; Jable's "Favorite actress" and "Follow" sit side by side aligned with the actress name's left edge; 123AV's Follow button shares the row and height of the native favorite button.

## 15. Cross-site Sync

### Sync flow

- **Entry**: the favorites dashboard toolbar's "Cross-site sync" adds videos from other sites' favorites to the current site's favorites.
- **Multi-select sources**: pick one or both of the other two sites; previews count "To add / Already on this site / Unmatched"; if a source has no local cache, it asks you to open the favorites dashboard there once first.
- **Add-only**: never removes existing favorites on the current site; opens each detail page in a hidden iframe and clicks the site's real favorite button (supports MissAV / Jable buttons and 123AV's `watch__save` / `x-data="save(...)"`); runs serially with a 100ms gap and can be stopped anytime.
- **404 fallback**: when the direct code URL fails, falls back to site search (handles suffixes like `-uncensored-leaked`); restricted search counts as failure; titles missing on the target site are counted separately.
- **Pauses & results**: pauses with a message on Cloudflare challenges or login redirects; `alert` / `confirm` inside the frame are silenced automatically; newly added entries are written to the local favorites library and the result reports added / already present / missing / failed counts.

### Merge display

- **Toggle & scope**: the dashboard's "Merge display" toggle is off by default; when on, the wall, filters, and stats merge other sites' favorites.
- **Dedupe & source**: deduped by code with source badges, with a source filter (All sources / MissAV / Jable / 123AV); local caches only.

---

## Keyboard Shortcuts

Disabled inside input fields; boost key, forward / backward keys, boost rate, and seek step are configurable in the panel.

| Key | Action | Default / Range |
|:---:|:---|:---|
| `Space` | Play / pause | Fixed |
| `P` | Picture-in-picture | Fixed |
| `T` | Theater mode (`Esc` exits) | Fixed |
| `Z` | Hold to speed up (release restores) | 3× (0.1× – 16×) |
| `X` / `C` | Seek forward / backward | 5s (1 – 600s) |
| `←` / `→` | Previous / next in the subtitle preview layer | Preview open only |
| `/` | Focus dashboard search | Favorites dashboard only |
| `R` | Random title | Favorites dashboard only |
| `Esc` | Close topmost layer / exit theater | One layer at a time |

## Supported Sites

| Site | Domains |
|:---|:---|
| **MissAV** | `missav.ws` · `missav.live` · `missav.ai` · `missav.com` · `missav123.com` · `missav.fans` · `missav.media` · `thisav.com` |
| **Jable** | `jable.tv` · `www.jable.tv` · `m.jable.tv` |
| **123AV** | `123av.com` · `www.123av.com` (player runs on `sadie-shop.site` and its subdomains) |
| **Mobile** | `m.missav.com` · `m.missav.ws` · `m.missav.ai` · `m.missav.live` |

## Installation

1. Install **Tampermonkey** (or Violentmonkey).
2. Open the [project page](https://sleazyfork.org/zh-CN/scripts/595477-missav-jable-123av-%E7%BB%BC%E5%90%88%E5%A2%9E%E5%BC%BA%E5%8A%A9%E6%89%8B-%E8%A7%82%E5%BD%B1%E8%A1%8C%E4%B8%BA%E6%95%B0%E6%8D%AE-%E5%BD%B1%E7%89%87%E6%94%B6%E8%97%8F-%E5%A5%B3%E4%BC%98%E6%94%B6%E8%97%8F%E5%A4%A7%E5%B1%8F-%E8%BF%9B%E5%BA%A6%E6%9D%A1%E5%85%B3%E9%94%AE%E5%B8%A7%E9%A2%84%E8%A7%88-%E5%A4%9A%E6%BA%90%E5%AD%97%E5%B9%95%E5%8A%A0%E8%BD%BD-%E5%81%8F%E7%A7%BB-%E5%AD%97%E5%8F%B7%E9%AB%98%E5%BA%A6) and click **Raw / Install**.
3. Open a supported site — a floating panel appears; drag by its title, click the gear to collapse it into a capsule.
4. The bottom button cycles auto / forced mobile / forced desktop, or use `?avplat=mobile` / `?avplat=desktop`.
5. Click Save after changing settings. The three dashboards live under Data; actress favorites has its own button (or visit `#av-analytics`, `#av-actress`, or the favorites page with `?favscreen=1#fav-screen`).

## Data & Privacy

- All settings and statistics stay on your device (GM storage preferred, `localStorage` fallback); nothing is uploaded.
- The fallback for stored passwords is XOR + Base64 obfuscation, not real encryption.
- Cross-site requests are used only for subtitles, metadata and info enrichment (JavDB / JavBus / JavLibrary / JAV Database / DTI / whos.tv / Wikipedia), favorites and cross-site sync, follow checks, backup covers, and keyframes — all via `GM_xmlhttpRequest` or same-origin / hidden frames.
- Caches have size limits and TTL; empty results are not cached. Writes are batched and flushed before page close.

## Contributors

<a href="https://github.com/Momomo79/MissAV-Jable-Comprehensive-Enhancement-Assistant/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Momomo79/MissAV-Jable-Comprehensive-Enhancement-Assistant" alt="Contributors" />
</a>

Thanks to everyone who filed issues and sent feedback.

The script source lives in `src/` and is bundled into the single file by `build.mjs`; see [CONTRIBUTING.md](CONTRIBUTING.md) for development details.

## License

[MIT](LICENSE) © 2026 Momomo
