import client from './client';

export interface Version {
  id: number;
  name: string;
  description: string;
  status: string;
  plannedDate: string;
  releaseDate?: string;
  ticketCount: number;
  resolvedCount: number;
  createdAt: string;
}

export function getVersionList(params?: { status?: string }) {
  return client.get('/versions', { params });
}

export function getVersionDetail(id: number) {
  return client.get<any, Version>(`/versions/${id}`);
}

export function createVersion(data: Partial<Version>) {
  return client.post('/versions', data);
}

export function updateVersion(id: number, data: Partial<Version>) {
  return client.put(`/versions/${id}`, data);
}

export function deleteVersion(id: number) {
  return client.delete(`/versions/${id}`);
}
