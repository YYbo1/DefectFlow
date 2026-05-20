import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login as loginApi, getUserInfo as getUserInfoApi, logout as logoutApi } from '@/api/auth'
import type { UserInfo, LoginParams } from '@/api/auth'
import { setToken, getToken, removeToken, setUserInfo, getUserInfoFromStorage, removeUserInfo } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>('')
  const userInfo = ref<UserInfo | null>(null)
  const isLoggedIn = ref(false)

  /** 从本地存储恢复状态 */
  function loadFromStorage() {
    const savedToken = getToken()
    const savedUser = getUserInfoFromStorage()
    if (savedToken) {
      token.value = savedToken
      isLoggedIn.value = true
    }
    if (savedUser) {
      userInfo.value = savedUser
    }
  }

  /** 登录 */
  async function login(params: LoginParams) {
    const res = await loginApi(params)
    token.value = res.data.token
    userInfo.value = res.data.userInfo
    isLoggedIn.value = true
    setToken(res.data.token)
    setUserInfo(res.data.userInfo)
    return res
  }

  /** 获取用户信息 */
  async function fetchUserInfo() {
    const res = await getUserInfoApi()
    userInfo.value = res.data
    setUserInfo(res.data)
    return res.data
  }

  /** 退出登录 */
  async function logout() {
    try {
      await logoutApi()
    } catch (e) {
      // 退出即使失败也要清理本地状态
    }
    token.value = ''
    userInfo.value = null
    isLoggedIn.value = false
    removeToken()
    removeUserInfo()
    uni.reLaunch({ url: '/pages/login/index' })
  }

  return {
    token,
    userInfo,
    isLoggedIn,
    loadFromStorage,
    login,
    fetchUserInfo,
    logout
  }
})
