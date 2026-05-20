<template>
  <view class="ticket-card" @click="handleClick">
    <view class="card-header">
      <view class="card-title-row">
        <text class="ticket-id">#{{ ticket.id }}</text>
        <text class="ticket-title text-ellipsis">{{ ticket.title }}</text>
      </view>
      <view class="card-tags">
        <StatusTag :status="ticket.status" />
        <PriorityTag :priority="ticket.priority" />
      </view>
    </view>
    <view class="card-body">
      <text class="ticket-desc text-ellipsis">{{ ticket.description }}</text>
    </view>
    <view class="card-footer">
      <view class="footer-left">
        <view class="assignee-info" v-if="ticket.assignee">
          <image class="avatar" :src="ticket.assigneeAvatar || '/static/default-avatar.png'" mode="aspectFill" />
          <text class="assignee-name">{{ ticket.assignee }}</text>
        </view>
      </view>
      <view class="footer-right">
        <view
          class="sla-badge"
          :class="{ 'sla-overdue': sla.isOverdue, 'sla-urgent': sla.isUrgent && !sla.isOverdue }"
          v-if="ticket.slaDeadline"
        >
          <text class="sla-text">{{ sla.text }}</text>
        </view>
        <text class="time-text" v-else>{{ formattedTime }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TicketItem } from '@/api/tickets'
import { formatRelativeTime, formatSlaCountdown } from '@/utils/format'
import StatusTag from './StatusTag.vue'
import PriorityTag from './PriorityTag.vue'

const props = defineProps<{
  ticket: TicketItem
}>()

const emit = defineEmits<{
  (e: 'click', ticket: TicketItem): void
}>()

const sla = computed(() => formatSlaCountdown(props.ticket.slaDeadline))
const formattedTime = computed(() => formatRelativeTime(props.ticket.updatedAt))

function handleClick() {
  emit('click', props.ticket)
}
</script>

<style lang="scss" scoped>
.ticket-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);

  &:active {
    opacity: 0.85;
  }
}

.card-header {
  .card-title-row {
    display: flex;
    align-items: center;
    margin-bottom: 12rpx;
  }

  .ticket-id {
    font-size: 24rpx;
    color: #999999;
    margin-right: 12rpx;
    flex-shrink: 0;
  }

  .ticket-title {
    font-size: 30rpx;
    font-weight: 600;
    color: #333333;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .card-tags {
    display: flex;
    gap: 12rpx;
    margin-bottom: 12rpx;
  }
}

.card-body {
  margin-bottom: 16rpx;

  .ticket-desc {
    font-size: 26rpx;
    color: #666666;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    white-space: normal;
  }
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1rpx solid #f0f0f0;
  padding-top: 16rpx;

  .footer-left {
    .assignee-info {
      display: flex;
      align-items: center;
    }

    .avatar {
      width: 40rpx;
      height: 40rpx;
      border-radius: 50%;
      margin-right: 8rpx;
      background: #e8e8e8;
    }

    .assignee-name {
      font-size: 24rpx;
      color: #666666;
    }
  }

  .footer-right {
    .time-text {
      font-size: 22rpx;
      color: #999999;
    }
  }
}

.sla-badge {
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
  background: #e6f7ff;

  .sla-text {
    font-size: 22rpx;
    color: #1890ff;
  }
}

.sla-overdue {
  background: #fff1f0;

  .sla-text {
    color: #ff4d4f;
  }
}

.sla-urgent {
  background: #fff7e6;

  .sla-text {
    color: #fa8c16;
  }
}
</style>
