import { marked } from 'marked'

export interface Post {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  readingMinutes: number
  html: string
  route?: string
  stats: { value: string; label: string }[]
}

// Every .md file in src/posts becomes a post. The file name is the URL slug:
// src/posts/my-first-post.md -> /blog/my-first-post
const files = import.meta.glob('../posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {} as Record<string, string>, body: raw }
  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, '')
    data[key] = value
  }
  return { data, body: match[2] }
}

export const POSTS: Post[] = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    const { data, body } = parseFrontmatter(raw)
    const words = body.trim().split(/\s+/).length
    return {
      slug,
      title: data.title ?? slug,
      date: data.date ?? '',
      summary: data.summary ?? '',
      tags: data.tags
        ? data.tags
            .replace(/^\[|\]$/g, '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      readingMinutes: Math.max(1, Math.round(words / 220)),
      html: marked.parse(body, { async: false }) as string,
      route: data.route,
      // stats: 1,050 km = Round trip | 3 = Days
      stats: data.stats
        ? data.stats.split('|').map((pair) => {
            const [value, label = ''] = pair.split('=').map((x) => x.trim())
            return { value, label }
          })
        : [],
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug)
}

export function formatDate(date: string) {
  if (!date) return ''
  return new Date(date + 'T00:00:00').toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
