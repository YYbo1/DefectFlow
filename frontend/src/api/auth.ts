import client from './client';

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    username: string;
    realName: string;
    role: string;
    departmentId: number;
    departmentName: string;
  };
}

export function login(params: LoginParams) {
  return client.post<any, LoginResponse>('/auth/login', params);
}

export function customerLogin(params: LoginParams) {
  return client.post<any, LoginResponse>('/auth/customer/login', params);
}

export function logout() {
  return client.post('/auth/logout');
}

export function getCurrentUser() {
  return client.get('/auth/me');
}
