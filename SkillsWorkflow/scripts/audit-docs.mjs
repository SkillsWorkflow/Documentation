#!/usr/bin/env node

/**
 * Documentation audit
 *
 * Reads every page under docs/ and i18n/ and reports what a build does not
 * catch: missing descriptions, images without a caption, style tokens used as
 * alt text, relative .md links, untranslated or stub locale copies, product
 * pages without "Related articles", and unreferenced files under static/.
 *
 * It only reports. Nothing is written.
 *
 *   node scripts/audit-docs.mjs            summary, 10 examples per check
 *   node scripts/audit-docs.mjs --all      every finding
 *   node scripts/audit-docs.mjs --json     machine-readable
 *   node scripts/audit-docs.mjs --strict   exit 1 when a blocking check fails
 */

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, relative, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs');
const LOCALES = ['es', 'pt', 'pt-br'];
const localeDir = (l) => join(ROOT, 'i18n', l, 'docusaurus-plugin-content-docs', 'current');

const ALL = process.argv.includes('--all');
const JSON_OUT = process.argv.includes('--json');
const STRICT = process.argv.includes('--strict');

// Checks that should never regress. --strict fails on these.
const BLOCKING = ['blankTitle', 'missingImage', 'relativeImage', 'emptyCaption', 'englishLocaleCopy', 'stubLocaleCopy', 'idMismatch', 'orphanLocaleCopy'];

const STYLE_TOKEN = /^(img|small|img-[a-z0-9-]+)$/;
const INLINE_TOKEN = /^img-symbol-/;
const ENGLISH_WORDS = new Set(['the', 'and', 'is', 'of', 'to', 'in', 'that', 'for', 'with', 'this', 'are', 'be']);

const walk = (dir, out = []) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else out.push(p);
    }
    return out;
};
const pages = (dir) => walk(dir).filter((p) => /\.mdx?$/.test(p));

