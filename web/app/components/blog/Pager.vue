<template>
  <nav :aria-label="$t('blog.pages')" class="grid grid-cols-2 items-center gap-x-4 gap-y-3 sm:grid-cols-3">
    <UButton
      v-if="page > 1"
      class="min-h-11 px-4 sm:justify-self-start"
      color="neutral"
      :label="$t('blog.previous')"
      rel="prev"
      :to="link(page - 1)"
      variant="soft"
      @click="emit('change')"
    />
    <p class="type-small text-center text-toned tabular-nums max-sm:col-span-2 max-sm:row-start-1 sm:col-start-2">
      {{ $t("blog.page", { page, pages }) }}
    </p>
    <UButton
      v-if="page < pages"
      class="col-start-2 min-h-11 px-4 sm:col-start-3 sm:justify-self-end"
      color="neutral"
      :label="$t('blog.next')"
      rel="next"
      :to="link(page + 1)"
      variant="soft"
      @click="emit('change')"
    />
  </nav>
</template>

<script setup lang="ts">
const { tag } = defineProps<{
  page: number
  pages: number
  tag: string
}>()
const emit = defineEmits<{ change: [] }>()

const localePath = useLocalePath()

function link(page: number) {
  return localePath({
    path: "/blog",
    query: { tag: tag || undefined, page: page > 1 ? page : undefined },
    hash: "#posts",
  })
}
</script>
