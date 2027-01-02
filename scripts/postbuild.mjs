import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const SITE_URL = 'https://liangjichen.traesite.cn'
const SITE_NAME = '陈良骥 · Liangji Chen'
const SITE_DESC = '陈良骥（Liangji Chen）的个人网站：个人介绍、常用工具箱、技术博客与生活记录。'

// SPA 兜底页
copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'))

const posts = JSON.parse(
  readFileSync('public/static-content/blog/posts.json', 'utf8')
).sort((a, b) => b.date.localeCompare(a.date))

const escapeXml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

const latestDate = posts[0]?.date || new Date().toISOString().slice(0, 10)

// sitemap.xml：Hash 路由暂按完整地址列出，后续迁移 History 路由后可改为静态路径
const staticPages = [
  { loc: `${SITE_URL}/`, priority: '1.0' },
  { loc: `${SITE_URL}/#/about`, priority: '0.8' },
  { loc: `${SITE_URL}/#/toolbox`, priority: '0.8' },
  { loc: `${SITE_URL}/#/toolbox/resources`, priority: '0.7' },
  { loc: `${SITE_URL}/#/blog`, priority: '0.9' },
  { loc: `${SITE_URL}/#/life`, priority: '0.7' },
  { loc: `${SITE_URL}/interactive/scrum-pigs-and-chickens.html`, priority: '0.8' },
  { loc: `${SITE_URL}/interactive/canteen-ordering-story.html`, priority: '0.8' }
]

const urlEntries = [
  ...staticPages.map(
    (page) =>
      `  <url>\n    <loc>${escapeXml(page.loc)}</loc>\n    <lastmod>${latestDate}</lastmod>\n    <priority>${page.priority}</priority>\n  </url>`
  ),
  ...posts.map(
    (post) =>
      `  <url>\n    <loc>${escapeXml(`${SITE_URL}/#/blog/${post.slug}`)}</loc>\n    <lastmod>${post.date}</lastmod>\n    <priority>0.7</priority>\n  </url>`
  )
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries.join('\n')}\n</urlset>\n`
writeFileSync(join(DIST, 'sitemap.xml'), sitemap)

// RSS 2.0
const rssItems = posts
  .map((post) => {
    const link = `${SITE_URL}/#/blog/${post.slug}`
    const pubDate = new Date(`${post.date}T00:00:00+08:00`).toUTCString()
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${escapeXml(link)}</link>`,
      `      <guid isPermaLink="false">${escapeXml(link)}</guid>`,
      `      <pubDate>${pubDate}</pubDate>`,
      `      <description>${escapeXml(post.summary)}</description>`,
      '    </item>'
    ].join('\n')
  })
  .join('\n')

const rss = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>${escapeXml(SITE_NAME + ' · 博客')}</title>\n    <link>${SITE_URL}/#/blog</link>\n    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />\n    <description>${escapeXml(SITE_DESC)}</description>\n    <language>zh-CN</language>\n    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n${rssItems}\n  </channel>\n</rss>\n`
writeFileSync(join(DIST, 'feed.xml'), rss)

console.log(`postbuild: 404.html, sitemap.xml, feed.xml (${posts.length} posts)`)
