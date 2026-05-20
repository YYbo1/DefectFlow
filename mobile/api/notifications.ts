import { get, post } from './request'

export interface NotificationItem {
  id: number
  title: string
  content: string
  type: string
  isRead: boolean
  ticketId?: number
  createdAt: string
}

export interface NotificationListParams {
  page: number
  pageSize: number
  isRead?: boolean
}

export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 获取通知列表 */
export function getNotificationList(params: NotificationListParams) {
  return get<PageResult<NotificationItem>>('/notifications', params)
}

/** 获取未读通知数 */
export function getUnreadCount() {
  return get<{ count: number }>('/notifications/unread-count')
}

/** 标记已读 */
export function markAsRead(id: number) {
  return post(`/notifications/${id}/read`)
}

/** 全部标记已读 */
export function markAllAsRead() {
  return post('/notifications/read-all')
}
