<template>
  <view class="priority-tag" :style="{ color: priorityInfo.color, backgroundColor: priorityInfo.bgColor }">
    <text class="priority-text">{{ priorityInfo.label }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { PRIORITY_MAP } from '@/utils/constants'

const props = defineProps<{
  priority: string
}>()

const priorityInfo = computed(() => {
  return PRIORITY_MAP[props.priority] || { label: props.priority, color: '#999', bgColor: '#f5f5f5' }
})
</script>

<style lang="scss" scoped>
.priority-tag {
  display: inline-flex;
  align-items: center;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;

  .priority-text {
    font-size: 22rpx;
    font-weight: 500;
  }
}
</style>
