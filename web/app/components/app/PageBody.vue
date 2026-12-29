<template>
  <UContainer>
    <div v-bind="$attrs" class="grid gap-y-10 py-10 md:py-12 lg:grid-cols-4 lg:gap-x-12 lg:py-16">
      <div v-if="$slots.aside" class="min-w-0">
        <div class="lg:sticky lg:-m-1 lg:p-1 lg:top-[calc(var(--ui-header-height)+2rem)] lg:max-h-[calc(100dvh-var(--ui-header-height)-4rem)] lg:overflow-y-auto">
          <slot name="aside" />
        </div>
      </div>
      <div class="min-w-0" :class="$slots.aside ? 'lg:col-span-3' : 'lg:col-span-4'">
        <slot />
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })
</script>
