import client from './client';

export interface Notification {
  id: number;
  title: string;
  content: string;
  type: string;
  isRead: boolean;
  relatedTicketId?: number;
  createdAt: string;
}

export function getNotificationList(params?: { isRead?: boolean; page?: number; pageSize?: number }) {
  return client.get('/notifications', { params });
}

export function markAsRead(id: number) {
  return client.put(`/notifications/${id}/read`);
}

export function markAllAsRead() {
  return client.put('/notifications/read-all');
}

export function getUnreadCount() {
  return client.get<any, { count: number }>('/notifications/unread-count');
}
