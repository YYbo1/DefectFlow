const TOKEN_KEY = 'token'
const USER_INFO_KEY = 'userInfo'

export function setToken(token: string) {
  uni.setStorageSync(TOKEN_KEY, token)
}

export function getToken(): string {
  return uni.getStorageSync(TOKEN_KEY) || ''
}

export function removeToken() {
  uni.removeStorageSync(TOKEN_KEY)
}

export function setUserInfo(userInfo: any) {
  uni.setStorageSync(USER_INFO_KEY, JSON.stringify(userInfo))
}

export function getUserInfoFromStorage(): any {
  const data = uni.getStorageSync(USER_INFO_KEY)
  if (data) {
    try {
      return JSON.parse(data)
    } catch {
      return null
    }
  }
  return null
}

export function removeUserInfo() {
  uni.removeStorageSync(USER_INFO_KEY)
}

export function clearAll() {
  uni.clearStorageSync()
}
