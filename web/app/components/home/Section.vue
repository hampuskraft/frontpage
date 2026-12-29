<template>
  <section :aria-labelledby="id" class="py-10 md:py-12 lg:py-16">
    <UContainer>
      <div class="mx-auto max-w-2xl text-center">
        <h2 :id="id" class="type-section text-balance text-highlighted">
          {{ title }}
        </h2>
        <p v-if="description" class="type-lead mt-4 text-balance text-toned lg:mt-5">
          {{ keepHyphens(description) }}
        </p>
      </div>
      <div v-if="$slots.default" class="mt-8 md:mt-10 lg:mt-12">
        <slot />
      </div>
      <div v-if="$slots.actions" class="mt-8 flex flex-col items-center gap-3 text-center md:mt-10 lg:mt-12">
        <slot name="actions" />
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
defineProps<{ id: string, title: string, description?: string }>()
</script>
