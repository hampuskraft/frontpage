<template>
  <HomeSection v-if="posts?.length" id="posts" :title="$t('blog.latest')">
    <ol class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <li v-for="post in posts" :key="post.slug" class="md:max-lg:last:hidden">
        <BlogCard heading="h3" :post="post" />
      </li>
    </ol>
    <template #actions>
      <ULink
        class="type-body inline-flex min-h-11 items-center font-medium text-link"
        raw
        :to="localePath('/blog')"
      >
        {{ $t("blog.read_more") }}
      </ULink>
    </template>
  </HomeSection>
</template>

<script setup lang="ts">
const { locale } = useI18n()
const localePath = useLocalePath()

const { data: posts } = await useAsyncData(
  () => `home-blog-${locale.value}`,
  () => queryCollection("blog")
    .where("locale", "=", locale.value)
    .select("title", "description", "date", "slug", "author", "cover")
    .order("date", "DESC")
    .limit(3)
    .all(),
)
</script>
