<script setup lang="ts">
const { title = "Zyner", description = "" } = defineProps<{
  title?: string
  description?: string
}>()
</script>

<template>
  <div class="flex h-full w-full flex-col justify-center bg-slate-950 px-20">
    <div class="flex items-center">
      <img
        alt=""
        class="rounded-lg"
        height="72"
        src="https://s3.zyner.org/brand/logo.svg"
        width="72"
      >
      <p class="ml-5 text-4xl font-medium text-white">
        Zyner
      </p>
    </div>
    <h1 class="mt-10 text-7xl font-semibold tracking-tight text-white">
      {{ title }}
    </h1>
    <div class="mt-8 h-1 w-16 bg-blue-500" />
    <p v-if="description" class="mt-8 text-3xl leading-snug text-slate-300">
      {{ description }}
    </p>
  </div>
</template>
