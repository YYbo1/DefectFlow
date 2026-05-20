<template>
  <view class="page-container">
    <!-- 顶部用户信息 -->
    <view class="header-section">
      <view class="user-row">
        <view class="user-info">
          <text class="greeting">你好，{{ userStore.userInfo?.realName || '用户' }}</text>
          <text class="sub-text">今天有 {{ myTickets.length }} 个待处理工单</text>
        </view>
        <image
          class="user-avatar"
          :src="userStore.userInfo?.avatar || '/static/default-avatar.png'"
          mode="aspectFill"
        />
      </view>
    </view>

    <!-- 统计卡片 -->
    <view class="stats-row">
      <view class="stat-card" v-for="item in statsList" :key="item.label">
        <text class="stat-num" :style="{ color: item.color }">{{ item.count }}</text>
        <text class="stat-label">{{ item.label }}</text>
      </view>
    </view>

    <!-- 工单列表 -->
    <view class="section-header">
      <text class="section-title">我的工单</text>
      <text class="section-more" @click="goToList">查看全部</text>
    </view>

    <view class="ticket-list" v-if="myTickets.length > 0">
      <TicketCard
        v-for="ticket in myTickets"
        :key="ticket.id"
        :ticket="ticket"
        @click="goToDetail"
      />
    </view>

    <view class="empty-state" v-else-if="!loading">
      <text class="empty-text">暂无工单</text>
    </view>

    <view class="loading-more" v-if="loading">
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { useUserStore } from '@/store/user'
import { useTicketStore } from '@/store/ticket'
import TicketCard from '@/components/TicketCard.vue'
import type { TicketItem } from '@/api/tickets'

const userStore = useUserStore()
const ticketStore = useTicketStore()
const loading = ref(false)

const myTickets = computed(() => ticketStore.myTickets)

const statsList = computed(() => [
  { label: '待处理', count: myTickets.value.filter(t => t.status === 'open').length, color: '#1890FF' },
  { label: '处理中', count: myTickets.value.filter(t => t.status === 'processing').length, color: '#722ED1' },
  { label: '已解决', count: myTickets.value.filter(t => t.status === 'resolved').length, color: '#52C41A' },
  { label: '已关闭', count: myTickets.value.filter(t => t.status === 'closed').length, color: '#999999' }
])

async function loadData(page = 1) {
  loading.value = true
  try {
    await ticketStore.loadMyTickets(page)
  } finally {
    loading.value = false
  }
}

onShow(() => {
  loadData()
})

onPullDownRefresh(async () => {
  await loadData(1)
  uni.stopPullDownRefresh()
})

onReachBottom(() => {
  if (ticketStore.hasMore && !loading.value) {
    loadData(ticketStore.currentPage + 1)
  }
})

function goToDetail(ticket: TicketItem) {
  uni.navigateTo({ url: `/pages/tickets/detail?id=${ticket.id}` })
}

function goToList() {
  uni.switchTab({ url: '/pages/tickets/list' })
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 24rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
}

.header-section {
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 20rpx;
  padding: 36rpx 32rpx;
  margin-bottom: 24rpx;

  .user-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .greeting {
    font-size: 36rpx;
    font-weight: 700;
    color: #ffffff;
    display: block;
  }

  .sub-text {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.8);
    margin-top: 8rpx;
    display: block;
  }

  .user-avatar {
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    border: 4rpx solid rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.3);
  }
}

.stats-row {
  display: flex;
  gap: 16rpx;
  margin-bottom: 32rpx;
}

.stat-card {
  flex: 1;
  background: #ffffff;
  border-radius: 12rpx;
  padding: 20rpx 16rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);

  .stat-num {
    font-size: 40rpx;
    font-weight: 700;
    display: block;
  }

  .stat-label {
    font-size: 22rpx;
    color: #999999;
    margin-top: 4rpx;
    display: block;
  }
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;

  .section-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #333333;
  }

  .section-more {
    font-size: 24rpx;
    color: #1890ff;
  }
}

.empty-state {
  text-align: center;
  padding: 120rpx 0;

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
