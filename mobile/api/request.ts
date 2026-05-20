import { getToken } from '@/utils/storage'

const BASE_URL = '/api/v1'

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: Record<string, any>
  header?: Record<string, string>
  showLoading?: boolean
  showError?: boolean
}

interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

function request<T = any>(options: RequestOptions): Promise<ApiResponse<T>> {
  const {
    url,
    method = 'GET',
    data,
    header = {},
    showLoading = false,
    showError = true
  } = options

  const token = getToken()
  if (token) {
    header['Authorization'] = `Bearer ${token}`
  }
  header['Content-Type'] = header['Content-Type'] || 'application/json'

  if (showLoading) {
    uni.showLoading({ title: '加载中...', mask: true })
  }

  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header,
      timeout: 30000,
      success: (res) => {
        if (showLoading) uni.hideLoading()
        const statusCode = res.statusCode
        const result = res.data as ApiResponse<T>

        if (statusCode === 200 && result.code === 0) {
          resolve(result)
        } else if (statusCode === 401) {
          uni.removeStorageSync('token')
          uni.removeStorageSync('userInfo')
          uni.reLaunch({ url: '/pages/login/index' })
          reject(new Error('登录已过期，请重新登录'))
        } else {
          const errMsg = result.message || '请求失败'
          if (showError) {
            uni.showToast({ title: errMsg, icon: 'none', duration: 2000 })
          }
          reject(new Error(errMsg))
        }
      },
      fail: (err) => {
        if (showLoading) uni.hideLoading()
        const errMsg = '网络异常，请稍后重试'
        if (showError) {
          uni.showToast({ title: errMsg, icon: 'none', duration: 2000 })
        }
        reject(new Error(errMsg))
      }
    })
  })
}

export function get<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'GET', data, ...options })
}

export function post<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'POST', data, ...options })
}

export function put<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'PUT', data, ...options })
}

export function del<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'DELETE', data, ...options })
}

export default request
