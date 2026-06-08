<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Check, Trophy, Zap } from 'lucide-vue-next'
import type { PaceResult, FinishTimeResult } from '@/types'

const props = defineProps<{
  mode: 'pace' | 'finishTime'
  paceResult: PaceResult | null
  finishTimeResult: FinishTimeResult | null
  distance: number
}>()

const emit = defineEmits<{
  copy: []
}>()

const copied = ref(false)

function handleCopy() {
  emit('copy')
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<template>
  <div
    v-if="(mode === 'pace' && paceResult) || (mode === 'finishTime' && finishTimeResult)"
    class="animate-fade-in-up"
  >
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-500 to-secondary-600 p-8 text-white">
      <div class="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div class="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-4">
          <component :is="mode === 'pace' ? Zap : Trophy" class="w-6 h-6" />
          <span class="font-semibold text-white/90">
            {{ mode === 'pace' ? '配速结果' : '预计完赛时间' }}
          </span>
          <span class="ml-auto text-sm text-white/70">
            {{ distance.toFixed(distance % 1 === 0 ? 0 : 2) }} 公里
          </span>
        </div>

        <div class="text-center py-4">
          <div class="font-mono font-bold text-5xl md:text-6xl tracking-tight">
            <template v-if="mode === 'pace' && paceResult">
              {{ paceResult.minutes }}'<span class="text-4xl">{{ paceResult.seconds.toString().padStart(2, '0') }}"</span>
            </template>
            <template v-else-if="mode === 'finishTime' && finishTimeResult">
              {{ finishTimeResult.formatted }}
            </template>
          </div>
          <p class="mt-3 text-lg text-white/80 font-medium">
            {{ mode === 'pace' ? '每公里' : '总用时' }}
          </p>
        </div>

        <button
          class="w-full mt-4 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 font-semibold"
          @click="handleCopy"
        >
          <Check v-if="copied" class="w-5 h-5" />
          <Copy v-else class="w-5 h-5" />
          <span>{{ copied ? '已复制' : '复制结果' }}</span>
        </button>
      </div>
    </div>

    <div
      v-if="mode === 'finishTime' && finishTimeResult"
      class="mt-4 grid grid-cols-3 gap-3"
    >
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.hours }}
        </p>
        <p class="text-xs text-gray-500 mt-1">小时</p>
      </div>
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.minutes }}
        </p>
        <p class="text-xs text-gray-500 mt-1">分钟</p>
      </div>
      <div class="bg-white rounded-2xl p-4 text-center">
        <p class="text-2xl font-mono font-bold text-primary-600">
          {{ finishTimeResult.seconds }}
        </p>
        <p class="text-xs text-gray-500 mt-1">秒</p>
      </div>
    </div>
  </div>
</template>
