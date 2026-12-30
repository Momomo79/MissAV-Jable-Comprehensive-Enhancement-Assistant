#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'MissAV & Jable & 123AV 综合增强助手.js');

const CSS_FILES = {
    UI_THEME: 'ui-theme.css',
    FOLLOW_PANEL: 'follow-panel.css',
    COCKPIT: 'cockpit.css',
    FAVSCREEN: 'favscreen.css',
    PLAYLIST: 'favscreen-playlist.css'
};

let out = fs.readFileSync(path.join(SRC, 'main.js'), 'utf8');
const i18n = fs.readFileSync(path.join(SRC, 'i18n.js'), 'utf8').replace(/\n$/, '');
out = out.replace('__INJECT_I18N__', () => i18n);
for (const [token, file] of Object.entries(CSS_FILES)) {
    const css = fs.readFileSync(path.join(SRC, 'styles', file), 'utf8');
    if (css.includes('`') || css.includes('${')) throw new Error(`CSS 含模板字面量语法：${file}`);
    const placeholder = `__INJECT_CSS_${token}__`;
    if (!out.includes(placeholder)) throw new Error(`缺少占位符：${placeholder}`);
    out = out.replace(placeholder, () => '`\n' + css);
}
const leftover = out.match(/__INJECT_[A-Z0-9_]+__/g);
if (leftover) throw new Error('未替换的占位符：' + leftover.join(', '));
fs.writeFileSync(OUT, out, 'utf8');
console.log(`✓ 构建完成：${path.basename(OUT)}（${out.split(/\r?\n/).length} 行，${Buffer.byteLength(out)} 字节）`);
