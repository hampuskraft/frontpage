<template>
  <div :style="{ display: 'flex', position: 'relative', width: '1200px', height: '630px', fontSize: '10px', color: '#ffffff', ...coverBackground }">
    <svg height="110" preserveAspectRatio="none" style="position: absolute; left: 0; bottom: 0" viewBox="0 0 1200 110" width="1200">
      <path d="M0 48c150-44 300-44 450-12s300 48 450 12 210-32 300-12v74H0z" fill="#0d467f" />
    </svg>

    <div :style="{ display: 'flex', flexDirection: 'column', width: subject ? '700px' : '1056px', paddingLeft: '72px', paddingTop: '64px' }">
      <div style="display: flex; align-items: center; height: 64px">
        <AppLogo style="width: 60px; height: 60px; border-radius: 12px" />
        <div style="margin-left: 20px; font-size: 38px; font-variation-settings: 'wght' 600">Zyner</div>
      </div>
      <div style="display: flex; flex-direction: column; justify-content: center; height: 350px">
        <div :style="{ fontSize: title.length > 40 ? '56px' : '68px', fontVariationSettings: '\'wght\' 650', lineHeight: 1.1, letterSpacing: '-0.02em', textWrap: 'balance' }">{{ title }}</div>
        <div v-if="description" style="display: block; margin-top: 24px; font-size: 30px; line-height: 1.4; color: #dbeafb; line-clamp: 3; text-overflow: ellipsis">{{ description }}</div>
      </div>
    </div>

    <div v-if="subject" style="display: flex; align-items: center; justify-content: center; position: absolute; left: 760px; top: 90px; width: 400px; height: 400px">
      <CoverArt :subject="subject" :width="48" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { coverBackground } from "~/utils/cover"

defineProps<{ title: string, description?: string, subject?: string }>()
</script>
