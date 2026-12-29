<template>
  <ul v-if="topics?.length" class="flex flex-wrap gap-2">
    <li v-for="name in topics" :key="name">
      <NuxtLink
        class="type-small flex min-h-11 items-center rounded-md bg-elevated px-4 font-medium text-toned transition-colors hover:bg-accented hover:text-highlighted"
        :to="localePath({ path: '/blog', query: { tag: name } })"
      >
        {{ $t(`blog.tags.${name}`) }}
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  topics?: string[]
}>()

const localePath = useLocalePath()
</script>
