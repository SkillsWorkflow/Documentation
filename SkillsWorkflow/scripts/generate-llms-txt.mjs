#!/usr/bin/env node

/**
 * llms.txt Generator
 *
 * Emits the machine-readable entry points into build/, following the
 * convention at https://llmstxt.org:
 *
 *   llms.txt       A curated index — every page grouped by section, one line
 *                  each with its title, URL and one-line summary. Small enough
 *                  to drop whole into a prompt so a model can pick what to read.
 *
 *   llms-full.txt  The complete corpus as a single Markdown file, with the
 *                  navigation chrome, JSX and image markup stripped. Lets a
 *                  model answer without fetching 350+ HTML pages.
 *
 *   docs/….md      One Markdown twin per page, next to its HTML, so that
 *                  `<page URL>.md` returns the page alone. A rendered page
 *                  carries the whole sidebar; the twin is only the article.
 *
 * English is written at the root of the build. Every other locale that was
 * built gets the same three under `build/<locale>/`, from its translated source
 * where one exists and from the English source otherwise — the same fallback
 * Docusaurus applies when it renders the page.
 *
 * All are built from the Markdown sources, not the rendered HTML, so they
 * carry no sidebars, headers or footers.
 *
 * Content excluded from all (same rule as the sitemap and the search index):
 *   - docs/to-review/**  — unreviewed material migrated from the old Knowledge
 *                          Base; must never be quoted back as current docs
 *   - any page marked `unlisted: true` or `draft: true` in its frontmatter
 *   - any page the build did not render, so no link here can be a 404
 *
 * Runs automatically after `npm run build`. Standalone:
 *   node scripts/generate-llms-txt.mjs [--out-dir <build directory>]
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DOCS_DIR = resolve(ROOT, 'docs');
const I18N_DIR = resolve(ROOT, 'i18n');

// `--out-dir` mirrors the flag of `docusaurus build`, so a build written
// somewhere other than build/ can be post-processed in place.
const outDirFlag = process.argv.indexOf('--out-dir');
const BUILD_DIR = resolve(
    process.cwd(),
    (outDirFlag !== -1 && process.argv[outDirFlag + 1]) || process.env.LLMS_BUILD_DIR || resolve(ROOT, 'build')
);

// Keep in step with `i18n` in docusaurus.config.cjs. A locale is processed only
// when its folder exists in the build, so `docusaurus build --locale en` works.
const DEFAULT_LOCALE = 'en';
const LOCALES = ['en', 'es', 'pt', 'pt-br'];

const SITE_URL = 'https://documentation.skillsworkflow.com';
const SITE_NAME = "Skills Workflow Documentation";

// Sections excluded entirely — keep in step with `ignorePatterns` in the
// sitemap config and `excludeRoutes` in the lunr search config.
const EXCLUDED_PATH_SEGMENTS = ['to-review', '_partials'];

// Human-readable names for the top-level docs folders, in the order they
// should appear. Anything not listed here is appended alphabetically.
const SECTION_LABELS = [
    ['home', 'Getting Started'],
    ['university', 'Using Skills Workflow'],
    ['integrations', 'Integrations'],
    ['api', 'API'],
    ['sdk', 'SDK'],
    ['customization', 'Customization'],
    ['ai', 'AI'],
    ['trust', 'Trust, Security & Compliance'],
    ['documenting', 'Contributing to the Docs']
];

/** Recursively collect every Markdown file under a directory. */
function walk(dir) {
    const found = [];
    if (!existsSync(dir)) return found;
    for (const entry of readdirSync(dir)) {
        const full = resolve(dir, entry);
        if (statSync(full).isDirectory()) {
            if (EXCLUDED_PATH_SEGMENTS.includes(entry)) continue;
            found.push(...walk(full));
        } else if (entry.endsWith('.md') || entry.endsWith('.mdx')) {
            found.push(full);
        }
    }
    return found;
}

/** Split frontmatter from body. Returns { data, body }. */
function parseFrontmatter(raw) {
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
    if (!match) return { data: {}, body: raw };

    const data = {};
    for (const line of match[1].split(/\r?\n/)) {
        const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line);
        if (!kv) continue;
        let value = kv[2].trim();
        // strip matching surrounding quotes
        if (
            (value.startsWith('"') && value.endsWith('"') && value.length > 1) ||
            (value.startsWith("'") && value.endsWith("'") && value.length > 1)
        ) {
            value = value.slice(1, -1);
        }
        data[kv[1]] = value;
    }
    return { data, body: raw.slice(match[0].length) };
}

