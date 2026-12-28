<template>
  <section v-if="posts?.length" class="py-16 lg:py-24">
    <div class="grid gap-10 md:grid-cols-3 md:items-start">
      <div class="min-w-0">
        <UPageHeader
          class="border-0 py-0"
          :as="{ title: 'h2' }"
          :description="$t('pages.blog.description')"
          :headline="$t('pages.blog.title')"
          :title="$t('blog.latest')"
        />

        <UButton
          class="mt-6"
          color="neutral"
          variant="outline"
          :to="localePath('/blog')"
        >
          {{ $t("blog.back") }}
        </UButton>
      </div>

      <div class="md:col-span-2">
        <UBlogPosts class="gap-4 lg:gap-y-4" orientation="vertical">
          <UBlogPost
            v-for="post in posts"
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
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale, localeProperties } = useI18n()
const localePath = useLocalePath()
const { config } = await useWebConfig()

function published(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  if (!year || !month || !day) {
    return date
  }

  const language = localeProperties.value.language || locale.value
  return new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(year, month - 1, day))
}

const { data: posts } = await useAsyncData(
  () => `home-blog-${locale.value}`,
  () => queryCollection("blog")
    .where("locale", "=", locale.value)
    .select("title", "description", "date", "slug", "tags", "author")
    .order("date", "DESC")
    .limit(3)
    .all(),
  { watch: [locale] },
)
</script>
