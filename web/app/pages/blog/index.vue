<template>
  <UPage :ui="{ center: 'mx-auto w-full max-w-4xl' }">
    <UPageHeader
      :description="$t('pages.blog.description')"
      :title="$t('pages.blog.title')"
    />

    <UPageBody>
      <div v-if="tags.length" class="mb-8 flex flex-wrap gap-2">
        <UButton
          size="xs"
          :color="tag ? 'neutral' : 'primary'"
          icon="i-mdi-format-list-text"
          :label="$t('blog.tags_all')"
          :to="localePath('/blog')"
          :variant="tag ? 'outline' : 'soft'"
        />
        <UButton
          v-for="name in tags"
          :key="name"
          size="xs"
          :color="tag === name ? 'primary' : 'neutral'"
          icon="i-lucide-hash"
          :label="$t(`blog.tags.${name}`)"
          :to="localePath({ path: '/blog', query: { tag: name } })"
          :variant="tag === name ? 'soft' : 'outline'"
        />
      </div>

      <UBlogPosts v-if="visible.length" class="gap-4 lg:gap-y-4" orientation="vertical">
        <UBlogPost
          v-for="post in visible"
          :key="post.slug"
          variant="soft"
          :description="post.description"
          :title="post.title"
          :to="localePath(`/blog/${post.slug}`)"
        >
          <template #authors>
            <div class="flex w-full flex-col items-start gap-2">
              <UUser :avatar="avatarFor(config.users, post.author)" :name="post.author">
                <template #description>
                  <time :datetime="post.date">{{ published(post.date) }}</time>
                </template>
              </UUser>
              <div v-if="post.tags?.length" class="flex flex-wrap gap-2">
                <NuxtLink
                  v-for="name in post.tags"
                  :key="name"
                  class="relative z-10"
                  :to="localePath({ path: '/blog', query: { tag: name } })"
                >
                  <UBadge color="neutral" icon="i-lucide-hash" variant="subtle" :label="$t(`blog.tags.${name}`)" />
                </NuxtLink>
              </div>
            </div>
          </template>
        </UBlogPost>
      </UBlogPosts>

      <UEmpty
        v-else-if="posts"
        :description="tag ? $t('blog.empty_tag') : $t('blog.empty')"
        icon="i-mdi-newspaper"
        :title="$t('pages.blog.title')"
      />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
const { locale, localeProperties } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { config } = await useWebConfig()

const tag = computed(() => typeof route.query.tag === "string" ? route.query.tag : "")

const { data: posts } = await useAsyncData(
  () => `blog-${locale.value}`,
  () => queryCollection("blog")
    .where("locale", "=", locale.value)
    .select("title", "description", "date", "slug", "tags", "author")
    .order("date", "DESC")
    .all(),
  { watch: [locale] },
)

function published(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  if (!year || !month || !day) {
    return date
  }

  const language = localeProperties.value.language || locale.value
  return new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(year, month - 1, day))
}

const tags = computed(() => {
  const names = (posts.value ?? []).flatMap(post => post.tags ?? [])
  return [...new Set(names)].sort()
})

const visible = computed(() => {
  const list = posts.value ?? []
  if (!tag.value) {
    return list
  }

  return list.filter(post => post.tags?.includes(tag.value))
})

const title = computed(() => $t("pages.blog.title"))
const description = computed(() => $t("pages.blog.description"))

useSeoMeta({
  description,
  ogDescription: description,
  ogTitle: title,
  twitterDescription: description,
})

defineOgImage("Page", {
  title: title.value,
  description: description.value,
}, {
  alt: title.value,
})
</script>
