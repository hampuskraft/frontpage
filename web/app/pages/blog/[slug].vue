<template>
  <UPage v-if="post">
    <UPageHeader
      :description="post.description"
      :title="post.title"
      :ui="{ headline: 'mb-4' }"
    >
      <template #headline>
        <UButton
          class="p-0"
          color="neutral"
          icon="i-mdi-arrow-left"
          :label="$t('blog.back')"
          size="sm"
          :to="localePath('/blog')"
          variant="link"
        />
      </template>

      <div class="mt-6 flex items-center gap-3">
        <UAvatar
          v-if="authorAvatar"
          :alt="authorAvatar.alt"
          class="size-10"
          :src="authorAvatar.src"
        />
        <div class="min-w-0">
          <p class="text-sm font-semibold text-highlighted">
            {{ post.author }}
          </p>
          <p class="mt-1 text-sm text-muted">
            {{ published }}
          </p>
        </div>
      </div>
    </UPageHeader>

    <UPageBody>
      <article :lang="language">
        <ContentRenderer :value="post" />
      </article>

      <div class="mt-8 flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
        <BlogShare :title="post.title" />
        <div v-if="post.tags?.length" class="flex max-w-full flex-wrap gap-2 md:ms-auto md:justify-end">
          <NuxtLink
            v-for="name in post.tags"
            :key="name"
            :to="localePath({ path: '/blog', query: { tag: name } })"
          >
            <UBadge color="primary" icon="i-lucide-hash" size="lg" variant="soft" :label="$t(`blog.tags.${name}`)" />
          </NuxtLink>
        </div>
      </div>

      <UContentSurround class="mt-8" :surround="surround" />
    </UPageBody>

    <template #right>
      <UContentToc
        highlight
        highlight-variant="circuit"
        :links="post.body?.toc?.links ?? []"
      />
    </template>
  </UPage>
</template>

<script setup lang="ts">
const { locale, localeProperties } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { config } = await useWebConfig()

const slug = computed(() => {
  const value = route.params.slug
  return typeof value === "string" ? value : ""
})

const { data: post } = await useAsyncData(
  () => `blog-post-${locale.value}-${slug.value}`,
  () => queryCollection("blog")
    .where("locale", "=", locale.value)
    .where("slug", "=", slug.value)
    .first(),
)

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: $t("blog.missing"),
    fatal: true,
  })
}

const { data: neighbors } = await useAsyncData(
  () => `blog-neighbors-${locale.value}`,
  () => queryCollection("blog")
    .where("locale", "=", locale.value)
    .select("title", "description", "slug", "date")
    .order("date", "ASC")
    .all(),
)

const published = computed(() => {
  const date = post.value?.date
  if (!date) {
    return ""
  }

  const [year, month, day] = date.split("-").map(Number)
  if (!year || !month || !day) {
    return date
  }

  return new Intl.DateTimeFormat(localeProperties.value.language, { dateStyle: "long" }).format(new Date(year, month - 1, day))
})

const surround = computed(() => {
  const list = neighbors.value ?? []
  const index = list.findIndex(item => item.slug === slug.value)
  const earlier = index > 0 ? list[index - 1] : undefined
  const later = index >= 0 ? list[index + 1] : undefined

  return [
    earlier
      ? { title: earlier.title, description: earlier.description, path: localePath(`/blog/${earlier.slug}`) }
      : undefined,
    later
      ? { title: later.title, description: later.description, path: localePath(`/blog/${later.slug}`) }
      : undefined,
  ]
})

const title = computed(() => post.value?.title ?? "")
const description = computed(() => post.value?.description ?? "")
const language = computed(() => locale.value === "sv" ? "sv-SE" : "en-US")

const authorAvatar = computed(() => avatarFor(config.value.users, post.value?.author))

useSeoMeta({
  title,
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

useSchemaOrg([
  defineArticle({
    headline: title.value,
    description: description.value,
    author: {
      image: authorAvatar.value?.src,
      name: post.value?.author,
    },
    datePublished: post.value?.date,
    inLanguage: language.value,
  }),
])
</script>
