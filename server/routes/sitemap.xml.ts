import { blogs } from '~/mock/blog'
import { projects } from '~/data/site'

// Static pages, one entry per project, then one per blog post.
const pages = ['/', '/work', '/about', '/blog', '/contact']

type Entry = { loc: string; lastmod?: string; images?: string[] }

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export default defineEventHandler((event) => {
  const origin = siteOrigin(event)
  // Dates are written in Cambodia time, so a post dated 26 Nov stays 26 Nov.
  const day = (d: Date) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Phnom_Penh' })
  const latest = blogs.reduce((max, b) => (new Date(b.createdAt) > max ? new Date(b.createdAt) : max), new Date(0))
  const hasPosts = blogs.length > 0

  // Newest post first, each with its cover so image search can pick it up.
  const posts = [...blogs].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))

  const urls: Entry[] = [
    ...pages.map((path) => ({
      loc: origin + path,
      lastmod: (path === '/blog' || path === '/') && hasPosts ? day(latest) : undefined,
    })),
    ...projects.map((p) => ({
      loc: `${origin}/projects/${p.slug}`,
      images: [origin + p.share.src, origin + p.image.src],
    })),
    ...posts.map((b) => ({
      loc: `${origin}/blog/${b.id}`,
      lastmod: day(b.createdAt),
      images: b.cover ? [origin + b.cover] : [],
    })),
  ]

  const body = urls
    .map((u) => {
      const parts = [`<loc>${esc(u.loc)}</loc>`]
      if (u.lastmod) parts.push(`<lastmod>${u.lastmod}</lastmod>`)
      for (const img of u.images ?? []) {
        parts.push(`<image:image><image:loc>${esc(img)}</image:loc></image:image>`)
      }
      return `  <url>${parts.join('')}</url>`
    })
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
    + ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    + `${body}\n</urlset>\n`
  )
})
