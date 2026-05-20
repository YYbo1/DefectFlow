<template>
  <view class="comment-input-wrapper">
    <view class="input-row">
      <textarea
        class="comment-textarea"
        v-model="content"
        placeholder="输入评论..."
        :maxlength="500"
        auto-height
        :show-confirm-bar="false"
        @confirm="handleSend"
      />
      <view class="send-btn" :class="{ 'send-btn-active': content.trim() }" @click="handleSend">
        <text class="send-text">发送</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'send', content: string): void
}>()

const content = ref('')

function handleSend() {
  const text = content.value.trim()
  if (!text) return
  emit('send', text)
  content.value = ''
}
</script>

<style lang="scss" scoped>
.comment-input-wrapper {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #e8e8e8;
  z-index: 100;
}

.input-row {
  display: flex;
  align-items: flex-end;
  gap: 16rpx;
}

.comment-textarea {
  flex: 1;
  min-height: 60rpx;
  max-height: 200rpx;
  padding: 16rpx 20rpx;
  background: #f5f5f5;
  border-radius: 32rpx;
  font-size: 28rpx;
  line-height: 1.5;
}

.send-btn {
  padding: 16rpx 28rpx;
  background: #d9d9d9;
  border-radius: 32rpx;
  flex-shrink: 0;

  .send-text {
    font-size: 28rpx;
    color: #ffffff;
  }
}

.send-btn-active {
  background: #1890ff;

  &:active {
    background: #096dd9;
  }
}
</style>
