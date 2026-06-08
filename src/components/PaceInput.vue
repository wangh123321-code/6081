<script setup lang="ts">
import { Gauge } from 'lucide-vue-next'
import type { PaceInput as PaceInputType } from '@/types'
import { padZero } from '@/utils/format'

const props = defineProps<{
  modelValue: PaceInputType
}>()

const emit = defineEmits<{
  'update:modelValue': [value: PaceInputType]
}>()

function update(field: keyof PaceInputType, e: Event) {
  const target = e.target as HTMLInputElement
  let value = parseInt(target.value) || 0
  value = Math.min(59, Math.max(0, value))
  target.value = padZero(value)
  emit('update:modelValue', {
    ...props.modelValue,
    [field]: value,
  })
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-2">
      <Gauge class="w-5 h-5 text-secondary-500" />
      <label class="font-semibold text-gray-800">输入目标配速</label>
      <span class="text-sm text-gray-400 ml-auto">（分/公里）</span>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div class="text-center">
        <input
          type="tel"
          inputmode="numeric"
          maxlength="2"
          :value="padZero(modelValue.minutes)"
          class="input-field"
          @input="update('minutes', $event)"
        />
        <p class="mt-2 text-sm text-gray-500 font-medium">分钟</p>
      </div>
      <div class="text-center">
        <input
          type="tel"
          inputmode="numeric"
          maxlength="2"
          :value="padZero(modelValue.seconds)"
          class="input-field"
          @input="update('seconds', $event)"
        />
        <p class="mt-2 text-sm text-gray-500 font-medium">秒</p>
      </div>
    </div>

    <div class="bg-secondary-50 rounded-xl p-4 text-sm text-secondary-700">
      <p class="font-medium mb-1">常见配速参考：</p>
      <div class="flex flex-wrap gap-2 mt-2">
        <button
          v-for="pace in [
            { min: 4, sec: 0, label: '4分' },
            { min: 5, sec: 0, label: '5分' },
            { min: 5, sec: 30, label: '5分30' },
            { min: 6, sec: 0, label: '6分' },
            { min: 6, sec: 30, label: '6分30' },
          ]"
          :key="`${pace.min}-${pace.sec}`"
          class="px-3 py-1.5 bg-white rounded-lg text-xs font-semibold text-secondary-600 border border-secondary-200 hover:border-secondary-400 hover:bg-secondary-100 transition-colors"
          @click="emit('update:modelValue', { minutes: pace.min, seconds: pace.sec })"
        >
          {{ pace.label }}
        </button>
      </div>
    </div>
  </div>
</template>
