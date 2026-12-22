import React from 'react';
import Metadata from '@theme-original/DocItem/Metadata';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDoc } from '@docusaurus/plugin-content-docs/client';

/**
 * Adds two things to the <head> of every docs page, for search engines and
 * AI assistants:
 *
 * - a schema.org `TechArticle`, so a crawler reads the title, summary and
 *   language as data instead of inferring them from the layout. Docusaurus
 *   already emits the `BreadcrumbList` for pages that sit in the sidebar
 *   (see DocBreadcrumbs), so that one is not repeated here.
 * - a link to the page's Markdown twin, written after the build by
 *   scripts/generate-llms-txt.mjs.
 *
 * Everything is derived from the doc metadata, which is identical on the
 * server and in the browser. There is no date: the site does not record one.
 */
export default function MetadataWrapper(props) {
  const { metadata } = useDoc();
  const { siteConfig, i18n } = useDocusaurusContext();

  // `permalink` already carries the base URL and the locale prefix, so this is
  // the same address as the page's canonical link.
  const url = `${siteConfig.url}${metadata.permalink}`;
  const siteUrl = `${siteConfig.url}${siteConfig.baseUrl}`;

  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: metadata.title,
    description: metadata.description,
    inLanguage: i18n.localeConfigs[i18n.currentLocale]?.htmlLang ?? i18n.currentLocale,
    url,
    mainEntityOfPage: url,
    isPartOf: { '@type': 'WebSite', name: siteConfig.title, url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Skills Workflow' },
  };

  // The generator writes no twin for unlisted pages or for `to-review`, so
  // those must not advertise one.
  const hasMarkdownTwin = !metadata.unlisted && !metadata.permalink.includes('/to-review/');
  // A category index page has a permalink that ends in a slash; its twin is
  // the sibling file, `…/workflows.md`, not `…/workflows/.md`.
  const markdownUrl = `${url.replace(/\/$/, '')}.md`;

  return (
    <>
      <Metadata {...props} />
      <Head>
        <script type="application/ld+json">{JSON.stringify(article)}</script>
        {hasMarkdownTwin && <link rel="alternate" type="text/markdown" href={markdownUrl} />}
      </Head>
    </>
  );
}
