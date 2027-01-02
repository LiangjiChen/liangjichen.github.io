const SITE_NAME = '陈良骥'
const DEFAULT_DESCRIPTION =
  '陈良骥（Liangji Chen）的个人网站：个人介绍、常用工具箱、技术博客与生活记录。'

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function setPageMeta(title, description) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Liangji Chen`
  const desc = description || DEFAULT_DESCRIPTION
  document.title = fullTitle
  upsertMeta('name', 'description', desc)
  upsertMeta('property', 'og:title', fullTitle)
  upsertMeta('property', 'og:description', desc)
  upsertMeta('name', 'twitter:title', fullTitle)
  upsertMeta('name', 'twitter:description', desc)
}
