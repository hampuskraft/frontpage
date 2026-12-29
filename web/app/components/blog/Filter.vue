<template>
  <div class="relative flex items-center justify-between gap-y-3" :class="folded ? 'gap-x-2' : 'flex-wrap gap-x-6'">
    <nav :aria-label="$t('blog.topics')" class="min-w-0">
      <ul class="flex gap-2" :class="{ 'flex-wrap': !folded }">
        <li v-for="item in chips" :key="item.name" :class="{ 'max-lg:hidden': folded && item.name, 'shrink-0': folded }">
          <NuxtLink
            :aria-current="item.name === tag ? 'page' : undefined"
            :class="[chip, item.name === tag ? 'bg-inverted text-inverted' : idle]"
            :to="item.to"
          >
            {{ item.label }}
            <span class="tabular-nums" :class="{ 'text-muted': item.name !== tag }">{{ item.count }}</span>
          </NuxtLink>
        </li>
        <li v-if="folded" class="min-w-0">
          <details ref="panel" class="group" @keydown.esc="close">
            <summary
              class="list-none [&::-webkit-details-marker]:hidden"
              :class="[chip, active ? 'max-lg:bg-inverted max-lg:text-inverted' : idle, active && (shown ? 'lg:bg-elevated lg:text-toned lg:hover:bg-accented lg:hover:text-highlighted' : 'lg:bg-inverted lg:text-inverted')]"
            >
              <span :class="active && (shown ? 'max-lg:sr-only' : 'sr-only')">{{ $t("blog.topics") }}</span>
              <span v-if="active" class="max-w-40 min-w-0 truncate" :class="{ 'lg:hidden': shown }">{{ active.label }}</span>
              <UIcon class="size-4 shrink-0 group-open:rotate-180" name="i-ph-caret-down" />
            </summary>
            <ul class="absolute inset-x-0 top-full z-20 mt-2 grid max-h-[60vh] overflow-y-auto overscroll-contain rounded-xl border border-accented bg-default p-2 shadow-lg sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              <li v-for="item in items" :key="item.name">
                <NuxtLink
                  :aria-current="item.name === tag ? 'page' : undefined"
                  class="type-small flex min-h-11 items-center justify-between gap-2 rounded-md px-3 py-2 transition-colors"
                  :class="item.name === tag ? 'bg-inverted text-inverted' : 'text-toned hover:bg-elevated hover:text-highlighted'"
                  :to="item.to"
                  @click="close"
                >
                  <span class="min-w-0 wrap-break-word">{{ item.label }}</span>
                  <span class="tabular-nums" :class="{ 'text-muted': item.name !== tag }">{{ item.count }}</span>
                </NuxtLink>
              </li>
            </ul>
          </details>
        </li>
      </ul>
    </nav>
    <BlogFeedLink :compact="folded" />
  </div>
</template>

<script setup lang="ts">
const chip = "type-small flex min-h-11 items-center gap-2 rounded-md px-4 font-medium transition-colors"
const idle = "bg-elevated text-toned hover:bg-accented hover:text-highlighted"

const { tag, topics, total } = defineProps<{
  tag: string
  topics: { name: string, count: number }[]
  total: number
}>()

const { locale } = useI18n()
const localePath = useLocalePath()
const panel = useTemplateRef("panel")

const folded = computed(() => topics.length > 6)
const items = computed(() => topics
  .map(topic => ({
    ...topic,
    label: $t(`blog.tags.${topic.name}`),
    to: localePath({ path: "/blog", query: { tag: topic.name } }),
  }))
  .sort((a, b) => a.label.localeCompare(b.label, locale.value)))
const chips = computed(() => {
  const top = items.value.toSorted((a, b) => b.count - a.count).slice(0, folded.value ? 4 : 6)

  return [
    { name: "", label: $t("blog.tags_all"), count: total, to: localePath("/blog") },
    ...items.value.filter(item => top.includes(item)),
  ]
})
const active = computed(() => items.value.find(item => item.name === tag))
const shown = computed(() => chips.value.some(item => item.name && item.name === tag))

function close() {
  if (panel.value?.open) {
    panel.value.open = false
    panel.value.querySelector("summary")?.focus({ preventScroll: true })
  }
}

function closeOutside(event: Event) {
  if (panel.value && !panel.value.contains(event.target as Node)) {
    panel.value.open = false
  }
}

onMounted(() => document.addEventListener("click", closeOutside))
onBeforeUnmount(() => document.removeEventListener("click", closeOutside))
</script>
