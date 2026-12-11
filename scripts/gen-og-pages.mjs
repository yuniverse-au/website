/*
 * Post-build step. Vite emits a single dist/index.html whose <head> meta
 * tags describe the Yuniverse home page. Social crawlers (Twitter, Discord,
 * Facebook) do not run JS, so every route would otherwise share that one
 * card. This script emits a static dist/remind.yu/index.html with its own
 * Open Graph / Twitter tags — GitHub Pages serves it directly at /remind.yu,
 * while the SPA bundle it loads still resolves the route client-side.
 *
 * It also produces dist/404.html (the GitHub Pages SPA fallback), which must
 * keep the home-page meta — so it is a copy of dist/index.html, minus the
 * home canonical (replaced by noindex).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const indexPath = resolve(dist, 'index.html');
const base = readFileSync(indexPath, 'utf8');

const REMIND_YU = {
  outDir: resolve(dist, 'remind.yu'),
  title: 'remind.yu',
  description:
    "it nags you. so you never forget. free, private, on-device — " +
    "no account, no servers, no internet permission.",
  // Trailing slash: GitHub Pages serves this folder at /remind.yu/ and
  // redirects /remind.yu there, so the slash form is the canonical URL.
  url: 'https://yuniverse.au/remind.yu/',
  image: 'https://yuniverse.au/images/remindyu/og-remind-yu.png',
  imageAlt: 'remind.yu — private by default. unignorable by design.',
};

function buildRemindYuHtml(html, m) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${m.title}</title>`)
    .replace(
      /<link rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${m.url}" />`
    )
    .replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${m.description}" />`
    )
    .replace(
      /<meta property="og:url"[^>]*>/,
      `<meta property="og:url" content="${m.url}" />`
    )
    .replace(
      /<meta property="og:title"[^>]*>/,
      `<meta property="og:title" content="${m.title}" />`
    )
    .replace(
      /<meta property="og:description"[^>]*>/,
      `<meta property="og:description" content="${m.description}" />`
    )
    .replace(
      /<meta property="og:image"[^>]*>/,
      `<meta property="og:image" content="${m.image}" />\n` +
        `    <meta property="og:image:width" content="2400" />\n` +
        `    <meta property="og:image:height" content="1260" />\n` +
        `    <meta property="og:image:alt" content="${m.imageAlt}" />`
    )
    .replace(
      /<meta property="twitter:url"[^>]*>/,
      `<meta property="twitter:url" content="${m.url}" />`
    )
    .replace(
      /<meta property="twitter:title"[^>]*>/,
      `<meta property="twitter:title" content="${m.title}" />`
    )
    .replace(
      /<meta property="twitter:description"[^>]*>/,
      `<meta property="twitter:description" content="${m.description}" />\n` +
        `    <meta property="twitter:image" content="${m.image}" />`
    );
}

mkdirSync(REMIND_YU.outDir, { recursive: true });
writeFileSync(
  resolve(REMIND_YU.outDir, 'index.html'),
  buildRemindYuHtml(base, REMIND_YU)
);

// Legal pages: emitted as real files so GitHub Pages serves them with
// HTTP 200 (store reviewers and crawlers) instead of via the 404 fallback.
const LEGAL_PAGES = [
  {
    path: 'remind.yu/privacy',
    title: 'Privacy Policy - remind.yu',
    description:
      'remind.yu stores reminders and settings on your device. ' +
      'No internet permission, no analytics: nothing is sent to us.',
  },
  {
    path: 'remind.yu/terms',
    title: 'Terms of Use - remind.yu',
    description: 'The terms of use for remind.yu, the on-device reminder app by Yuniverse Australia.',
  },
  {
    path: 'camcorder/privacy',
    title: 'Privacy Policy - Camcorder',
    description:
      'Camcorder keeps your tapes on your phone. No accounts, no servers, ' +
      'no analytics: nothing is sent to us.',
  },
];

for (const page of LEGAL_PAGES) {
  // Trailing slash: each page is a folder's index.html, which GitHub Pages
  // serves at the slash URL (the no-slash URL redirects there).
  const url = `https://yuniverse.au/${page.path}/`;
  const html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${page.description}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${page.title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${page.description}" />`)
    .replace(/<meta property="twitter:url"[^>]*>/, `<meta property="twitter:url" content="${url}" />`)
    .replace(/<meta property="twitter:title"[^>]*>/, `<meta property="twitter:title" content="${page.title}" />`)
    .replace(/<meta property="twitter:description"[^>]*>/, `<meta property="twitter:description" content="${page.description}" />`);

  const outDir = resolve(dist, ...page.path.split('/'));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'index.html'), html);
}

// The 404 fallback must not claim to be the home page to crawlers: drop the
// home canonical and mark it noindex. It is otherwise a copy of index.html.
writeFileSync(
  resolve(dist, '404.html'),
  base.replace(
    /<link rel="canonical"[^>]*>/,
    '<meta name="robots" content="noindex" />'
  )
);

console.log(
  'og pages: wrote dist/remind.yu/index.html, ' +
    LEGAL_PAGES.map((p) => `dist/${p.path}/index.html`).join(', ') +
    ' and dist/404.html'
);
