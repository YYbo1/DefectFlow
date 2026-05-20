<template>
  <view class="page-container">
    <!-- 看板列 -->
    <scroll-view scroll-x class="kanban-scroll">
      <view class="kanban-columns">
        <view class="kanban-column" v-for="(col, key) in columns" :key="key">
          <view class="column-header" :style="{ borderTopColor: col.color }">
            <text class="column-title">{{ col.label }}</text>
            <view class="column-count" :style="{ backgroundColor: col.color }">
              <text class="count-text">{{ (kanbanData[key] || []).length }}</text>
            </view>
          </view>
          <scroll-view scroll-y class="column-body">
            <view
              class="kanban-card"
              v-for="ticket in (kanbanData[key] || [])"
              :key="ticket.id"
              @click="goToDetail(ticket.id)"
            >
              <text class="card-id">#{{ ticket.id }}</text>
              <text class="card-title">{{ ticket.title }}</text>
              <view class="card-footer">
                <PriorityTag :priority="ticket.priority" />
                <text class="card-assignee">{{ ticket.assignee || '未分配' }}</text>
              </view>
            </view>
            <view class="column-empty" v-if="!(kanbanData[key] || []).length">
              <text class="empty-text">暂无工单</text>
            </view>
          </scroll-view>
        </view>
      </view>
    </scroll-view>

    <!-- 加载中 -->
    <view class="loading-overlay" v-if="loading">
      <text class="loading-text">加载中...</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getKanbanData } from '@/api/tickets'
import type { TicketItem } from '@/api/tickets'
import PriorityTag from '@/components/PriorityTag.vue'

const loading = ref(false)
const kanbanData = ref<Record<string, TicketItem[]>>({})

const columns: Record<string, { label: string; color: string }> = {
  open: { label: '待处理', color: '#1890FF' },
  processing: { label: '处理中', color: '#722ED1' },
  pending: { label: '挂起', color: '#FAAD14' },
  resolved: { label: '已解决', color: '#52C41A' },
  closed: { label: '已关闭', color: '#999999' }
}

onShow(async () => {
  await loadKanban()
})

async function loadKanban() {
  loading.value = true
  try {
    const res = await getKanbanData()
    kanbanData.value = res.data
  } catch (e: any) {
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

function goToDetail(id: number) {
  uni.navigateTo({ url: `/pages/tickets/detail?id=${id}` })
}
</script>

<style lang="scss" scoped>
.page-container {
  height: 100vh;
  background: #f5f6fa;
}

.kanban-scroll {
  height: 100%;
  white-space: nowrap;
}

.kanban-columns {
  display: inline-flex;
  height: 100%;
  padding: 24rpx;
  gap: 20rpx;
}

.kanban-column {
  width: 520rpx;
  height: calc(100vh - 48rpx);
  background: #f0f2f5;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.column-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  border-top: 6rpx solid;
  border-radius: 16rpx 16rpx 0 0;
  background: #ffffff;

  .column-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #333333;
  }

  .column-count {
    min-width: 40rpx;
    height: 40rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 12rpx;

    .count-text {
      font-size: 22rpx;
      color: #ffffff;
      font-weight: 600;
    }
  }
}

.column-body {
  flex: 1;
  padding: 16rpx;
  overflow: hidden;
}

.kanban-card {
  background: #ffffff;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 12rpx;
  box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.04);
  white-space: normal;

  &:active {
    opacity: 0.85;
  }

  .card-id {
    font-size: 22rpx;
    color: #999999;
    display: block;
    margin-bottom: 6rpx;
  }

  .card-title {
    font-size: 26rpx;
    color: #333333;
    font-weight: 500;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    line-height: 1.4;
    margin-bottom: 12rpx;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-assignee {
    font-size: 22rpx;
    color: #666666;
  }
}

.column-empty {
  text-align: center;
  padding: 60rpx 0;

  .empty-text {
    font-size: 24rpx;
    color: #cccccc;
  }
}

.loading-overlay {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  .loading-text {
    font-size: 28rpx;
    color: #999999;
  }
}
</style>
