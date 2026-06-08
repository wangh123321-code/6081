import type { TimeInput, PaceInput, PaceResult, FinishTimeResult } from '@/types'

export function padZero(num: number): string {
  return num.toString().padStart(2, '0')
}

export function timeToTotalSeconds(time: TimeInput): number {
  return time.hours * 3600 + time.minutes * 60 + time.seconds
}

export function paceToTotalSeconds(pace: PaceInput): number {
  return pace.minutes * 60 + pace.seconds
}

export function formatPace(totalSecondsPerKm: number): PaceResult {
  const totalSeconds = Math.round(totalSecondsPerKm)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return {
    minutes,
    seconds,
    formatted: `${minutes}'${padZero(seconds)}"/公里`,
    totalSeconds,
  }
}

export function formatFinishTime(totalSeconds: number): FinishTimeResult {
  const total = Math.round(totalSeconds)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  return {
    hours,
    minutes,
    seconds,
    formatted: `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`,
    totalSeconds: total,
  }
}

export function validatePaceInput(pace: PaceInput): boolean {
  return pace.minutes >= 0 && pace.minutes < 60 && pace.seconds >= 0 && pace.seconds < 60
}

export function validateTimeInput(time: TimeInput): boolean {
  return (
    time.hours >= 0 &&
    time.minutes >= 0 &&
    time.minutes < 60 &&
    time.seconds >= 0 &&
    time.seconds < 60 &&
    (time.hours > 0 || time.minutes > 0 || time.seconds > 0)
  )
}

export function validateDistance(distance: number): boolean {
  return distance > 0 && distance <= 1000
}
