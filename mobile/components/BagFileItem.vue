<template>
  <view class="bag-file-item">
    <view class="file-info">
      <view class="file-icon">
        <text class="icon-text">BAG</text>
      </view>
      <view class="file-detail">
        <text class="file-name text-ellipsis">{{ file.fileName }}</text>
        <text class="file-meta">{{ formattedSize }} · {{ formattedTime }}</text>
      </view>
    </view>
    <view class="download-btn" @click="handleDownload">
      <text class="btn-text">下载</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BagFile } from '@/api/tickets'
import { formatFileSize, formatRelativeTime } from '@/utils/format'

const props = defineProps<{
  file: BagFile
}>()

const emit = defineEmits<{
  (e: 'download', file: BagFile): void
}>()

const formattedSize = computed(() => formatFileSize(props.file.fileSize))
const formattedTime = computed(() => formatRelativeTime(props.file.uploadTime))

function handleDownload() {
  emit('download', props.file)
}
</script>

<style lang="scss" scoped>
.bag-file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  background: #fafafa;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
}

.file-info {
  display: flex;
  align-items: center;
  flex: 1;
  overflow: hidden;
}

.file-icon {
  width: 72rpx;
  height: 72rpx;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 20rpx;

  .icon-text {
    font-size: 22rpx;
    color: #ffffff;
    font-weight: 700;
  }
}

.file-detail {
  flex: 1;
  overflow: hidden;

  .file-name {
    font-size: 28rpx;
    color: #333333;
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .file-meta {
    font-size: 22rpx;
    color: #999999;
    margin-top: 4rpx;
    display: block;
  }
}

.download-btn {
  padding: 12rpx 28rpx;
  background: #1890ff;
  border-radius: 32rpx;
  flex-shrink: 0;
  margin-left: 16rpx;

  &:active {
    background: #096dd9;
  }

  .btn-text {
    font-size: 24rpx;
    color: #ffffff;
  }
}
</style>
