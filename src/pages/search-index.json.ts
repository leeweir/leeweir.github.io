import { formatDate, getPosts, postUrl } from '../lib/posts';
import { tagLabel } from '../lib/tags';

function toPlainText(markdown: string): string {
  return markdown
    .replace(/^```[^\n]*$/gm, ' ')
    .replace(/\{#[^\s{}]+\}/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, ' $1 ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[`*_~>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function GET() {
  const posts = await getPosts();
  return Response.json(posts.map((post) => ({
    title: post.data.title,
    date: formatDate(post.data.date),
    description: post.data.description,
    tags: [...new Set(post.data.tags.flatMap((tag) => [tag, tagLabel(tag)]))],
    url: postUrl(post),
    content: toPlainText(post.body ?? ''),
  })));
}
