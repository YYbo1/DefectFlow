import { get, post, put } from './request'

export interface TicketItem {
  id: string
  title: string
  description: string
  status: string
  priority: string
  type: string
  assignee: string
  assigneeAvatar: string
  creator: string
  creatorAvatar: string
  department: string
  createdAt: string
  updatedAt: string
  slaDeadline: string
  tags: string[]
  bagFiles: BagFile[]
}

export interface BagFile {
  id: string
  fileName: string
  fileSize: number
  uploadTime: string
  downloadUrl: string
}

export interface TicketDetail extends TicketItem {
  timeline: TimelineEvent[]
  comments: Comment[]
  recurrence?: RecurrenceInfo
}

export interface TimelineEvent {
  id: string
  action: string
  operator: string
  operatorAvatar: string
  content: string
  createdAt: string
}

export interface Comment {
  id: string
  author: string
  authorAvatar: string
  content: string
  createdAt: string
}

export interface RecurrenceInfo {
  isRecurrent: boolean
  relatedTickets: { id: string; title: string }[]
  message: string
}

export interface TicketListParams {
  page: number
  pageSize: number
  status?: string
  priority?: string
  keyword?: string
  assignee?: string
  type?: string
}

export interface PageResult<T> {
  items: T[]
  total: number
  page: number
  page_size: number
}

export interface CreateTicketParams {
  title: string
  description: string
  priority: string
  type: string
  assigneeId?: string
  tags?: string[]
}

/** 获取工单列表 */
export function getTicketList(params: TicketListParams) {
  return get<PageResult<TicketItem>>('/tickets', params)
}

/** 获取我的工单 */
export function getMyTickets(params: TicketListParams) {
  return get<PageResult<TicketItem>>('/tickets/mine', params)
}

/** 获取工单详情 */
export function getTicketDetail(id: string) {
  return get<TicketDetail>(`/tickets/${id}`)
}

/** 创建工单 */
export function createTicket(data: CreateTicketParams) {
  return post<TicketItem>('/tickets', data, { showLoading: true })
}

/** 更新工单状态 */
export function updateTicketStatus(id: string, status: string, comment?: string) {
  return put(`/tickets/${id}/status`, { status, comment }, { showLoading: true })
}

/** 添加评论 */
export function addComment(id: string, content: string) {
  return post(`/tickets/${id}/comments`, { content })
}

/** 检测复发 */
export function checkRecurrence(data: { title: string; description: string }) {
  return post<RecurrenceInfo>('/tickets/check-recurrence', data)
}

/** 获取看板数据 */
export function getKanbanData() {
  return get<Record<string, TicketItem[]>>('/tickets/kanban')
}

/** 下载 bag 包文件 */
export function downloadBagFile(ticketId: string, fileId: string) {
  return get<{ downloadUrl: string }>(`/tickets/${ticketId}/bags/${fileId}/download`)
}
