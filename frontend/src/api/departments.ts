import client from './client';

export interface Department {
  id: number;
  name: string;
  description: string;
  leaderId: number;
  leaderName: string;
  memberCount: number;
  createdAt: string;
}

export function getDepartmentList() {
  return client.get('/departments');
}

export function getDepartmentDetail(id: number) {
  return client.get<any, Department>(`/departments/${id}`);
}

export function createDepartment(data: Partial<Department>) {
  return client.post('/departments', data);
}

export function updateDepartment(id: number, data: Partial<Department>) {
  return client.put(`/departments/${id}`, data);
}

export function deleteDepartment(id: number) {
  return client.delete(`/departments/${id}`);
}

export function getDepartmentMembers(id: number) {
  return client.get(`/departments/${id}/members`);
}
