<template>
  <view class="page-container">
    <scroll-view scroll-y class="detail-scroll" v-if="detail">
      <!-- 基本信息 -->
      <view class="detail-card">
        <view class="detail-header">
          <text class="ticket-id">#{{ detail.id }}</text>
          <StatusTag :status="detail.status" />
          <PriorityTag :priority="detail.priority" />
        </view>
        <text class="ticket-title">{{ detail.title }}</text>
        <text class="ticket-desc">{{ detail.description }}</text>

        <view class="info-grid">
          <view class="info-item">
            <text class="info-label">类型</text>
            <text class="info-value">{{ typeMap[detail.type] || detail.type }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">负责人</text>
            <text class="info-value">{{ detail.assignee || '未分配' }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">创建人</text>
            <text class="info-value">{{ detail.creator }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">部门</text>
            <text class="info-value">{{ detail.department || '-' }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">创建时间</text>
            <text class="info-value">{{ formatDateTime(detail.createdAt) }}</text>
          </view>
          <view class="info-item">
            <text class="info-label">更新时间</text>
            <text class="info-value">{{ formatDateTime(detail.updatedAt) }}</text>
          </view>
        </view>

        <!-- SLA -->
        <view class="sla-row" v-if="detail.slaDeadline">
          <text class="sla-label">SLA 截止：</text>
          <view class="sla-badge" :class="{ 'sla-overdue': sla.isOverdue, 'sla-urgent': sla.isUrgent }">
            <text class="sla-text">{{ sla.text }}</text>
          </view>
        </view>
      </view>

      <!-- Bag 包文件 -->
      <view class="detail-card" v-if="detail.bagFiles && detail.bagFiles.length > 0">
        <text class="card-title">Bag 包文件</text>
        <BagFileItem
          v-for="file in detail.bagFiles"
          :key="file.id"
          :file="file"
          @download="handleDownloadBag"
        />
      </view>

      <!-- 状态操作 -->
      <view class="detail-card" v-if="statusActions.length > 0">
        <text class="card-title">操作</text>
        <view class="action-buttons">
          <view
            class="status-action-btn"
            v-for="action in statusActions"
            :key="action.nextStatus"
            :style="{ backgroundColor: action.color }"
            @click="handleStatusChange(action)"
          >
            <text class="action-text">{{ action.label }}</text>
          </view>
        </view>
      </view>

      <!-- 时间轴 -->
      <view class="detail-card" v-if="detail.timeline && detail.timeline.length > 0">
        <text class="card-title">操作记录</text>
        <view class="timeline-list">
          <TimelineItem
            v-for="(event, idx) in detail.timeline"
            :key="event.id"
            :event="event"
            :isLast="idx === detail.timeline.length - 1"
          />
        </view>
      </view>

      <!-- 评论 -->
      <view class="detail-card">
        <text class="card-title">评论 ({{ detail.comments?.length || 0 }})</text>
        <view class="comment-list" v-if="detail.comments && detail.comments.length > 0">
          <view class="comment-item" v-for="comment in detail.comments" :key="comment.id">
            <image class="comment-avatar" :src="comment.authorAvatar || '/static/default-avatar.png'" mode="aspectFill" />
            <view class="comment-body">
              <view class="comment-meta">
                <text class="comment-author">{{ comment.author }}</text>
                <text class="comment-time">{{ formatRelativeTime(comment.createdAt) }}</text>
              </view>
              <text class="comment-content">{{ comment.content }}</text>
            </view>
          </view>
        </view>
        <view class="no-comment" v-else>
          <text class="no-comment-text">暂无评论</text>
        </view>
      </view>

      <!-- 底部占位 -->
      <view style="height: 140rpx;"></view>
    </scroll-view>

    <!-- 加载中 -->
    <view class="loading-state" v-else>
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 评论输入 -->
    <CommentInput @send="handleAddComment" />
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { getTicketDetail, updateTicketStatus, addComment, downloadBagFile } from '@/api/tickets'
import type { TicketDetail, BagFile } from '@/api/tickets'
import { STATUS_ACTIONS, TICKET_TYPE_MAP } from '@/utils/constants'
import { formatDateTime, formatRelativeTime, formatSlaCountdown } from '@/utils/format'
import StatusTag from '@/components/StatusTag.vue'
import PriorityTag from '@/components/PriorityTag.vue'
import BagFileItem from '@/components/BagFileItem.vue'
import TimelineItem from '@/components/TimelineItem.vue'
import CommentInput from '@/components/CommentInput.vue'

const detail = ref<TicketDetail | null>(null)
const ticketId = ref(0)
const typeMap = TICKET_TYPE_MAP

const sla = computed(() => {
  if (!detail.value?.slaDeadline) return { text: '', isOverdue: false, isUrgent: false }
  return formatSlaCountdown(detail.value.slaDeadline)
})

const statusActions = computed(() => {
  if (!detail.value) return []
  return STATUS_ACTIONS[detail.value.status] || []
})

onLoad((options) => {
  if (options?.id) {
    ticketId.value = Number(options.id)
    loadDetail()
  }
})

async function loadDetail() {
  try {
    const res = await getTicketDetail(ticketId.value)
    detail.value = res.data
  } catch (e: any) {
    uni.showToast({ title: '加载失败', icon: 'none' })
  }
}

async function handleStatusChange(action: { label: string; nextStatus: string }) {
  uni.showModal({
    title: '确认操作',
    content: `确定要${action.label}吗？`,
    success: async (res) => {
      if (res.confirm) {
        try {
          await updateTicketStatus(ticketId.value, action.nextStatus)
          uni.showToast({ title: '操作成功', icon: 'success' })
          loadDetail()
        } catch (e: any) {
          uni.showToast({ title: e.message || '操作失败', icon: 'none' })
        }
      }
    }
  })
}

async function handleAddComment(content: string) {
  try {
    await addComment(ticketId.value, content)
    uni.showToast({ title: '评论成功', icon: 'success' })
    loadDetail()
  } catch (e: any) {
    uni.showToast({ title: e.message || '评论失败', icon: 'none' })
  }
}

async function handleDownloadBag(file: BagFile) {
  try {
    const res = await downloadBagFile(ticketId.value, file.id)
    const downloadUrl = res.data.downloadUrl
    // #ifdef H5
    window.open(downloadUrl)
    // #endif
    // #ifndef H5
    uni.showLoading({ title: '下载中...' })
    uni.downloadFile({
      url: downloadUrl,
      success: (downloadRes) => {
        uni.hideLoading()
        if (downloadRes.statusCode === 200) {
          uni.saveFile({
            tempFilePath: downloadRes.tempFilePath,
            success: (saveRes) => {
              uni.showToast({ title: '下载完成', icon: 'success' })
            },
            fail: () => {
              uni.showToast({ title: '保存失败', icon: 'none' })
            }
          })
        }
      },
      fail: () => {
        uni.hideLoading()
        uni.showToast({ title: '下载失败', icon: 'none' })
      }
    })
    // #endif
  } catch (e: any) {
    uni.showToast({ title: e.message || '获取下载地址失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #f5f6fa;
}

.detail-scroll {
  height: 100vh;
  padding: 24rpx;
}

.detail-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 28rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);

  .card-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #333333;
    display: block;
    margin-bottom: 20rpx;
  }
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 16rpx;

  .ticket-id {
    font-size: 26rpx;
    color: #999999;
  }
}

.ticket-title {
  font-size: 34rpx;
  font-weight: 700;
  color: #333333;
  display: block;
  margin-bottom: 12rpx;
  line-height: 1.4;
}

.ticket-desc {
  font-size: 28rpx;
  color: #666666;
  line-height: 1.6;
  display: block;
  margin-bottom: 24rpx;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;

  .info-item {
    .info-label {
      font-size: 22rpx;
      color: #999999;
      display: block;
      margin-bottom: 4rpx;
    }

    .info-value {
      font-size: 26rpx;
      color: #333333;
    }
  }
}

.sla-row {
  display: flex;
  align-items: center;
  margin-top: 20rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid #f0f0f0;

  .sla-label {
    font-size: 26rpx;
    color: #666666;
    margin-right: 12rpx;
  }
}

.sla-badge {
  padding: 6rpx 20rpx;
  border-radius: 20rpx;
  background: #e6f7ff;

  .sla-text {
    font-size: 24rpx;
    color: #1890ff;
  }
}

.sla-overdue {
  background: #fff1f0;
  .sla-text { color: #ff4d4f; }
}

.sla-urgent {
  background: #fff7e6;
  .sla-text { color: #fa8c16; }
}

.action-buttons {
  display: flex;
  gap: 16rpx;
  flex-wrap: wrap;
}

.status-action-btn {
  padding: 16rpx 36rpx;
  border-radius: 32rpx;

  &:active {
    opacity: 0.8;
  }

  .action-text {
    font-size: 28rpx;
    color: #ffffff;
    font-weight: 500;
  }
}

.comment-list {
  .comment-item {
    display: flex;
    padding: 16rpx 0;
    border-bottom: 1rpx solid #f5f5f5;

    &:last-child {
      border-bottom: none;
    }
  }

  .comment-avatar {
    width: 56rpx;
    height: 56rpx;
    border-radius: 50%;
    margin-right: 16rpx;
    flex-shrink: 0;
    background: #e8e8e8;
  }

  .comment-body {
    flex: 1;
  }

  .comment-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8rpx;
  }

  .comment-author {
    font-size: 26rpx;
    font-weight: 500;
    color: #333333;
  }

  .comment-time {
    font-size: 22rpx;
    color: #999999;
  }

  .comment-content {
    font-size: 26rpx;
    color: #666666;
    line-height: 1.6;
  }
}

.no-comment {
  text-align: center;
  padding: 40rpx;

  .no-comment-text {
    font-size: 26rpx;
    color: #cccccc;
  }
}

.loading-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400rpx;

  .loading-text {
    font-size: 28rpx;
    color: #999999;
  }
}
</style>
