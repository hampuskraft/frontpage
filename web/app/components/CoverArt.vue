<template>
  <div v-if="icon" :style="{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32em', height: '32em', borderRadius: '6em', backgroundColor: '#ffffff', boxShadow: depth(0.05), color: '#1259a5' }">
    <UIcon mode="svg" :name="subject" :style="{ width: '21em', height: '21em' }" />
  </div>
  <img v-else-if="image" alt="" :src="subject" :style="{ width: `${Math.min(80, width)}em`, height: '50em', objectFit: 'contain' }">
  <div v-else :style="{ color: '#ffffff', fontSize: `${size}em`, fontWeight: 700, fontVariationSettings: '\'wght\' 700', letterSpacing: '-0.02em', lineHeight: 1, textShadow: depth(0.0017), whiteSpace: 'nowrap' }">
    {{ subject }}
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue"

const { subject, width = 128 } = defineProps<{ subject: string, width?: number }>()

const icon = computed(() => subject.startsWith("i-"))
const image = computed(() => /\.(svg|png|webp)$/.test(subject))
const size = computed(() => Math.min(38, width * 0.68, width * 1.2 / subject.length))

function depth(step: number) {
  return Array.from({ length: 60 }, (_, index) => {
    const offset = (index + 1) * step
    return `${offset.toFixed(4)}em ${(offset * 0.75).toFixed(4)}em 0 #86b4e4`
  }).join(", ")
}
</script>
