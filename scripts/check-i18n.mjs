#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCRIPT = path.join(ROOT, 'MissAV & Jable & 123AV 综合增强助手.js');
const STRICT = process.argv.includes('--strict');

if (!fs.existsSync(SCRIPT)) {
    console.error(`✗ 脚本不存在：${SCRIPT}`);
    process.exit(1);
}

const src = fs.readFileSync(SCRIPT, 'utf8');
let errors = 0;
let warnings = 0;

const fail = (msg) => { errors++; console.error('✗ ' + msg); };
const warn = (msg) => { warnings++; console.log('⚠ ' + msg); };
const pass = (msg) => console.log('✓ ' + msg);

function dictKeys(lang) {
    const marker = `\n        ${lang}: {`;
    const start = src.indexOf(marker);
    if (start < 0) return null;
    const re = /\n        \}/g;
    re.lastIndex = start;
    const endMatch = re.exec(src);
    if (!endMatch) return null;
    const block = src.slice(start, endMatch.index);
    const keys = new Set();
    const keyRe = /^\s{8}("(?:[^"\\]|\\.)*")\s*:/gm;
    let m;
    while ((m = keyRe.exec(block))) {
        try {
            keys.add(JSON.parse(m[1]));
        } catch (e) {
            fail(`词表 ${lang} 中有无法解析的键：${m[1].slice(0, 60)}`);
        }
    }
    return keys;
}

const en = dictKeys('en');
const ja = dictKeys('ja');

if (!en || !ja) {
    fail('未找到 en 或 ja 词表块');
} else {
    const missJa = [...en].filter((k) => !ja.has(k));
    const missEn = [...ja].filter((k) => !en.has(k));
    if (missJa.length) fail(`en 有 ja 缺（${missJa.length} 条）：\n    ` + missJa.slice(0, 10).map((k) => JSON.stringify(k)).join('\n    '));
    if (missEn.length) fail(`ja 有 en 缺（${missEn.length} 条）：\n    ` + missEn.slice(0, 10).map((k) => JSON.stringify(k)).join('\n    '));
    if (!missJa.length && !missEn.length) pass(`词表 en/ja 键对齐（各 ${en.size} 条）`);
}

function normalizeCallKey(raw) {
    return raw
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"');
}

const used = new Set();
const callRe = /\b(?:t|tv)\(\s*'((?:[^'\\]|\\.)*)'/g;
let cm;
while ((cm = callRe.exec(src))) used.add(normalizeCallKey(cm[1]));

const dict = en || new Set();
const missingKeys = [...used].filter((k) => !/^[a-zA-Z0-9_]+$/.test(k) && !dict.has(k));
if (missingKeys.length) {
    fail(`t()/tv() 的 key 在词表里缺失（${missingKeys.length} 条）：\n    ` +
        missingKeys.slice(0, 10).map((k) => JSON.stringify(k)).join('\n    '));
} else {
    pass(`t()/tv() 的 ${used.size} 个 key 全部有词条`);
}

const bareLog = [...src.matchAll(/pushLog\(`[^`]*[\u4e00-\u9fff][^`]*`\)/g)];
if (bareLog.length) {
    const msg = `pushLog 里有裸中文模板（${bareLog.length} 处），应改用 t()/tv()：\n    ` +
        bareLog.slice(0, 5).map((m) => m[0].slice(0, 70)).join('\n    ');
    if (STRICT) fail(msg); else warn(msg);
} else {
    pass('pushLog 无裸中文模板');
}

console.log('');
if (errors) {
    console.error(`检查失败：${errors} 个错误${warnings ? ` · ${warnings} 个警告` : ''}`);
    process.exit(1);
}
console.log(`检查通过${warnings ? `（${warnings} 个警告）` : ''}`);

if (en) {
    const leftover = [];
    const tplRe = /`((?:\\.|[^`\\])*)`/g;
    const digitRe = /\d+(?:[.,]\d+)?/g;
    let tm;
    while ((tm = tplRe.exec(src))) {
        const body = tm[1];
        if (!/[\u4e00-\u9fff]/.test(body)) continue;
        if (!body.includes('${')) continue;
        if (/^[\s(]*(?:\\d|\\w|\[|\(|\^|\|)/.test(body)) continue;
        const normalized = body.replace(/\$\{[^}]*\}/g, '0').replace(digitRe, (_, i) => `{${i}}`);
        let idx = 0;
        const probe = body.replace(/\$\{[^}]*\}/g, '0').replace(digitRe, () => `{${idx++}}`);
        if (en.has(probe)) continue;
        if (/\blog\s*\(|pushLog\s*\(/.test(src.slice(Math.max(0, tm.index - 40), tm.index))) continue;
        leftover.push(body.slice(0, 70).replace(/\s+/g, ' '));
    }
    if (leftover.length) {
        warn(`含插值的未翻译中文模板（${leftover.length} 处，仅供参考）：\n    ` + leftover.slice(0, 5).join('\n    '));
    } else {
        pass('含插值的模板均已覆盖词条');
    }
}
