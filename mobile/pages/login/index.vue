<template>
  <view class="login-page">
    <view class="login-header">
      <view class="logo-area">
        <text class="logo-text">工单管理平台</text>
        <text class="logo-sub">Ticket Management System</text>
      </view>
    </view>

    <view class="login-body">
      <!-- 用户类型切换 -->
      <view class="user-type-switch">
        <view
          class="type-item"
          :class="{ active: userType === 'internal' }"
          @click="userType = 'internal'"
        >
          <text class="type-text">内部员工</text>
        </view>
        <view
          class="type-item"
          :class="{ active: userType === 'external' }"
          @click="userType = 'external'"
        >
          <text class="type-text">外部客户</text>
        </view>
      </view>

      <!-- 登录表单 -->
      <view class="form-group">
        <view class="input-item">
          <text class="input-label">账号</text>
          <input
            class="input-field"
            v-model="username"
            placeholder="请输入账号"
            type="text"
          />
        </view>
        <view class="input-item">
          <text class="input-label">密码</text>
          <input
            class="input-field"
            v-model="password"
            placeholder="请输入密码"
            type="password"
          />
        </view>
      </view>

      <view class="login-btn" :class="{ disabled: !canSubmit }" @click="handleLogin">
        <text class="btn-text">{{ loading ? '登录中...' : '登 录' }}</text>
      </view>
    </view>

    <view class="login-footer">
      <text class="footer-text">© 2026 工单管理平台</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/store/user'

const userStore = useUserStore()
const username = ref('')
const password = ref('')
const userType = ref<'internal' | 'external'>('internal')
const loading = ref(false)

const canSubmit = computed(() => username.value.trim() && password.value.trim() && !loading.value)

async function handleLogin() {
  if (!canSubmit.value) return
  loading.value = true
  try {
    await userStore.login({
      username: username.value.trim(),
      password: password.value,
      userType: userType.value
    })
    uni.switchTab({ url: '/pages/index/index' })
  } catch (e: any) {
    uni.showToast({ title: e.message || '登录失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #e6f0ff 0%, #f5f6fa 40%);
  display: flex;
  flex-direction: column;
  padding: 0 48rpx;
}

.login-header {
  padding-top: 200rpx;
  padding-bottom: 80rpx;
  text-align: center;

  .logo-text {
    font-size: 52rpx;
    font-weight: 700;
    color: #1890ff;
    display: block;
  }

  .logo-sub {
    font-size: 24rpx;
    color: #999999;
    margin-top: 12rpx;
    display: block;
  }
}

.login-body {
  flex: 1;
}

.user-type-switch {
  display: flex;
  background: #f0f0f0;
  border-radius: 12rpx;
  padding: 6rpx;
  margin-bottom: 48rpx;

  .type-item {
    flex: 1;
    text-align: center;
    padding: 20rpx 0;
    border-radius: 10rpx;
    transition: all 0.2s;

    &.active {
      background: #ffffff;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    }

    .type-text {
      font-size: 28rpx;
      color: #666666;
    }

    &.active .type-text {
      color: #1890ff;
      font-weight: 600;
    }
  }
}

.form-group {
  margin-bottom: 48rpx;
}

.input-item {
  margin-bottom: 32rpx;

  .input-label {
    font-size: 26rpx;
    color: #333333;
    font-weight: 500;
    margin-bottom: 12rpx;
    display: block;
  }

  .input-field {
    width: 100%;
    height: 88rpx;
    background: #ffffff;
    border: 2rpx solid #e8e8e8;
    border-radius: 12rpx;
    padding: 0 24rpx;
    font-size: 28rpx;
    box-sizing: border-box;
  }
}

.login-btn {
  width: 100%;
  height: 88rpx;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &:active {
    opacity: 0.85;
  }

  &.disabled {
    opacity: 0.5;
  }

  .btn-text {
    font-size: 32rpx;
    color: #ffffff;
    font-weight: 600;
  }
}

.login-footer {
  padding: 48rpx 0;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom));
  text-align: center;

  .footer-text {
    font-size: 22rpx;
    color: #cccccc;
  }
}
</style>
