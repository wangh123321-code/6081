<script setup lang="ts">
import { Timer, Gauge } from 'lucide-vue-next'
import type { CalculationMode } from '@/types'

defineProps<{
  modelValue: CalculationMode
}>()

const emit = defineEmits<{
  'update:modelValue': [mode: CalculationMode]
}>()
</script>

<template>
  <div class="flex p-1.5 bg-gray-100 rounded-2xl">
    <button
      class="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300"
      :class="modelValue === 'pace' ? 'tab-active' : 'tab-inactive'"
      @click="emit('update:modelValue', 'pace')"
    >
      <Gauge class="w-4 h-4" />
      <span>计算配速</span>
    </button>
    <button
      class="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300"
      :class="modelValue === 'finishTime' ? 'tab-active' : 'tab-inactive'"
      @click="emit('update:modelValue', 'finishTime')"
    >
      <Timer class="w-4 h-4" />
      <span>计算完赛时间</span>
    </button>
  </div>
</template>
