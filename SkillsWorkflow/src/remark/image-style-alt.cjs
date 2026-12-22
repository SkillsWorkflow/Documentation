// In this repo the alt value of a Markdown image is a styling hook
// (`![img-box-shadow](/img/x.png)`), so every screenshot used to be announced
// by screen readers, and indexed by search engines, as "img-box-shadow".
//
// This plugin runs at build time and leaves the Markdown convention untouched:
//   - the style token moves to the image's class, where custom.css reads it;
//   - the alt text becomes the text of the <figcaption> that follows the image.
//
// The image and its caption are also wrapped in a <figure> (see toFigures).
//
// An image with no caption gets an empty alt: it is skipped by assistive
// technology, which is still better than a CSS selector read aloud.
// An alt that is not a style token (a real description) is left as written.

const STYLE_TOKEN = /^(img|small|img-[a-z0-9-]+)$/;

function textOf(node) {
  if (!node) return '';
  if (typeof node.value === 'string' && (node.type === 'text' || node.type === 'inlineCode')) {
    return node.value;
  }
  return (node.children || []).map(textOf).join('');
}

const isFigcaption = (node) =>
  node &&
  (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') &&
  node.name === 'figcaption';

/** The caption that belongs to the image at `index` in `parent`, if any. */
function captionFor(parent, index, grandparent, parentIndex) {
  for (let i = index + 1; i < parent.children.length; i += 1) {
    const sibling = parent.children[i];
    if (isFigcaption(sibling)) return textOf(sibling);
    if (sibling.type === 'text' && !sibling.value.trim()) continue;
    return '';
  }
  // Caption written as its own block, after a blank line.
  const next = grandparent && grandparent.children[parentIndex + 1];
  if (isFigcaption(next)) return textOf(next);
  if (next && next.type === 'paragraph' && isFigcaption(next.children[0])) {
    return textOf(next.children[0]);
  }
  return '';
}

const clean = (text) => text.replace(/\s+/g, ' ').trim();

function getAttr(node, name) {
  return (node.attributes || []).find((a) => a.type === 'mdxJsxAttribute' && a.name === name);
}

const isImage = (node) =>
  node.type === 'image' ||
  ((node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === 'img');

const isBlank = (node) => node.type === 'text' && !node.value.trim();

/**
 * `![...](x.png)` followed by `<figcaption>` on the next line parses as one
 * paragraph, which renders <p><img><figcaption></p>. A <figcaption> is not
 * allowed inside <p>: the browser closes the paragraph early, the server HTML
 * and the client render disagree, and React throws a hydration error on every
 * page that has a captioned image.
 *
 * Turn each image-plus-caption run into a real <figure>. Returns the nodes that
 * replace the paragraph, or null when the paragraph holds anything else.
 */
function toFigures(paragraph) {
  const kids = paragraph.children.filter((n) => !isBlank(n));
  if (!kids.some(isFigcaption)) return null;
  if (!kids.every((n) => isImage(n) || isFigcaption(n))) return null;

  const out = [];
  let group = [];
  for (const node of kids) {
    group.push(node);
    if (isFigcaption(node)) {
      if (group.length < 2) return null; // a caption with no image before it
      out.push({
        type: 'mdxJsxFlowElement',
        name: 'figure',
        attributes: [{ type: 'mdxJsxAttribute', name: 'className', value: 'sw-figure' }],
        children: group
      });
      group = [];
    }
  }
  if (group.length) out.push({ type: 'paragraph', children: group });
  return out;
}

module.exports = function imageStyleAlt() {
  return (tree) => {
    const walk = (node, parent, index, grandparent, parentIndex) => {
      if (node.type === 'image' && STYLE_TOKEN.test(node.alt || '')) {
        const token = node.alt;
        node.alt = clean(captionFor(parent, index, grandparent, parentIndex));
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), className: token };
      } else if (
        (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') &&
        node.name === 'img'
      ) {
        const alt = getAttr(node, 'alt');
        if (alt && typeof alt.value === 'string' && STYLE_TOKEN.test(alt.value) && !getAttr(node, 'className')) {
          const token = alt.value;
          alt.value = clean(captionFor(parent, index, grandparent, parentIndex));
          node.attributes.push({ type: 'mdxJsxAttribute', name: 'className', value: token });
        }
      }
      (node.children || []).forEach((child, i) => walk(child, node, i, parent, index));
    };
    walk(tree, null, 0, null, 0);

    // Second pass, once every alt has read its caption.
    const wrap = (node) => {
      if (!node.children) return;
      for (let i = node.children.length - 1; i >= 0; i -= 1) {
        const child = node.children[i];
        if (child.type === 'paragraph') {
          const figures = toFigures(child);
          if (!figures) continue;
          // Already inside a hand-written <figure>: drop the paragraph, keep
          // the image and caption as its direct children.
          const authored = node.type === 'mdxJsxFlowElement' && node.name === 'figure';
          const replacement = authored
            ? figures.flatMap((f) => (f.name === 'figure' ? f.children : [f]))
            : figures;
          node.children.splice(i, 1, ...replacement);
        } else {
          wrap(child);
        }
      }
    };
    wrap(tree);
  };
};
