import { post, get } from './request'

export interface LoginParams {
  username: string
  password: string
  userType: 'internal' | 'external'
}

export interface UserInfo {
  id: number
  username: string
  realName: string
  avatar: string
  role: string
  department: string
  email: string
  phone: string
  userType: 'internal' | 'external'
}

export interface LoginResult {
  token: string
  userInfo: UserInfo
}

/** 登录 */
export function login(data: LoginParams) {
  return post<LoginResult>('/auth/login', data, { showLoading: true })
}

/** 获取当前用户信息 */
export function getUserInfo() {
  return get<UserInfo>('/auth/userinfo')
}

/** 退出登录 */
export function logout() {
  return post('/auth/logout')
}

/** 修改密码 */
export function changePassword(data: { oldPassword: string; newPassword: string }) {
  return post('/auth/change-password', data, { showLoading: true })
}
