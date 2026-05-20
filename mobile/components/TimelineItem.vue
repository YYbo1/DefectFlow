<template>
  <view class="timeline-item">
    <view class="timeline-dot" :class="dotClass"></view>
    <view class="timeline-line" v-if="!isLast"></view>
    <view class="timeline-content">
      <view class="timeline-header">
        <image class="operator-avatar" :src="event.operatorAvatar || '/static/default-avatar.png'" mode="aspectFill" />
        <text class="operator-name">{{ event.operator }}</text>
        <text class="timeline-action">{{ event.action }}</text>
      </view>
      <text class="timeline-desc" v-if="event.content">{{ event.content }}</text>
      <text class="timeline-time">{{ formattedTime }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEvent } from '@/api/tickets'
import { formatDateTime } from '@/utils/format'

const props = defineProps<{
  event: TimelineEvent
  isLast?: boolean
}>()

const formattedTime = computed(() => formatDateTime(props.event.createdAt))

const dotClass = computed(() => {
  const action = props.event.action
  if (action.includes('创建')) return 'dot-blue'
  if (action.includes('解决') || action.includes('关闭')) return 'dot-green'
  if (action.includes('挂起')) return 'dot-orange'
  return 'dot-default'
})
</script>

<style lang="scss" scoped>
.timeline-item {
  position: relative;
  padding-left: 40rpx;
  padding-bottom: 32rpx;
}

.timeline-dot {
  position: absolute;
  left: 0;
  top: 12rpx;
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
  background: #d9d9d9;
  z-index: 1;
}

.dot-blue {
  background: #1890ff;
}

.dot-green {
  background: #52c41a;
}

.dot-orange {
  background: #faad14;
}

.dot-default {
  background: #d9d9d9;
}

.timeline-line {
  position: absolute;
  left: 9rpx;
  top: 36rpx;
  bottom: 0;
  width: 2rpx;
  background: #e8e8e8;
}

.timeline-content {
  padding-left: 16rpx;

  .timeline-header {
    display: flex;
    align-items: center;
    margin-bottom: 8rpx;
  }

  .operator-avatar {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    margin-right: 8rpx;
    background: #e8e8e8;
  }

  .operator-name {
    font-size: 26rpx;
    color: #333333;
    font-weight: 500;
    margin-right: 8rpx;
  }

  .timeline-action {
    font-size: 24rpx;
    color: #666666;
  }

  .timeline-desc {
    font-size: 24rpx;
    color: #666666;
    line-height: 1.6;
    margin-bottom: 8rpx;
    display: block;
  }

  .timeline-time {
    font-size: 22rpx;
    color: #999999;
  }
}
</style>
