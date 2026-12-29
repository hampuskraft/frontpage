<template>
  <NuxtLink
    class="type-small inline-flex min-h-11 min-w-11 shrink-0 justify-end items-center gap-2 text-toned underline-offset-3 hover:text-highlighted hover:underline"
    external
    :to="path"
    type="application/rss+xml"
  >
    <UIcon class="size-5 shrink-0 text-muted" name="i-ph-rss" />
    <span :class="{ 'max-sm:sr-only': compact }">{{ $t("blog.rss") }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{ compact?: boolean }>()

const localePath = useLocalePath()
const site = useSiteConfig()
const path = computed(() => `${localePath("/blog")}/rss.xml`)

useHead(() => ({
  link: [{
    key: "blog-feed",
    rel: "alternate",
    type: "application/rss+xml",
    title: `${$t("pages.blog.title")} - Zyner`,
    href: new URL(path.value, site.url).href,
  }],
}))
</script>
