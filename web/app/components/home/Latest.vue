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
        <UBlogPosts>
          <UBlogPost
            v-for="post in posts"
            :key="post.slug"
            :authors="[{ avatar: avatarFor(config.users, post.author), name: post.author }]"
            :date="post.date"
            :description="post.description"
            :title="post.title"
            :to="localePath(`/blog/${post.slug}`)"
          >
            <template #badge>
              <NuxtLink
                v-for="name in post.tags"
                :key="name"
                class="relative z-10"
                :to="localePath({ path: '/blog', query: { tag: name } })"
              >
                <UBadge color="neutral" icon="i-lucide-hash" variant="subtle" :label="$t(`blog.tags.${name}`)" />
              </NuxtLink>
            </template>
          </UBlogPost>
        </UBlogPosts>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const localePath = useLocalePath()
const { config } = await useWebConfig()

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
