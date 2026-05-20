import client from './client';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  type: string;
  source: string;
  assigneeId: number;
  assigneeName: string;
  creatorId: number;
  creatorName: string;
  departmentId: number;
  departmentName: string;
  versionId?: number;
  versionName?: string;
  slaDeadline?: string;
  isRecurrence: boolean;
  parentTicketId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface TicketListParams {
  page?: number;
  pageSize?: number;
  status?: string;
  priority?: string;
  assigneeId?: number;
  departmentId?: number;
  keyword?: string;
  startDate?: string;
  endDate?: string;
}

export interface TicketCreateParams {
  title: string;
  description: string;
  priority: string;
  type: string;
  source: string;
  assigneeId?: number;
  departmentId: number;
  versionId?: number;
  bagFiles?: string[];
}

export function getTicketList(params: TicketListParams) {
  return client.get('/tickets', { params });
}

export function getTicketDetail(id: number) {
  return client.get<any, Ticket>(`/tickets/${id}`);
}

export function createTicket(data: TicketCreateParams) {
  return client.post('/tickets', data);
}

export function updateTicket(id: number, data: Partial<TicketCreateParams>) {
  return client.put(`/tickets/${id}`, data);
}

export function updateTicketStatus(id: number, status: string, comment?: string) {
  return client.put(`/tickets/${id}/status`, { status, comment });
}

export function getTicketTimeline(id: number) {
  return client.get(`/tickets/${id}/timeline`);
}

export function getTicketComments(id: number) {
  return client.get(`/tickets/${id}/comments`);
}

export function addTicketComment(id: number, content: string) {
  return client.post(`/tickets/${id}/comments`, { content });
}

export function getMyTickets(params: TicketListParams) {
  return client.get('/tickets/mine', { params });
}

export function checkRecurrence(title: string, description: string) {
  return client.post('/tickets/check-recurrence', { title, description });
}

export function getKanbanData(departmentId?: number) {
  return client.get('/tickets/kanban', { params: { departmentId } });
}
