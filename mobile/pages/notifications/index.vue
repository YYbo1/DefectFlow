<template>
  <view class="page-container">
    <!-- 切换 Tab -->
    <view class="tab-bar">
      <view
        class="tab-item"
        :class="{ active: currentTab === 'unread' }"
        @click="switchTab('unread')"
      >
        <text class="tab-text">未读</text>
        <view class="tab-badge" v-if="unreadCount > 0">
          <text class="badge-text">{{ unreadCount > 99 ? '99+' : unreadCount }}</text>
        </view>
      </view>
      <view
        class="tab-item"
        :class="{ active: currentTab === 'read' }"
        @click="switchTab('read')"
      >
        <text class="tab-text">已读</text>
      </view>
      <view class="tab-action" @click="handleMarkAllRead" v-if="currentTab === 'unread' && unreadCount > 0">
        <text class="action-text">全部已读</text>
      </view>
    </view>

    <!-- 通知列表 -->
    <view class="notification-list" v-if="notifications.length > 0">
      <view
        class="notification-item"
        :class="{ unread: !item.isRead }"
        v-for="item in notifications"
        :key="item.id"
        @click="handleItemClick(item)"
      >
        <view class="noti-icon" :class="getIconClass(item.type)">
          <text class="icon-text">{{ getIconText(item.type) }}</text>
        </view>
        <view class="noti-body">
          <text class="noti-title">{{ item.title }}</text>
          <text class="noti-content">{{ item.content }}</text>
          <text class="noti-time">{{ formatRelativeTime(item.createdAt) }}</text>
        </view>
        <view class="unread-dot" v-if="!item.isRead"></view>
      </view>
    </view>

    <view class="empty-state" v-else-if="!loading">
      <text class="empty-text">{{ currentTab === 'unread' ? '没有未读通知' : '没有已读通知' }}</text>
    </view>

    <view class="loading-more" v-if="loading">
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { getNotificationList, getUnreadCount, markAsRead, markAllAsRead } from '@/api/notifications'
import type { NotificationItem } from '@/api/notifications'
import { formatRelativeTime } from '@/utils/format'

const currentTab = ref<'unread' | 'read'>('unread')
const notifications = ref<NotificationItem[]>([])
const loading = ref(false)
const page = ref(1)
const hasMore = ref(true)
const unreadCount = ref(0)

onShow(() => {
  loadData(1)
  loadUnreadCount()
})

onPullDownRefresh(async () => {
  await loadData(1)
  uni.stopPullDownRefresh()
})

onReachBottom(() => {
  if (hasMore.value && !loading.value) {
    loadData(page.value + 1)
  }
})

async function loadData(p = 1) {
  loading.value = true
  try {
    const res = await getNotificationList({
      page: p,
      pageSize: 20,
      isRead: currentTab.value === 'read'
    })
    if (p === 1) {
      notifications.value = res.data.list
    } else {
      notifications.value.push(...res.data.list)
    }
    page.value = p
    hasMore.value = notifications.value.length < res.data.total
  } finally {
    loading.value = false
  }
}

async function loadUnreadCount() {
  try {
    const res = await getUnreadCount()
    unreadCount.value = res.data.count
  } catch {}
}

function switchTab(tab: 'unread' | 'read') {
  if (currentTab.value === tab) return
  currentTab.value = tab
  notifications.value = []
  loadData(1)
}

async function handleItemClick(item: NotificationItem) {
  if (!item.isRead) {
    try {
      await markAsRead(item.id)
      item.isRead = true
      unreadCount.value = Math.max(0, unreadCount.value - 1)
    } catch {}
  }
  if (item.ticketId) {
    uni.navigateTo({ url: `/pages/tickets/detail?id=${item.ticketId}` })
  }
}

async function handleMarkAllRead() {
  try {
    await markAllAsRead()
    notifications.value.forEach(n => (n.isRead = true))
    unreadCount.value = 0
    uni.showToast({ title: '已全部标为已读', icon: 'success' })
    loadData(1)
  } catch (e: any) {
    uni.showToast({ title: '操作失败', icon: 'none' })
  }
}

function getIconClass(type: string) {
  const map: Record<string, string> = {
    status: 'icon-status',
    comment: 'icon-comment',
    assign: 'icon-assign',
    sla: 'icon-sla'
  }
  return map[type] || 'icon-default'
}

function getIconText(type: string) {
  const map: Record<string, string> = {
    status: '状',
    comment: '评',
    assign: '派',
    sla: '时'
  }
  return map[type] || '通'
}
</script>

<style lang="scss" scoped>
.page-container {
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
}

.tab-bar {
  display: flex;
  align-items: center;
  background: #ffffff;
  padding: 0 24rpx;
  border-bottom: 1rpx solid #f0f0f0;
  position: sticky;
  top: 0;
  z-index: 10;

  .tab-item {
    position: relative;
    padding: 24rpx 32rpx;
    margin-right: 8rpx;

    .tab-text {
      font-size: 30rpx;
      color: #666666;
    }

    &.active {
      border-bottom: 4rpx solid #1890ff;

      .tab-text {
        color: #1890ff;
        font-weight: 600;
      }
    }
  }

  .tab-badge {
    position: absolute;
    top: 12rpx;
    right: 8rpx;
    min-width: 32rpx;
    height: 32rpx;
    background: #ff4d4f;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 8rpx;

    .badge-text {
      font-size: 20rpx;
      color: #ffffff;
    }
  }

  .tab-action {
    margin-left: auto;
    padding: 16rpx;

    .action-text {
      font-size: 24rpx;
      color: #1890ff;
    }
  }
}

.notification-list {
  padding: 12rpx 24rpx;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  padding: 24rpx;
  background: #ffffff;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
  position: relative;

  &.unread {
    background: #f6fbff;
  }
}

.noti-icon {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  flex-shrink: 0;
  background: #e6f7ff;

  .icon-text {
    font-size: 24rpx;
    color: #1890ff;
    font-weight: 600;
  }
}

.icon-status { background: #f9f0ff; .icon-text { color: #722ed1; } }
.icon-comment { background: #e6f7ff; .icon-text { color: #1890ff; } }
.icon-assign { background: #f6ffed; .icon-text { color: #52c41a; } }
.icon-sla { background: #fff1f0; .icon-text { color: #ff4d4f; } }

.noti-body {
  flex: 1;
  overflow: hidden;

  .noti-title {
    font-size: 28rpx;
    color: #333333;
    font-weight: 500;
    display: block;
    margin-bottom: 6rpx;
  }

  .noti-content {
    font-size: 24rpx;
    color: #666666;
    display: block;
    margin-bottom: 8rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .noti-time {
    font-size: 22rpx;
    color: #999999;
  }
}

.unread-dot {
  position: absolute;
  right: 24rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 14rpx;
  height: 14rpx;
  background: #ff4d4f;
  border-radius: 50%;
}

.empty-state {
  text-align: center;
  padding: 160rpx 0;

  .empty-text {
    font-size: 28rpx;
    color: #999999;
  }
}

.loading-more {
  text-align: center;
  padding: 24rpx;

  .loading-text {
    font-size: 24rpx;
    color: #999999;
  }
}
</style>
