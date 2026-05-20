import client from './client';

export interface SLAConfig {
  id: number;
  name: string;
  priority: string;
  responseTimeMinutes: number;
  resolveTimeMinutes: number;
  escalationRules: string;
  isActive: boolean;
}

export interface SLAStats {
  total: number;
  achieved: number;
  breached: number;
  achievementRate: number;
  avgResponseTime: number;
  avgResolveTime: number;
}

export function getSLAConfigs() {
  return client.get('/sla/configs');
}

export function createSLAConfig(data: Partial<SLAConfig>) {
  return client.post('/sla/configs', data);
}

export function updateSLAConfig(id: number, data: Partial<SLAConfig>) {
  return client.put(`/sla/configs/${id}`, data);
}

export function deleteSLAConfig(id: number) {
  return client.delete(`/sla/configs/${id}`);
}

export function getSLAStats(params?: { startDate?: string; endDate?: string; departmentId?: number }) {
  return client.get<any, SLAStats>('/sla/stats', { params });
}

export function getSLADashboard() {
  return client.get('/sla/dashboard');
}
