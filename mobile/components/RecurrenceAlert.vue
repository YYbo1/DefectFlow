<template>
  <view class="recurrence-alert" v-if="recurrence && recurrence.isRecurrent">
    <view class="alert-header">
      <text class="alert-icon">⚠</text>
      <text class="alert-title">复发检测提醒</text>
    </view>
    <text class="alert-message">{{ recurrence.message }}</text>
    <view class="related-list" v-if="recurrence.relatedTickets.length > 0">
      <text class="related-label">关联工单：</text>
      <view
        class="related-item"
        v-for="item in recurrence.relatedTickets"
        :key="item.id"
        @click="goToTicket(item.id)"
      >
        <text class="related-link">#{{ item.id }} {{ item.title }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { RecurrenceInfo } from '@/api/tickets'

defineProps<{
  recurrence: RecurrenceInfo | null | undefined
}>()

function goToTicket(id: number) {
  uni.navigateTo({ url: `/pages/tickets/detail?id=${id}` })
}
</script>

<style lang="scss" scoped>
.recurrence-alert {
  background: #fffbe6;
  border: 1rpx solid #ffe58f;
  border-radius: 12rpx;
  padding: 20rpx 24rpx;
  margin-bottom: 24rpx;
}

.alert-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;

  .alert-icon {
    font-size: 32rpx;
    margin-right: 8rpx;
  }

  .alert-title {
    font-size: 28rpx;
    font-weight: 600;
    color: #d48806;
  }
}

.alert-message {
  font-size: 26rpx;
  color: #874d00;
  line-height: 1.6;
  display: block;
  margin-bottom: 12rpx;
}

.related-list {
  .related-label {
    font-size: 24rpx;
    color: #874d00;
    display: block;
    margin-bottom: 8rpx;
  }
}

.related-item {
  padding: 8rpx 0;

  .related-link {
    font-size: 24rpx;
    color: #1890ff;
    text-decoration: underline;
  }
}
</style>
