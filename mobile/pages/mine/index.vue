<template>
  <view class="page-container">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <image
        class="user-avatar"
        :src="userStore.userInfo?.avatar || '/static/default-avatar.png'"
        mode="aspectFill"
      />
      <view class="user-detail">
        <text class="user-name">{{ userStore.userInfo?.realName || '未登录' }}</text>
        <text class="user-role">{{ userStore.userInfo?.role || '' }} · {{ userStore.userInfo?.department || '' }}</text>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-card">
      <view class="menu-item" @click="navigateTo('/pages/kanban/index')">
        <text class="menu-icon">📊</text>
        <text class="menu-text">看板视图</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="navigateTo('/pages/notifications/index')">
        <text class="menu-icon">🔔</text>
        <text class="menu-text">通知中心</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <view class="menu-card">
      <view class="menu-item" @click="handleChangePassword">
        <text class="menu-icon">🔑</text>
        <text class="menu-text">修改密码</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="handleAbout">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>

    <!-- 退出登录 -->
    <view class="logout-area">
      <view class="logout-btn" @click="handleLogout">
        <text class="logout-text">退出登录</text>
      </view>
    </view>

    <view class="version-info">
      <text class="version-text">版本 1.0.0</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/user'

const userStore = useUserStore()

function navigateTo(url: string) {
  uni.navigateTo({ url })
}

function handleChangePassword() {
  uni.showToast({ title: '功能开发中', icon: 'none' })
}

function handleAbout() {
  uni.showModal({
    title: '关于',
    content: '工单管理平台 v1.0.0\n高效的工单处理与跟踪工具',
    showCancel: false
  })
}

function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 24rpx;
  min-height: 100vh;
  background: #f5f6fa;
}

.user-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 20rpx;
  padding: 36rpx 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);

  .user-avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    margin-right: 28rpx;
    background: #e8e8e8;
  }

  .user-detail {
    flex: 1;
  }

  .user-name {
    font-size: 36rpx;
    font-weight: 700;
    color: #333333;
    display: block;
  }

  .user-role {
    font-size: 24rpx;
    color: #999999;
    margin-top: 8rpx;
    display: block;
  }
}

.menu-card {
  background: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 24rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }

  &:active {
    background: #f9f9f9;
  }

  .menu-icon {
    font-size: 36rpx;
    margin-right: 20rpx;
  }

  .menu-text {
    flex: 1;
    font-size: 28rpx;
    color: #333333;
  }

  .menu-arrow {
    font-size: 36rpx;
    color: #cccccc;
  }
}

.logout-area {
  margin-top: 48rpx;
}

.logout-btn {
  width: 100%;
  height: 88rpx;
  background: #ffffff;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2rpx solid #ff4d4f;

  &:active {
    background: #fff1f0;
  }

  .logout-text {
    font-size: 30rpx;
    color: #ff4d4f;
    font-weight: 500;
  }
}

.version-info {
  text-align: center;
  padding: 48rpx 0;

  .version-text {
    font-size: 22rpx;
    color: #cccccc;
  }
}
</style>
