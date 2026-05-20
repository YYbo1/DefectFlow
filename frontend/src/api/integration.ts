import client from './client';

export interface IntegrationConfig {
  id: number;
  name: string;
  endpoint: string;
  apiKey: string;
  syncInterval: number;
  isActive: boolean;
  lastSyncAt?: string;
  lastSyncStatus?: string;
}

export function getIntegrationConfigs() {
  return client.get('/integration/configs');
}

export function createIntegrationConfig(data: Partial<IntegrationConfig>) {
  return client.post('/integration/configs', data);
}

export function updateIntegrationConfig(id: number, data: Partial<IntegrationConfig>) {
  return client.put(`/integration/configs/${id}`, data);
}

export function deleteIntegrationConfig(id: number) {
  return client.delete(`/integration/configs/${id}`);
}

export function testConnection(id: number) {
  return client.post(`/integration/configs/${id}/test`);
}

export function syncNow(id: number) {
  return client.post(`/integration/configs/${id}/sync`);
}

export function getSyncLogs(id: number, params?: { page?: number; pageSize?: number }) {
  return client.get(`/integration/configs/${id}/logs`, { params });
}