function frontmatter(raw) {
    const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
    if (!m) return null;
    const out = {};
    for (const line of m[1].split(/\r?\n/)) {
        const kv = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
        if (kv) out[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
    }
    return out;
}
const bodyOf = (raw) => raw.replace(/^---[\s\S]*?---/, '').trim();

const findings = {};
const add = (check, item) => (findings[check] ??= []).push(item);

function scan(file, rel, locale) {
    const raw = readFileSync(file, 'utf8');
    const fm = frontmatter(raw);
    const tag = locale ? `[${locale}] ${rel}` : rel;
    const partial = rel.startsWith('_partials');

    if (!partial) {
        if (!fm) add('noFrontmatter', tag);
        else {
            if (!fm.title || !fm.title.trim()) add('blankTitle', tag);
            if (fm.draft !== 'true') {
                const d = fm.description || '';
                if (!d) add('noDescription', tag);
                else if (d.length < 40 || /(…|:|<!)$/.test(d)) add('weakDescription', `${tag}  "${d}"`);
            }
        }
    }

    const lines = raw.split(/\r?\n/);
    let inCode = false;
    lines.forEach((line, i) => {
        if (/^\s*```/.test(line)) inCode = !inCode;
        if (inCode) return;
        const at = `${tag}:${i + 1}`;

        for (const m of line.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
            const [, alt, src] = m;
            if (src.startsWith('/')) {
                if (!existsSync(join(ROOT, 'static', decodeURI(src)))) add('missingImage', `${at} ${src}`);
            } else if (!/^https?:/.test(src)) add('relativeImage', `${at} ${src}`);
            if (!STYLE_TOKEN.test(alt)) add('altNotStyleToken', `${at} [${alt}]`);
            if (INLINE_TOKEN.test(alt) || /^\s*\|/.test(line)) continue; // inline icon or table cell
            let j = i + 1;
            while (j < lines.length && !lines[j].trim()) j += 1;
            const rest = line.slice(m.index + m[0].length);
            if (!/figcaption/.test(rest) && !/figcaption/.test(lines[j] || '')) add('noCaption', at);
        }
        if (/<figcaption>\s*<\/figcaption>/.test(line)) add('emptyCaption', at);
        if (/\]\((?!https?:|\/|#|mailto:)[^)]*\.mdx?[#)]/.test(line)) add('relativeMdLink', at);
        if (/\/docs\/(customization|university|api|sdk)\//.test(line)) add('staleTreeLink', at);
        if (/^(This (page|article|section|document) (covers|describes|explains)|In this (section|article|page))/i.test(line.trim())) add('metaOpener', at);
    });

    if (!locale && rel.startsWith('product/') && !/(^|\/)index\.mdx?$/.test(rel) && fm?.draft !== 'true') {
        if (!/^## Related articles/m.test(raw)) add('productNoRelatedArticles', rel);
        if (/^\d+[.\s-]/.test(fm?.title || '')) add('numberedTitle', rel);
    }
    return { fm, body: bodyOf(raw) };
}

const english = new Map();
for (const p of pages(DOCS)) {
    const rel = relative(DOCS, p);
    english.set(rel, scan(p, rel));
}

const coverage = {};
for (const locale of LOCALES) {
    const dir = localeDir(locale);
    if (!existsSync(dir)) continue;
    const seen = new Set();
    for (const p of pages(dir)) {
        const rel = relative(dir, p);
        seen.add(rel);
        const loc = scan(p, rel, locale);
        const en = english.get(rel);
        const tag = `[${locale}] ${rel}`;
        if (!en) { add('orphanLocaleCopy', tag); continue; }
        if (en.fm && loc.fm && (en.fm.id || '') !== (loc.fm.id || '')) add('idMismatch', `${tag} en=${en.fm.id} ${locale}=${loc.fm.id}`);

        // A copy that is still English shadows the current English page with an old one.
        const words = loc.body.toLowerCase().match(/[a-záéíóúãõçñ]+/g) || [];
        const share = words.length ? words.filter((w) => ENGLISH_WORDS.has(w)).length / words.length : 0;
        if (rel.startsWith('_partials')) { /* mostly code */ }
        else if (loc.body === en.body || share > 0.12) add('englishLocaleCopy', tag);
        if (en.body.length > 400 && loc.body.length < en.body.length * 0.5) add('stubLocaleCopy', `${tag} (${loc.body.length} of ${en.body.length} chars)`);
    }
    const missing = [...english.keys()].filter((rel) => !seen.has(rel) && !rel.startsWith('_partials'));
    coverage[locale] = { translated: english.size - missing.length, of: english.size, missing };
}

// Files under static/ that nothing names.
const textFiles = [DOCS, join(ROOT, 'i18n'), join(ROOT, 'src'), join(ROOT, 'internal')]
    .filter(existsSync)
    .flatMap((d) => walk(d))
    .filter((p) => /\.(mdx?|jsx?|cjs|mjs|css|json|tsx?)$/.test(p) && statSync(p).size < 8e6);
let corpus = textFiles.map((p) => readFileSync(p, 'utf8')).join('\n');
for (const f of ['docusaurus.config.cjs', 'sidebars.cjs']) corpus += readFileSync(join(ROOT, f), 'utf8');
const decoded = (() => { try { return decodeURI(corpus); } catch { return corpus; } })();
let unusedBytes = 0;
for (const p of walk(join(ROOT, 'static'))) {
    if (!/\.(png|jpe?g|gif|svg|webp|mp4|mov|webm|pdf)$/i.test(p)) continue;
    const name = basename(p);
    if (corpus.includes(name) || decoded.includes(name) || corpus.includes(encodeURI(name)) || corpus.includes(encodeURIComponent(name))) continue;
    const size = statSync(p).size;
    unusedBytes += size;
    add('unusedStaticFile', `${relative(ROOT, p)} (${Math.round(size / 1024)} KB)`);
}

if (JSON_OUT) {
    console.log(JSON.stringify({ findings, coverage }, null, 1));
} else {
    const order = Object.keys(findings).sort((a, b) => (BLOCKING.includes(b) - BLOCKING.includes(a)) || a.localeCompare(b));
    for (const check of order) {
        const items = findings[check];
        console.log(`\n${BLOCKING.includes(check) ? '✗' : '·'} ${check}: ${items.length}`);
        for (const item of ALL ? items : items.slice(0, 10)) console.log(`    ${item}`);
        if (!ALL && items.length > 10) console.log(`    … ${items.length - 10} more (--all)`);
    }
    console.log('\nTranslation coverage');
    for (const [locale, c] of Object.entries(coverage)) {
        const byArea = {};
        for (const rel of c.missing) { const k = rel.split('/').slice(0, 2).join('/'); byArea[k] = (byArea[k] || 0) + 1; }
        const top = Object.entries(byArea).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => `${k} ${v}`).join(', ');
        console.log(`    ${locale}: ${c.translated} of ${c.of} pages  (missing most: ${top})`);
    }
    if (unusedBytes) console.log(`\nUnused static files total ${(unusedBytes / 1048576).toFixed(1)} MB`);
}

const failed = BLOCKING.filter((c) => findings[c]?.length);
if (STRICT && failed.length) {
    console.error(`\n[audit] blocking checks failed: ${failed.join(', ')}`);
    process.exit(1);
}