/**
 * Map a source file (its path relative to the docs root) to its published URL
 * path, honouring an explicit frontmatter `slug`/`id` and Docusaurus'
 * index-file behaviour.
 */
function toUrlPath(relPath, data) {
    // Some folders contain spaces (e.g. "time sheets"). Docusaurus publishes
    // those percent-encoded, so encode each segment to match the sitemap —
    // emitting raw spaces here would hand a model an unfetchable URL.
    const encodePath = (p) =>
        p
            .split('/')
            .map((seg) => encodeURIComponent(seg))
            .join('/');

    if (data.slug && data.slug.startsWith('/')) {
        return data.slug === '/' ? '/docs' : `/docs${encodePath(data.slug)}`;
    }

    const rel = relPath.replace(/\.mdx?$/, '');

    const dir = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '';
    const base = rel.slice(rel.lastIndexOf('/') + 1);

    // `foo/index.md` and `foo/foo.md` both publish at `/docs/foo`
    if (base === 'index' || (dir && base === dir.slice(dir.lastIndexOf('/') + 1))) {
        return `/docs/${encodePath(dir)}`;
    }
    // A frontmatter `id` replaces the file name as the last URL segment.
    return `/docs/${encodePath(dir ? `${dir}/${data.id || base}` : data.id || base)}`;
}

/** Strip Markdown/JSX down to readable prose for the full-text corpus. */
function toPlainMarkdown(body) {
    return (
        body
            // import/export lines from MDX
            .replace(/^\s*(import|export)\s.+$/gm, '')
            // <figure>…</figure> blocks (screenshots with empty captions)
            .replace(/<figure>[\s\S]*?<\/figure>/g, '')
            // remaining self-closing or paired JSX/HTML tags, keeping inner text
            .replace(/<\/?[A-Za-z][^>]*>/g, '')
            // image markup — the alt text alone is rarely meaningful here
            .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
            // admonition fences (:::note … :::) — keep the text, drop the markers
            .replace(/^:::\s*\w+.*$/gm, '')
            .replace(/^:::$/gm, '')
            // collapse runs of blank lines
            .replace(/\n{3,}/g, '\n\n')
            .trim()
    );
}

