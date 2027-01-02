import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import explicitHeadingIds from './src/lib/explicit-heading-ids.mjs';
import rehypeOptimizeImages from './src/lib/rehype-optimize-images.mjs';
import { TAG_ALIASES } from './src/lib/tags.ts';

const excludedSitemapPaths = new Set(['/categories/', '/links/', '/search/']);

function includeInSitemap(pageUrl) {
  const { pathname } = new URL(pageUrl);
  if (excludedSitemapPaths.has(pathname)) return false;
  if (/\/page\/\d+\/$/u.test(pathname)) return false;
  if (/^\/archives\/\d{4}\/\d{2}\/$/u.test(pathname)) return false;
  return true;
}

export default defineConfig({
  site: 'https://leeweir.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: includeInSitemap })],
  redirects: Object.fromEntries(
    Object.entries(TAG_ALIASES).map(([alias, tag]) => [`/tags/${alias}/`, `/tags/${tag}/`]),
  ),
  markdown: {
    processor: unified({
      remarkPlugins: [explicitHeadingIds],
      rehypePlugins: [rehypeOptimizeImages],
      smartypants: false,
    }),
    shikiConfig: { theme: 'github-light' },
  },
});
