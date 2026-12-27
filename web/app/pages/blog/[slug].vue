<template>
  <UPage v-if="post">
    <UPageHeader
      :description="post.description"
      :headline="published"
      :title="post.title"
    >
      <template #links>
        <UButton
          color="neutral"
          icon="i-mdi-arrow-left"
          :label="$t('blog.back')"
          :to="localePath('/blog')"
          variant="outline"
        />
      </template>
    </UPageHeader>

    <UPageBody>
      <div v-if="post.tags?.length" class="mb-6 flex flex-wrap gap-2">
        <UButton
          v-for="name in post.tags"
          :key="name"
          color="neutral"
          size="xs"
          :label="name"
          :to="localePath({ path: '/blog', query: { tag: name } })"
          variant="outline"
        />
      </div>

      <article :lang="language">
        <ContentRenderer :value="post" />
      </article>

      <div class="mt-8 flex flex-wrap items-center gap-1">
        <p class="me-2 text-sm text-muted">
          {{ $t("blog.share") }}
        </p>
        <UButton
          :aria-label="copied ? $t('blog.copied') : $t('blog.share_copy')"
          color="neutral"
          :icon="copied ? 'i-mdi-check' : 'i-mdi-content-copy'"
          size="sm"
          square
          :title="copied ? $t('blog.copied') : $t('blog.share_copy')"
          variant="ghost"
          @click="copyLink"
        />
        <UButton
          v-for="item in shares"
          :key="item.label"
          :aria-label="item.label"
          color="neutral"
          :icon="item.icon"
          rel="noopener noreferrer"
          size="sm"
          square
          target="_blank"
          :title="item.label"
          :to="item.to"
          variant="ghost"
        />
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
const site = useSiteConfig()
const shareUrl = computed(() => new URL(route.path, site.url).href)
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

const shares = computed(() => {
  const url = encodeURIComponent(shareUrl.value)
  const text = encodeURIComponent(title.value)

  return [
    { label: $t("blog.share_x"), icon: "i-fa6-brands:x-twitter", to: `https://x.com/intent/post?url=${url}&text=${text}` },
    { label: $t("blog.share_facebook"), icon: "i-fa6-brands:facebook", to: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: $t("blog.share_linkedin"), icon: "i-mdi-linkedin", to: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  ]
})

function copyLink() {
  void navigator.clipboard.writeText(shareUrl.value).then(() => {
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  })
}

onBeforeUnmount(() => {
  clearTimeout(copiedTimer)
})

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
    datePublished: post.value?.date,
    inLanguage: language.value,
  }),
])
</script>
