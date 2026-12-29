<template>
  <UContainer>
    <header class="border-b border-default pt-10 pb-8 lg:pt-16 lg:pb-10">
      <h1 class="type-page text-balance text-highlighted">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p v-if="description" class="type-lead mt-4 text-pretty text-toned">
        {{ description }}
      </p>
      <div v-if="$slots.default" class="mt-6 flex flex-wrap items-center gap-3">
        <slot />
      </div>
    </header>
  </UContainer>
</template>

<script setup lang="ts">
defineProps<{ title?: string, description?: string }>()
</script>