/** First meaningful sentence of a page, for the index summary. */
function firstSentence(body, limit = 200) {
    const prose = toPlainMarkdown(body)
        .split(/\n/)
        .map((l) => l.trim())
        // skip headings, list items, table rows, code fences
        .filter((l) => l && !/^[#>|`\-*\d]/.test(l))
        .join(' ');
    if (!prose) return '';

    const sentence = /^(.+?[.!?])(\s|$)/.exec(prose);
    let out = sentence ? sentence[1] : prose;
    if (out.length > limit) out = `${out.slice(0, limit - 1).trimEnd()}…`;
    // markdown emphasis and inline code add noise to a one-line summary
    return out.replace(/[*_`]/g, '').trim();
}

function sectionOf(relPath) {
    const rel = relPath.split('/');
    return rel.length > 1 ? rel[0] : 'root';
}

function labelFor(section) {
    const found = SECTION_LABELS.find(([key]) => key === section);
    if (found) return found[1];
    return section.charAt(0).toUpperCase() + section.slice(1).replace(/[-_]/g, ' ');
}

/** Paths of every Markdown file under a docs root, relative to it, with `/`. */
function relativeFiles(root) {
    return walk(root).map((file) => relative(root, file).split(sep).join('/'));
}

/** Where a locale's build lives, and the URL prefix its pages are served under. */
function localeTarget(locale) {
    const isDefault = locale === DEFAULT_LOCALE;
    return {
        dir: isDefault ? BUILD_DIR : resolve(BUILD_DIR, locale),
        baseUrl: isDefault ? SITE_URL : `${SITE_URL}/${locale}`
    };
}

/**
 * Every published page of one locale. A page is read from the locale's
 * translation when there is one and from the English source otherwise.
 */
function collectPages(locale) {
    const { dir: localeBuildDir, baseUrl } = localeTarget(locale);
    const localizedDir =
        locale === DEFAULT_LOCALE ? null : resolve(I18N_DIR, locale, 'docusaurus-plugin-content-docs', 'current');

    // Docusaurus also publishes a page that exists only in the locale folder,
    // so the list is the union of both trees, not just the English one.
    const relPaths = new Set(relativeFiles(DOCS_DIR));
    if (localizedDir) for (const rel of relativeFiles(localizedDir)) relPaths.add(rel);

    const pages = [];
    const skipped = { unlisted: 0, draft: 0, notBuilt: [] };

    for (const rel of [...relPaths].sort()) {
        const localized = localizedDir && resolve(localizedDir, rel);
        const file = localized && existsSync(localized) ? localized : resolve(DOCS_DIR, rel);
        const raw = readFileSync(file, 'utf8');
        const { data, body } = parseFrontmatter(raw);

        if (String(data.unlisted).toLowerCase() === 'true') {
            skipped.unlisted += 1;
            continue;
        }
        // A production build does not render drafts at all.
        if (String(data.draft).toLowerCase() === 'true') {
            skipped.draft += 1;
            continue;
        }

        const urlPath = toUrlPath(rel, data);
        const route = decodeURIComponent(urlPath).replace(/^\//, '');

        // The Markdown twin sits next to the page's HTML and every index links
        // to it, so a page the build did not render is left out rather than
        // advertised at a URL that does not exist.
        if (!existsSync(resolve(localeBuildDir, route, 'index.html'))) {
            skipped.notBuilt.push(rel);
            continue;
        }

        // `title: ""` is used on a few pages that render their own hero, so fall
        // through to the first H1, then sidebar_label, before the filename.
        const title =
            (data.title || '').trim() ||
            (/^#\s+(.+)$/m.exec(body)?.[1] ?? '').trim() ||
            (data.sidebar_label || '').trim() ||
            rel.replace(/\.mdx?$/, '');

        pages.push({
            title: title.replace(/^['"]|['"]$/g, ''),
            url: `${baseUrl}${urlPath}`,
            markdownUrl: `${baseUrl}${urlPath}.md`,
            markdownFile: resolve(localeBuildDir, `${route}.md`),
            summary: data.description || firstSentence(body),
            section: sectionOf(rel),
            body: toPlainMarkdown(body)
        });
    }

    return { pages, skipped };
}

/** One page as a standalone Markdown document. */
function toMarkdownTwin(page) {
    // The title is written as the H1 here, so a body that opens with its own
    // H1 would repeat it.
    const body = page.body.replace(/^#\s+.+\n+/, '');
    const head = [`# ${page.title}`, ''];
    if (page.summary) head.push(page.summary, '');
    head.push(`Source: ${page.url}`, '');
    return `${head.join('\n')}\n${body}\n`;
}

function writeLocale(locale) {
    const { dir: localeBuildDir, baseUrl } = localeTarget(locale);
    const { pages, skipped } = collectPages(locale);
    const isDefault = locale === DEFAULT_LOCALE;

    // Group by section, ordered per SECTION_LABELS then alphabetically.
    const order = SECTION_LABELS.map(([key]) => key);
    const sections = [...new Set(pages.map((p) => p.section))].sort((a, b) => {
        const ai = order.indexOf(a);
        const bi = order.indexOf(b);
        if (ai !== -1 && bi !== -1) return ai - bi;
        if (ai !== -1) return -1;
        if (bi !== -1) return 1;
        return a.localeCompare(b);
    });

    // --- llms.txt ---------------------------------------------------------
    const index = [
        `# ${SITE_NAME}${isDefault ? '' : ` (${locale})`}`,
        '',
        '> Product documentation for Skills Workflow, the operations platform for',
        '> agencies — covering day-to-day use (projects, jobs, estimates, timesheets,',
        '> expenses, contracts), platform configuration, the public API and SDK, and',
        '> every supported third-party integration.',
        '',
        `Full text of every page below, as a single file: ${baseUrl}/llms-full.txt`,
        ''
    ];

    if (!isDefault) {
        index.push(
            `This is the "${locale}" edition. A page that has not been translated yet is`,
            `listed with its English text. English index: ${SITE_URL}/llms.txt`,
            ''
        );
    }

    index.push(
        'Notes for retrieval:',
        '- Each link below returns the page as plain Markdown, without the site',
        '  navigation. Remove the `.md` suffix for the page a person should open;',
        '  that URL is stable and safe to cite, and each Markdown file names it on',
        '  its `Source:` line. Appending `.md` to any page URL works the same way.',
        '- Integration pages open with a plain-language product description and end',
        '  with a technical reference — quote the former to end users.',
        '- Content under /docs/to-review/ is unreviewed legacy material. It is excluded',
        '  from this index, the sitemap and site search, and should not be used.',
        ''
    );

    for (const section of sections) {
        const inSection = pages
            .filter((p) => p.section === section)
            .sort((a, b) => a.title.localeCompare(b.title));
        if (!inSection.length) continue;

        index.push(`## ${labelFor(section)}`, '');
        for (const page of inSection) {
            index.push(
                page.summary
                    ? `- [${page.title}](${page.markdownUrl}): ${page.summary}`
                    : `- [${page.title}](${page.markdownUrl})`
            );
        }
        index.push('');
    }

    // --- llms-full.txt ----------------------------------------------------
    const full = [
        `# ${SITE_NAME}${isDefault ? '' : ` (${locale})`} — Full Text`,
        '',
        `Source: ${baseUrl}`,
        `Generated: ${new Date().toISOString().slice(0, 10)}`,
        `Pages: ${pages.length}`,
        '',
        'Every page below is delimited by a `---` rule followed by its title and',
        'canonical URL. Unreviewed legacy content (/docs/to-review/) is excluded.',
        ''
    ];

    for (const section of sections) {
        const inSection = pages
            .filter((p) => p.section === section)
            .sort((a, b) => a.title.localeCompare(b.title));
        if (!inSection.length) continue;

        full.push('', `# ${labelFor(section)}`, '');
        for (const page of inSection) {
            full.push('---', '', `## ${page.title}`, '', `URL: ${page.url}`, '');
            if (page.summary) full.push(`Summary: ${page.summary}`, '');
            full.push(page.body, '');
        }
    }

    const indexOut = resolve(localeBuildDir, 'llms.txt');
    const fullOut = resolve(localeBuildDir, 'llms-full.txt');
    writeFileSync(indexOut, `${index.join('\n')}\n`, 'utf8');
    writeFileSync(fullOut, `${full.join('\n')}\n`, 'utf8');

    // --- Markdown twins ---------------------------------------------------
    for (const page of pages) {
        writeFileSync(page.markdownFile, toMarkdownTwin(page), 'utf8');
    }

    const kb = (p) => `${(statSync(p).size / 1024).toFixed(0)} KB`;
    const shown = (p) => relative(BUILD_DIR, p).split(sep).join('/');
    const tag = `[llms.txt] ${locale}:`;
    console.log(`${tag} ${pages.length} pages across ${sections.length} sections`);
    if (skipped.unlisted) console.log(`${tag} skipped ${skipped.unlisted} unlisted page(s)`);
    if (skipped.draft) console.log(`${tag} skipped ${skipped.draft} draft page(s)`);
    if (skipped.notBuilt.length) {
        console.warn(`${tag} left out ${skipped.notBuilt.length} page(s) with no built HTML at the expected URL:`);
        for (const rel of skipped.notBuilt) console.warn(`${tag}   ${rel}`);
    }
    console.log(`${tag} wrote ${shown(indexOut)} (${kb(indexOut)})`);
    console.log(`${tag} wrote ${shown(fullOut)} (${kb(fullOut)})`);
    console.log(`${tag} wrote ${pages.length} Markdown twins under ${shown(resolve(localeBuildDir, 'docs'))}/`);
}

// ---------------------------------------------------------------------------

function main() {
    if (!existsSync(DOCS_DIR)) {
        console.error(`[llms.txt] docs directory not found at ${DOCS_DIR}`);
        process.exit(1);
    }

    const built = LOCALES.filter((locale) => existsSync(resolve(localeTarget(locale).dir, 'docs')));
    if (!built.includes(DEFAULT_LOCALE)) {
        console.error(`[llms.txt] no built docs found in ${BUILD_DIR} — run \`docusaurus build\` first`);
        process.exit(1);
    }

    for (const locale of built) writeLocale(locale);
}

main();
