import client from './client';

export interface User {
  id: number;
  username: string;
  realName: string;
  email: string;
  phone: string;
  role: string;
  departmentId: number;
  departmentName: string;
  isActive: boolean;
  createdAt: string;
}

export function getUserList(params?: { role?: string; departmentId?: number; keyword?: string }) {
  return client.get('/users', { params });
}

export function getUserDetail(id: number) {
  return client.get<any, User>(`/users/${id}`);
}

export function createUser(data: Partial<User> & { password: string }) {
  return client.post('/users', data);
}

export function updateUser(id: number, data: Partial<User>) {
  return client.put(`/users/${id}`, data);
}

export function deleteUser(id: number) {
  return client.delete(`/users/${id}`);
}

export function resetPassword(id: number, password: string) {
  return client.put(`/users/${id}/password`, { password });
}
