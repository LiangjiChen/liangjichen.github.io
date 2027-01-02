const formatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
})

// 按本地日期解析 YYYY-MM-DD，避免 new Date('YYYY-MM-DD') 按 UTC 解析导致西半球显示前一天
export function formatDate(value) {
  const parts = String(value).split('-').map(Number)
  if (parts.length !== 3 || parts.some((part) => !Number.isInteger(part))) {
    return value
  }
  const [year, month, day] = parts
  return formatter.format(new Date(year, month - 1, day))
}
