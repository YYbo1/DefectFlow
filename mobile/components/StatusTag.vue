<template>
  <view class="status-tag" :style="{ color: statusInfo.color, backgroundColor: statusInfo.bgColor }">
    <text class="status-text">{{ statusInfo.label }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { TICKET_STATUS_MAP } from '@/utils/constants'

const props = defineProps<{
  status: string
}>()

const statusInfo = computed(() => {
  return TICKET_STATUS_MAP[props.status] || { label: props.status, color: '#999', bgColor: '#f5f5f5' }
})
</script>

<style lang="scss" scoped>
.status-tag {
  display: inline-flex;
  align-items: center;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;

  .status-text {
    font-size: 22rpx;
    font-weight: 500;
  }
}
</style>
