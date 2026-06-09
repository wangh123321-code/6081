<script setup lang="ts">
import { RotateCcw, Footprints, Info } from 'lucide-vue-next'
import ModeTabs from '@/components/ModeTabs.vue'
import DistanceSelector from '@/components/DistanceSelector.vue'
import TimeInput from '@/components/TimeInput.vue'
import PaceInput from '@/components/PaceInput.vue'
import ResultDisplay from '@/components/ResultDisplay.vue'
import { usePaceCalculator } from '@/composables/usePaceCalculator'

const {
  mode,
  distance,
  customDistance,
  useCustomDistance,
  timeInput,
  paceInput,
  paceResult,
  finishTimeResult,
  errorMessage,
  effectiveDistance,
  canCalculate,
  comparisonMode,
  comparisonItems,
  comparisonResults,
  setMode,
  setDistance,
  setCustomDistance,
  calculate,
  reset,
  copyResult,
  toggleComparisonMode,
  toggleComparisonItem,
} = usePaceCalculator()
</script>

<template>
  <div class="min-h-screen py-6 px-4 md:py-12">
    <div class="max-w-md mx-auto space-y-6">
      <header class="text-center mb-8 animate-fade-in-up">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-600 mb-4 shadow-lg shadow-primary-500/30">
          <Footprints class="w-8 h-8 text-white" />
        </div>
        <h1 class="text-3xl font-bold text-gray-800 mb-2">跑步配速计算器</h1>
        <p class="text-gray-500 text-sm">快速换算配速与完赛时间，跑步训练好帮手</p>
      </header>

      <div class="card p-6 space-y-6">
        <ModeTabs v-model="mode" @update:model-value="setMode" />

        <div class="h-px bg-gray-100"></div>

        <DistanceSelector
          :distance="distance"
          :custom-distance="customDistance"
          :use-custom-distance="useCustomDistance"
          @update:distance="setDistance"
          @update:custom-distance="setCustomDistance"
        />

        <div class="h-px bg-gray-100"></div>

        <TimeInput
          v-if="mode === 'pace'"
          v-model="timeInput"
        />
        <PaceInput
          v-else
          v-model="paceInput"
        />

        <div
          v-if="errorMessage"
          class="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium flex items-center gap-2"
        >
          <Info class="w-5 h-5 flex-shrink-0" />
          {{ errorMessage }}
        </div>

        <button
          class="btn-primary text-lg"
          :class="{ 'opacity-50 cursor-not-allowed': !canCalculate }"
          :disabled="!canCalculate"
          @click="calculate"
        >
          {{ mode === 'pace' ? '计算配速' : '计算完赛时间' }}
        </button>

        <button
          class="flex items-center justify-center gap-2 w-full py-3 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
          @click="reset"
        >
          <RotateCcw class="w-4 h-4" />
          重置
        </button>
      </div>

      <ResultDisplay
        :mode="mode"
        :pace-result="paceResult"
        :finish-time-result="finishTimeResult"
        :distance="effectiveDistance"
        :comparison-mode="comparisonMode"
        :comparison-items="comparisonItems"
        :comparison-results="comparisonResults"
        @copy="copyResult"
        @toggle-comparison-mode="toggleComparisonMode"
        @toggle-comparison-item="toggleComparisonItem"
      />

      <div class="text-center text-xs text-gray-400 mt-8 pb-6">
        <p>所有计算均在本地完成，数据不上传服务器</p>
        <p class="mt-1">© 2024 跑步配速计算器</p>
      </div>
    </div>
  </div>
</template>
