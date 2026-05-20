<template>
  <view class="page-container">
    <!-- 复发检测提醒 -->
    <RecurrenceAlert :recurrence="recurrence" />

    <!-- 表单 -->
    <view class="form-card">
      <view class="form-item">
        <text class="form-label required">标题</text>
        <input
          class="form-input"
          v-model="form.title"
          placeholder="请输入工单标题"
          @blur="handleTitleBlur"
        />
      </view>

      <view class="form-item">
        <text class="form-label required">描述</text>
        <textarea
          class="form-textarea"
          v-model="form.description"
          placeholder="请详细描述问题..."
          :maxlength="2000"
          @blur="handleDescBlur"
        />
        <text class="char-count">{{ form.description.length }}/2000</text>
      </view>

      <view class="form-item">
        <text class="form-label required">类型</text>
        <view class="type-options">
          <view
            class="type-tag"
            :class="{ active: form.type === key }"
            v-for="(label, key) in typeMap"
            :key="key"
            @click="form.type = key as string"
          >
            <text class="tag-text">{{ label }}</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label required">优先级</text>
        <view class="priority-options">
          <view
            class="priority-opt"
            :class="{ active: form.priority === key }"
            v-for="(val, key) in priorityMap"
            :key="key"
            @click="form.priority = key as string"
          >
            <view class="priority-dot" :style="{ backgroundColor: val.color }"></view>
            <text class="opt-text">{{ val.label }}</text>
          </view>
        </view>
      </view>

      <view class="form-item">
        <text class="form-label">标签</text>
        <input
          class="form-input"
          v-model="tagsInput"
          placeholder="输入标签，用逗号分隔"
        />
      </view>
    </view>

    <!-- 提交按钮 -->
    <view class="submit-area">
      <view class="submit-btn" :class="{ disabled: !canSubmit }" @click="handleSubmit">
        <text class="btn-text">{{ submitting ? '提交中...' : '提交工单' }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { createTicket, checkRecurrence } from '@/api/tickets'
import type { RecurrenceInfo } from '@/api/tickets'
import { TICKET_TYPE_MAP, PRIORITY_MAP } from '@/utils/constants'
import RecurrenceAlert from '@/components/RecurrenceAlert.vue'

const typeMap = TICKET_TYPE_MAP
const priorityMap = PRIORITY_MAP

const form = reactive({
  title: '',
  description: '',
  type: 'bug',
  priority: 'medium'
})

const tagsInput = ref('')
const submitting = ref(false)
const recurrence = ref<RecurrenceInfo | null>(null)

const canSubmit = computed(() => {
  return form.title.trim() && form.description.trim() && form.type && form.priority && !submitting.value
})

/** 标题失焦时检测复发 */
async function handleTitleBlur() {
  if (form.title.trim().length > 5) {
    await detectRecurrence()
  }
}

/** 描述失焦时检测复发 */
async function handleDescBlur() {
  if (form.title.trim() && form.description.trim().length > 10) {
    await detectRecurrence()
  }
}

async function detectRecurrence() {
  try {
    const res = await checkRecurrence({
      title: form.title,
      description: form.description
    })
    recurrence.value = res.data
  } catch {
    // 复发检测失败不阻碍流程
  }
}

async function handleSubmit() {
  if (!canSubmit.value) return

  submitting.value = true
  try {
    const tags = tagsInput.value
      .split(/[,，]/)
      .map(s => s.trim())
      .filter(Boolean)

    await createTicket({
      title: form.title.trim(),
      description: form.description.trim(),
      type: form.type,
      priority: form.priority,
      tags
    })

    uni.showToast({ title: '创建成功', icon: 'success' })
    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (e: any) {
    uni.showToast({ title: e.message || '创建失败', icon: 'none' })
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  padding: 24rpx;
  padding-bottom: calc(160rpx + env(safe-area-inset-bottom));
}

.form-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 28rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.form-item {
  margin-bottom: 32rpx;

  &:last-child {
    margin-bottom: 0;
  }
}

.form-label {
  font-size: 28rpx;
  color: #333333;
  font-weight: 500;
  margin-bottom: 12rpx;
  display: block;

  &.required::before {
    content: '*';
    color: #ff4d4f;
    margin-right: 6rpx;
  }
}

.form-input {
  width: 100%;
  height: 80rpx;
  background: #f8f8f8;
  border: 2rpx solid #e8e8e8;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.form-textarea {
  width: 100%;
  min-height: 200rpx;
  background: #f8f8f8;
  border: 2rpx solid #e8e8e8;
  border-radius: 12rpx;
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  box-sizing: border-box;
  line-height: 1.6;
}

.char-count {
  font-size: 22rpx;
  color: #999999;
  text-align: right;
  display: block;
  margin-top: 8rpx;
}

.type-options {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.type-tag {
  padding: 14rpx 32rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  border: 2rpx solid transparent;

  &.active {
    background: #e6f7ff;
    border-color: #1890ff;
  }

  .tag-text {
    font-size: 26rpx;
    color: #666666;
  }

  &.active .tag-text {
    color: #1890ff;
  }
}

.priority-options {
  display: flex;
  gap: 20rpx;
}

.priority-opt {
  display: flex;
  align-items: center;
  padding: 14rpx 28rpx;
  background: #f5f5f5;
  border-radius: 24rpx;
  border: 2rpx solid transparent;

  &.active {
    background: #ffffff;
    border-color: #d9d9d9;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
  }

  .priority-dot {
    width: 16rpx;
    height: 16rpx;
    border-radius: 50%;
    margin-right: 8rpx;
  }

  .opt-text {
    font-size: 26rpx;
    color: #666666;
  }
}

.submit-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24rpx 48rpx;
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: #ffffff;
  border-top: 1rpx solid #f0f0f0;
}

.submit-btn {
  width: 100%;
  height: 88rpx;
  background: linear-gradient(135deg, #1890ff, #096dd9);
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &:active {
    opacity: 0.85;
  }

  &.disabled {
    opacity: 0.5;
  }

  .btn-text {
    font-size: 32rpx;
    color: #ffffff;
    font-weight: 600;
  }
}
</style>
