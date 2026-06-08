<script setup lang="ts">
import { Clock } from 'lucide-vue-next'
import type { TimeInput as TimeInputType } from '@/types'
import { padZero } from '@/utils/format'

const props = defineProps<{
  modelValue: TimeInputType
}>()

const emit = defineEmits<{
  'update:modelValue': [value: TimeInputType]
}>()

function update(field: keyof TimeInputType, e: Event) {
  const target = e.target as HTMLInputElement
  let value = parseInt(target.value) || 0
  if (field !== 'hours') {
    value = Math.min(59, Math.max(0, value))
  } else {
    value = Math.max(0, value)
  }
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
      <Clock class="w-5 h-5 text-secondary-500" />
      <label class="font-semibold text-gray-800">输入用时</label>
    </div>

    <div class="grid grid-cols-3 gap-3">
      <div class="text-center">
        <input
          type="tel"
          inputmode="numeric"
          :value="padZero(modelValue.hours)"
          class="input-field"
          @input="update('hours', $event)"
        />
        <p class="mt-2 text-sm text-gray-500 font-medium">小时</p>
      </div>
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
  </div>
</template>
