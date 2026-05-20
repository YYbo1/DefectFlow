/**
 * 格式化日期时间
 */
export function formatDateTime(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const min = String(date.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d} ${h}:${min}`
}

/**
 * 格式化相对时间
 */
export function formatRelativeTime(dateStr: string): string {
  if (!dateStr) return ''
  const now = Date.now()
  const target = new Date(dateStr).getTime()
  const diff = now - target
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 30) return `${days}天前`
  return formatDateTime(dateStr)
}

/**
 * 格式化 SLA 倒计时
 */
export function formatSlaCountdown(deadline: string): { text: string; isOverdue: boolean; isUrgent: boolean } {
  if (!deadline) return { text: '无SLA', isOverdue: false, isUrgent: false }
  const now = Date.now()
  const target = new Date(deadline).getTime()
  const diff = target - now

  if (diff <= 0) {
    const overHours = Math.floor(Math.abs(diff) / 3600000)
    return { text: `已超时 ${overHours}小时`, isOverdue: true, isUrgent: true }
  }

  const hours = Math.floor(diff / 3600000)
  const minutes = Math.floor((diff % 3600000) / 60000)

  if (hours < 2) {
    return { text: `剩余 ${hours}时${minutes}分`, isOverdue: false, isUrgent: true }
  }

  if (hours < 24) {
    return { text: `剩余 ${hours}小时`, isOverdue: false, isUrgent: false }
  }

  const days = Math.floor(hours / 24)
  return { text: `剩余 ${days}天`, isOverdue: false, isUrgent: false }
}

/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const k = 1024
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return (bytes / Math.pow(k, i)).toFixed(1) + ' ' + units[i]
}
