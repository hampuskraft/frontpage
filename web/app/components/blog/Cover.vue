<template>
  <div aria-hidden="true" class="@container aspect-video w-full overflow-hidden rounded-lg">
    <div class="flex size-full items-center justify-center text-[calc(100cqw/128)]" :style="coverBackground">
      <CoverArt v-if="subject" :subject="subject" />
      <AppLogo v-else class="size-[34em]" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ subject?: string }>()
</script>
