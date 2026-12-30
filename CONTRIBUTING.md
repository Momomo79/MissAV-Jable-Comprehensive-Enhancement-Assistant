# 贡献者指南 / Contributing Guide

[简体中文](#简体中文) · [English](#english)

---

## 简体中文

感谢你愿意改进 **MissAV & Jable & 123AV 综合增强助手**。这是一个运行在 Tampermonkey / Violentmonkey 里的单文件油猴脚本（源码位于 `src/`，由 `build.mjs` 内联生成），覆盖 MissAV、Jable、123AV 三个站点，支持桌面端与移动端，以及简体中文 / English / 日本語 三语界面。

参与本项目（提交 Issue、Pull Request、文档修改等）即表示你同意遵守本指南，并同意你的贡献按 [MIT 许可](LICENSE) 发布。

### 行为准则

- 对事不对人，技术讨论保持克制与尊重，不进行人身攻击或骚扰。
- 保护隐私：Issue、PR、截图中不要出现他人的账号、邮箱、Cookie、Token、住址等个人信息。
- 这是成人内容站点的辅助脚本：提交问题时只保留技术信息，不要上传露骨画面截图。
- 不接受用于批量注册、撞库、绕过付费或对站点发起高频滥用请求的改动。

### 仓库结构

| 路径 | 说明 |
|:---|:---|
| `src/main.js` | 用户脚本逻辑源码（播放器、净化、字幕、情报、数据大屏、收藏大屏等模块） |
| `src/i18n.js` | 界面词表（en / ja） |
| `src/styles/*.css` | 界面样式（主题、追番面板、数据大屏、收藏大屏） |
| `build.mjs` | 把 `src/` 内联为单文件用户脚本，无第三方依赖 |
| `MissAV & Jable & 123AV 综合增强助手.js` | 构建产物：单文件用户脚本，直接安装到油猴 |
| `README.md` / `README.en.md` / `README.ja.md` | 三语说明，文档改动需同步三处 |
| `scripts/check-i18n.mjs` | i18n 词表与文案检查脚本 |
| `黑名单规则包.json` | 内置黑名单规则包示例（可在过滤页订阅或导入） |
| `.github/workflows/check.yml` | CI：语法检查 + i18n 严格检查 |
| `.gitattributes` | Git 换行符规则：`* text=auto eol=lf`，文本文件提交与检出都统一为 LF（`\n`），避免 Windows 下混入 CRLF |

### 开始之前

- 一个 PR 只解决一个问题，改动尽量小且聚焦；不要顺手格式化整份约 3.5 万行的 `src/main.js`。
- 新功能或较大的改动，建议先开 Issue 讨论方案，避免完成后返工。
- 不引入打包器、前端框架或 npm 运行时依赖；脚本必须能直接粘贴进油猴管理器运行。
- 普通 PR **不要**修改版本号、更新日志或脚本元数据（`@name`、`@author`、`@namespace`、`@license` 等），这些由维护者在发版时统一处理；除非维护者明确要求。

### 本地环境与自检

需要 Node.js 24+（与 CI 一致），无需 `npm install`。

```bash
node build.mjs
node --check "MissAV & Jable & 123AV 综合增强助手.js"
node scripts/check-i18n.mjs --strict
```

修改 `src/` 后先运行 `node build.mjs` 重新生成单文件脚本；后两条必须全部通过，与 `.github/workflows/check.yml` 的检查一致。

文件与代码卫生要求：

- 编码 **UTF-8**，换行 **纯 LF**，不要提交 CRLF。
- 主脚本正文保持无注释（只保留文件顶部的 `// ==UserScript==` 元数据头），用清晰的函数名和变量名表达意图。
- 修改后请实际安装测试：在 Tampermonkey / Violentmonkey 中安装本地脚本或在站点页手动验证，并覆盖改动相关的站点、平台和语言。

调试日志默认关闭。需要查看 `debugLog` 输出时，在对应站点控制台执行下面的命令并刷新页面：

```js
localStorage.setItem('avSub:debugLog', '1')
```

### 代码约定

- 脚本是单个 IIFE、严格模式；不要新增全局变量，对外只暴露 `window.__avFavScreen`（收藏大屏入口）与 `unsafeWindow.__avResumeNotes`（断点续播诊断记录）。
- 保持现有风格：4 空格缩进、单引号、语句带分号、`const` / `let`，不写注释。
- 站点差异统一走现有常量和工具（`IS_JABLE`、`IS_123AV`、`IS_123AV_SITE`、`SITE_LABEL`、`AV_PLATFORM` 等），不要在业务代码里重复判断域名。
- 123AV 的播放器位于跨域 iframe（`sadie-shop.site`），跨帧交互走现有 `postMessage` 桥接；不要在顶层页面直接访问 iframe 内的 DOM。
- 收藏大屏等浮层运行在 Shadow DOM（`#fav-screen-root`）中，事件和查询要基于对应 root，不能假设 `document.querySelector` 一定查得到。
- 样式遵守设计令牌：层级用 `--av-z-*`、颜色/字体/圆角用 `--av-*` 令牌或现有类名，不新造零散的 `z-index` 与写死的主题色；改动令牌时同步检查 `designTokenCss()` / `ensureDesignTokens()`。
- 弹窗必须补 `role="dialog"`、`aria-modal="true"` 与可访问名称；焦点用 `trapDialogFocus()` 约束在弹窗内并在关闭后归还触发元素（可参考女优档案、片单确认、剧照画廊、字幕预览层、跨站同步等弹窗）；可点击控件保证足够的触控热区（约 44px）；动效尊重 `prefers-reduced-motion`。
- 异常处理：不允许空 `catch`，至少调用 `debugLog(error, '标签')`；面向用户的错误提示必须可翻译。
- 性能：DOM 变化、滚动、输入等高频路径要合并（rAF / 防抖）或节流；避免整页/整屏重扫；跨站请求复用现有的 host 限流、缓存与冷却逻辑，不要新增无必要的轮询。
- 隐私与安全：所有数据只存本机（`GM_setValue` / `localStorage`，前缀为 `avSub:`；大缓存另存浏览器 IndexedDB `avSub-cache`），不要新增任何上报、遥测或第三方统计；禁止提交账号、密码、Cookie、Token、密钥；跨域请求统一走 `GM_xmlhttpRequest`；元数据已列出主要域名并保留 `@connect *` 兜底，新增目标域名仍要显式补 `@connect` 并在 PR 说明用途。
- 站点适配：站点 DOM 经常变动，选择器要留兜底；遇到 Cloudflare 验证页或 429 必须暂停/冷却，不要硬重试（参考现有 `targetSearchGate` 与限流冷却逻辑）。

### 国际化（i18n）

- 所有用户可见文字都必须走 `t()` 或 `tv()`：按钮、标题、标签、`aria-label`、`placeholder`、`title`、`confirm` / `alert` / `prompt`、状态提示与日志。
- 带变量的句子用 `tv('...{0}...', [...])`；不要把中文直接拼进模板字符串，否则英文/日文界面会残留中文。
- 词表位于脚本顶部的 `I18N` 对象：`en` 与 `ja` 的键必须完全对齐，键为中文原文、值为译文，每行一条、8 空格缩进；当前快照为 `en` / `ja` 各 1610 条、`t()` / `tv()` 在用 1132 个 key。
- 新增或修改文案时，三处同时处理：代码改为 `t()` / `tv()`、`en` 词表、`ja` 词表。
- 日志同样要可翻译：不要写裸中文模板；`scripts/check-i18n.mjs` 会检查 `t()` / `tv()` 的键是否齐全、en/ja 键是否对齐、`pushLog` 是否有裸中文模板，并给出「含插值模板未覆盖词条」的参考提示。
- 修改 README 时同步更新 `README.md`、`README.en.md`、`README.ja.md`、`README.html`。

### 提交 Issue

- 先搜索已有 Issue，避免重复。
- **Bug 报告**请包含：
  - 站点与页面类型（视频页 / 女优页 / 收藏页 / 数据大屏 / 片单 / 跨站同步等）；
  - 浏览器版本、脚本管理器及版本（Tampermonkey / Violentmonkey），桌面端或移动端，界面语言；
  - 复现步骤、期望结果、实际结果；
  - 可复现的报错信息（控制台中 `[av-helper]` 开头的日志或截图），以及问题是否稳定复现。
- 说明是否同时开启了其他同类脚本（例如 JAV 老司机），以及关闭其他脚本后能否复现。
- **功能请求**请说明使用场景、期望行为和受影响的站点/平台，而不只是「优化一下」。
- 请勿在 Issue 中粘贴个人账号信息、Cookie 或露骨截图。

### 提交 Pull Request

1. Fork 仓库，从 `main` 创建分支，命名如 `fix/xxx`、`feat/xxx`、`docs/xxx`。
2. 只改与主题相关的文件；不要提交 `备份/`，不要整文件格式化或整理无关代码。
3. 本地运行语法检查和 i18n 严格检查，并按下方清单完成手工测试。
4. PR 描述写清楚：改了什么、为什么改、影响范围（站点 / 平台 / 语言）、验证方式，关联对应 Issue；界面改动请附改前/改后截图。
5. 等待 CI（`Script Check`）通过并处理 review 意见；合并由维护者完成。
6. 提交即表示同意你的贡献按 MIT 许可发布，并保留项目原有署名与许可声明。

### 手工测试清单

- [ ] `node build.mjs` 重新生成产物无报错
- [ ] `node --check "MissAV & Jable & 123AV 综合增强助手.js"` 通过
- [ ] `node scripts/check-i18n.mjs --strict` 通过
- [ ] 改动相关功能回归通过（播放、字幕搜索与预览、音频、过滤、追番、数据大屏、收藏 / 片单 / 跨站同步等按影响范围检查）
- [ ] 桌面端与移动端（或改动对应的平台）均验证
- [ ] 简体中文 / English / 日本語 三语界面无残留中文、无文字截断/溢出
- [ ] 键盘可用：焦点可见、模态弹窗内 Tab 不逃出、Esc 可关闭、关闭后焦点回到触发按钮
- [ ] 控制台无新增 `[av-helper]` 报错；调试模式关闭时无多余日志
- [ ] 处理了空数据、旧缓存、已收藏/未收录、站点验证/限流等边界情况
- [ ] 未提交 `备份/`、个人凭据或无关文件

### 许可

本项目采用 [MIT 许可](LICENSE)。贡献者保留自己的著作权，提交的贡献按 MIT 许可发布，版权与许可声明随项目保留。

---

## English

Thanks for helping improve **MissAV & Jable & 123AV Comprehensive Enhancement Assistant**. It is a single-file userscript for Tampermonkey / Violentmonkey (source lives in `src/` and is inlined by `build.mjs`) covering MissAV, Jable, and 123AV, with automatic desktop / mobile detection and a Simplified Chinese / English / Japanese interface.

By participating (issues, pull requests, documentation changes, etc.) you agree to follow this guide and to license your contributions under the [MIT License](LICENSE).

### Code of Conduct

- Be civil and stay on the technical topic; no personal attacks or harassment.
- Protect privacy: never include other people's accounts, emails, cookies, tokens, addresses, or similar data in issues, PRs, or screenshots.
- This is a helper for adult content sites: keep issue reports technical and do not upload explicit imagery.
- Changes intended for bulk registration, credential stuffing, paywall bypass, or high-frequency abusive requests against the sites are not accepted.

### Repository Layout

| Path | Purpose |
|:---|:---|
| `src/main.js` | Userscript logic source (player, ad cleanup, subtitles, info, data dashboard, favorites dashboard, …) |
| `src/i18n.js` | UI dictionaries (en / ja) |
| `src/styles/*.css` | UI styles (theme, follow panel, data dashboard, favorites dashboard) |
| `build.mjs` | Inlines `src/` into the single-file userscript; no third-party dependencies |
| `MissAV & Jable & 123AV 综合增强助手.js` | Build output: the single-file userscript to install |
| `README.md` / `README.en.md` / `README.ja.md` | Trilingual docs; keep all three in sync |
| `scripts/check-i18n.mjs` | i18n dictionary and copy checker |
| `.github/workflows/check.yml` | CI: syntax check + strict i18n check |
| `.gitattributes` | Git line-ending rule: `* text=auto eol=lf`; text files are always committed and checked out as LF (`\n`), preventing CRLF from slipping in on Windows |

### Before You Start

- One PR should solve one problem, with a small, focused diff. Do not reformat the whole ~35,000-line `src/main.js`.
- For new features or larger changes, open an issue to discuss the approach first so you do not have to rework it afterwards.
- Do not add bundlers, UI frameworks, or npm runtime dependencies; the script must run when pasted straight into a userscript manager.
- Regular PRs must **not** change the version number, changelog, or script metadata (`@name`, `@author`, `@namespace`, `@license`, etc.). The maintainer updates those at release time unless explicitly asked otherwise.

### Local Setup and Checks

You need Node.js 24+ (same as CI). No `npm install` is required.

```bash
node build.mjs
node --check "MissAV & Jable & 123AV 综合增强助手.js"
node scripts/check-i18n.mjs --strict
```

After editing `src/`, run `node build.mjs` to regenerate the single-file userscript; the last two commands must pass, and they are exactly what `.github/workflows/check.yml` runs.

File and code hygiene requirements:

- UTF-8 encoding and **LF-only** line endings; do not commit CRLF.
- Keep the main script comment-free (only the `// ==UserScript==` metadata header at the top). Express intent through clear function and variable names.
- After changing code, actually install and test the script in Tampermonkey / Violentmonkey or verify it on the site, covering the affected sites, platforms, and languages.

Debug logging is off by default. To see `debugLog` output, run the following in the site console and reload the page:

```js
localStorage.setItem('avSub:debugLog', '1')
```

### Coding Conventions

- The script is a single strict-mode IIFE. Do not add new globals; the only external exports are `window.__avFavScreen` (favorites dashboard entry) and `unsafeWindow.__avResumeNotes` (resume-playback diagnostics).
- Follow the existing style: 4-space indentation, single quotes, semicolons, `const` / `let`, and no comments.
- Use the existing site constants and helpers (`IS_JABLE`, `IS_123AV`, `IS_123AV_SITE`, `SITE_LABEL`, `AV_PLATFORM`, etc.) instead of re-checking hostnames in feature code.
- On 123AV the player lives in a cross-origin iframe (`sadie-shop.site`). Cross-frame interaction goes through the existing `postMessage` bridge; never touch the iframe DOM directly from the top page.
- Overlays such as the favorites dashboard live in Shadow DOM (`#fav-screen-root`). Query and listen relative to the right root; do not assume `document.querySelector` can reach them.
- Use design tokens for styling: `--av-z-*` for layering, `--av-*` tokens or existing classes for colors, fonts, and radii. Do not introduce scattered `z-index` values or hard-coded theme colors. When changing tokens, review `designTokenCss()` / `ensureDesignTokens()`.
- Dialogs must have `role="dialog"`, `aria-modal="true"`, and an accessible name. Keep focus inside with `trapDialogFocus()` and restore focus to the trigger on close (see the actress profile, playlist confirm, stills gallery, subtitle preview overlay, and cross-site sync dialogs for reference). Interactive controls need adequate touch targets (~44px), and motion must respect `prefers-reduced-motion`.
- Error handling: empty `catch` blocks are not allowed; call at least `debugLog(error, 'tag')`. User-facing failure messages must be translatable.
- Performance: coalesce or throttle DOM-heavy work (rAF / debounce) on mutation, scroll, and input paths; avoid full-page or full-dashboard rescans; reuse existing host rate limits, caches, and cooldowns for cross-site requests; do not add unnecessary polling.
- Privacy and security: all data stays on the device (`GM_setValue` / `localStorage`, prefixed with `avSub:`; large caches also use the browser IndexedDB `avSub-cache`). Do not add telemetry, analytics, or third-party reporting. Never commit accounts, passwords, cookies, tokens, or keys. Cross-origin requests must go through `GM_xmlhttpRequest`; the metadata lists the main hosts and keeps `@connect *` as a fallback, but new hosts must still be added explicitly to `@connect` with an explanation in the PR.
- Site adapters: site DOM changes often, so selectors need fallbacks. On Cloudflare challenge pages or HTTP 429, pause or cool down instead of retrying aggressively (see the existing `targetSearchGate` and cooldown logic).

### Internationalization (i18n)

- Every user-visible string must go through `t()` or `tv()`: buttons, titles, labels, `aria-label`, `placeholder`, `title`, `confirm` / `alert` / `prompt`, status messages, and logs.
- Sentences with variables must use `tv('...{0}...', [...])`. Do not concatenate Chinese text into template literals; the English and Japanese UI would leak Chinese characters.
- The dictionary is the `I18N` object near the top of the script. `en` and `ja` keys must match exactly; the key is the Chinese source text, one entry per line with 8-space indentation. Current snapshot: 1610 entries each for `en` / `ja`, with 1132 keys used by `t()` / `tv()`.
- When adding or editing copy, update all three places together: code (`t()` / `tv()`), the `en` table, and the `ja` table.
- Logs must be translatable as well: no bare Chinese templates. `scripts/check-i18n.mjs` verifies that every `t()` / `tv()` key exists, that en and ja keys stay aligned, that `pushLog` has no bare Chinese template, and reports interpolated templates that have no dictionary entry.
- When updating documentation, keep `README.md`, `README.en.md`, `README.ja.md`, and `README.html` in sync.

### Reporting Issues

- Search existing issues first to avoid duplicates.
- **Bug reports** should include:
  - site and page type (video page / actress page / favorites page / analytics dashboard / playlists / cross-site sync, etc.);
  - browser version, userscript manager and version (Tampermonkey / Violentmonkey), desktop or mobile, UI language;
  - reproduction steps, expected result, actual result;
  - reproducible errors (console logs starting with `[av-helper]` or screenshots) and whether the problem happens consistently.
- Mention whether other similar scripts (e.g. JAV LaoSiji) are enabled, and whether disabling them changes anything.
- **Feature requests** should describe the use case, the desired behavior, and the affected sites/platforms — not just "please optimize".
- Do not paste personal account data, cookies, or explicit screenshots into issues.

### Pull Requests

1. Fork the repository and branch off `main`, using names such as `fix/xxx`, `feat/xxx`, or `docs/xxx`.
2. Touch only files related to your change. Do not commit `备份/`, reformat whole files, or mix in unrelated cleanup.
3. Run the syntax check and strict i18n check locally, and complete the manual checklist below.
4. Describe what changed, why, the impact scope (sites / platforms / languages), and how you verified it; link the related issue. Include before/after screenshots for UI changes.
5. Wait for the `Script Check` CI job to pass and address review feedback. The maintainer merges the PR.
6. By submitting, you agree that your contribution is released under the MIT License and that the project's existing attribution and license notices remain intact.

### Manual Test Checklist

- [ ] `node build.mjs` regenerates the artifact without errors
- [ ] `node --check "MissAV & Jable & 123AV 综合增强助手.js"` passes
- [ ] `node scripts/check-i18n.mjs --strict` passes
- [ ] Affected features still work (playback, subtitle search and preview, audio, filtering, follow list, analytics, favorites/playlists/cross-site sync as applicable)
- [ ] Verified on both desktop and mobile (or the platform your change targets)
- [ ] Simplified Chinese / English / Japanese UI has no leftover Chinese text, truncation, or overflow
- [ ] Keyboard works: visible focus, Tab stays inside modal dialogs, Esc closes them, focus returns to the trigger
- [ ] No new `[av-helper]` errors in the console; no extra log noise when debug mode is off
- [ ] Edge cases handled: empty data, stale cache, already favorited / unavailable items, site challenge / rate limits
- [ ] No `备份/`, credentials, or unrelated files committed

### License

This project is licensed under the [MIT License](LICENSE). Contributors keep their copyright; submitted contributions are released under the MIT License, and the copyright and license notices remain with the project.
