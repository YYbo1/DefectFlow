<template>
  <view class="page-container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input-wrap">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索工单标题或编号"
          confirm-type="search"
          @confirm="handleSearch"
        />
        <text class="clear-icon" v-if="keyword" @click="clearSearch">✕</text>
      </view>
      <text class="filter-btn" @click="showFilter = !showFilter">筛选</text>
    </view>

    <!-- 筛选面板 -->
    <view class="filter-panel" v-if="showFilter">
      <view class="filter-group">
        <text class="filter-label">状态</text>
        <view class="filter-options">
          <view
            class="filter-tag"
            :class="{ active: selectedStatus === '' }"
            @click="selectedStatus = ''"
          >
            <text class="tag-text">全部</text>
          </view>
          <view
            class="filter-tag"
            :class="{ active: selectedStatus === key }"
            v-for="(val, key) in statusMap"
            :key="key"
            @click="selectedStatus = key as string"
          >
            <text class="tag-text">{{ val.label }}</text>
          </view>
        </view>
      </view>
      <view class="filter-group">
        <text class="filter-label">优先级</text>
        <view class="filter-options">
          <view
            class="filter-tag"
            :class="{ active: selectedPriority === '' }"
            @click="selectedPriority = ''"
          >
            <text class="tag-text">全部</text>
          </view>
          <view
            class="filter-tag"
            :class="{ active: selectedPriority === key }"
            v-for="(val, key) in priorityMap"
            :key="key"
            @click="selectedPriority = key as string"
          >
            <text class="tag-text">{{ val.label }}</text>
          </view>
        </view>
      </view>
      <view class="filter-actions">
        <view class="action-btn reset-btn" @click="handleReset">
          <text class="btn-text">重置</text>
        </view>
        <view class="action-btn confirm-btn" @click="handleFilterConfirm">
          <text class="btn-text">确定</text>
        </view>
      </view>
    </view>

    <!-- 工单列表 -->
    <view class="ticket-list" v-if="tickets.length > 0">
      <TicketCard
        v-for="ticket in tickets"
        :key="ticket.id"
        :ticket="ticket"
        @click="goToDetail"
      />
    </view>

    <view class="empty-state" v-else-if="!loading">
      <text class="empty-text">暂无匹配的工单</text>
    </view>

    <view class="loading-more" v-if="loading">
      <text class="loading-text">加载中...</text>
    </view>

    <view class="load-end" v-if="!ticketStore.hasMore && tickets.length > 0">
      <text class="end-text">没有更多了</text>
    </view>

    <!-- 创建按钮 -->
    <view class="fab-btn" @click="goToCreate">
      <text class="fab-text">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onShow, onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import { useTicketStore } from '@/store/ticket'
import TicketCard from '@/components/TicketCard.vue'
import { TICKET_STATUS_MAP, PRIORITY_MAP } from '@/utils/constants'
import type { TicketItem } from '@/api/tickets'

const ticketStore = useTicketStore()
const loading = ref(false)
const keyword = ref('')
const selectedStatus = ref('')
const selectedPriority = ref('')
const showFilter = ref(false)

const statusMap = TICKET_STATUS_MAP
const priorityMap = PRIORITY_MAP
const tickets = computed(() => ticketStore.ticketList)

async function loadData(page = 1) {
  loading.value = true
  try {
    ticketStore.setFilters({
      keyword: keyword.value,
      status: selectedStatus.value,
      priority: selectedPriority.value
    })
    await ticketStore.loadTicketList(page)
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

function handleSearch() {
  loadData(1)
}

function clearSearch() {
  keyword.value = ''
  loadData(1)
}

function handleReset() {
  selectedStatus.value = ''
  selectedPriority.value = ''
}

function handleFilterConfirm() {
  showFilter.value = false
  loadData(1)
}

function goToDetail(ticket: TicketItem) {
  uni.navigateTo({ url: `/pages/tickets/detail?id=${ticket.id}` })
}

function goToCreate() {
  uni.navigateTo({ url: '/pages/tickets/create' })
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 24rpx;
  padding-bottom: calc(160rpx + env(safe-area-inset-bottom));
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 20rpx;

  .search-input-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    background: #ffffff;
    border-radius: 32rpx;
    padding: 0 24rpx;
    height: 72rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  }

  .search-icon {
    font-size: 28rpx;
    margin-right: 12rpx;
  }

  .search-input {
    flex: 1;
    font-size: 28rpx;
  }

  .clear-icon {
    font-size: 28rpx;
    color: #999999;
    padding: 8rpx;
  }

  .filter-btn {
    font-size: 26rpx;
    color: #1890ff;
    padding: 16rpx;
    flex-shrink: 0;
  }
}

.filter-panel {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);

  .filter-group {
    margin-bottom: 20rpx;
  }

  .filter-label {
    font-size: 26rpx;
    color: #666666;
    margin-bottom: 12rpx;
    display: block;
  }

  .filter-options {
    display: flex;
    flex-wrap: wrap;
    gap: 12rpx;
  }

  .filter-tag {
    padding: 10rpx 24rpx;
    background: #f5f5f5;
    border-radius: 24rpx;
    border: 2rpx solid transparent;

    &.active {
      background: #e6f7ff;
      border-color: #1890ff;
    }

    .tag-text {
      font-size: 24rpx;
      color: #666666;
    }

    &.active .tag-text {
      color: #1890ff;
    }
  }
}

.filter-actions {
  display: flex;
  gap: 16rpx;
  margin-top: 20rpx;

  .action-btn {
    flex: 1;
    height: 68rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 34rpx;
  }

  .reset-btn {
    background: #f5f5f5;

    .btn-text {
      color: #666666;
      font-size: 28rpx;
    }
  }

  .confirm-btn {
    background: #1890ff;

    .btn-text {
      color: #ffffff;
      font-size: 28rpx;
    }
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

.load-end {
  text-align: center;
  padding: 24rpx;

  .end-text {
    font-size: 22rpx;
    color: #cccccc;
  }
}

.fab-btn {
  position: fixed;
  right: 40rpx;
  bottom: calc(180rpx + env(safe-area-inset-bottom));
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(24, 144, 255, 0.4);
  z-index: 99;

  &:active {
    transform: scale(0.92);
  }

  .fab-text {
    font-size: 52rpx;
    color: #ffffff;
    line-height: 1;
  }
}
</style>
