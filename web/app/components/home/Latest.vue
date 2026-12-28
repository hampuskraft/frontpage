<template>
  <UPageSection
    v-if="posts?.length"
    :description="$t('pages.blog.description')"
    :headline="$t('pages.blog.title')"
    :title="$t('blog.latest')"
  >
    <div v-if="lead" class="grid items-start gap-10 text-start lg:grid-cols-2">
      <UCard variant="soft">
        <article>
          <ULink class="text-3xl font-bold tracking-tight text-highlighted" :to="localePath(`/blog/${lead.slug}`)">
            {{ lead.title }}
          </ULink>
          <p class="mt-3 text-lg text-pretty text-toned">
            {{ lead.description }}
          </p>
          <div class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <UUser size="sm" :avatar="avatarFor(config.users, lead.author)" :name="lead.author">
              <template #description>
                <time :datetime="lead.date">{{ published(lead.date) }}</time>
              </template>
            </UUser>
            <NuxtLink
              v-for="name in lead.tags || []"
              :key="name"
              :to="localePath({ path: '/blog', query: { tag: name } })"
            >
              <UBadge color="neutral" icon="i-lucide-hash" variant="subtle" :label="$t(`blog.tags.${name}`)" />
            </NuxtLink>
          </div>
        </article>
      </UCard>

      <div class="flex flex-col gap-3">
        <UCard
          v-for="post in rest"
          :key="post.slug"
          variant="outline"
        >
          <ULink class="text-lg font-semibold text-highlighted" :to="localePath(`/blog/${post.slug}`)">
            {{ post.title }}
          </ULink>
          <p class="mt-1 text-sm text-muted">
            <time :datetime="post.date">{{ published(post.date) }}</time>
          </p>
        </UCard>
        <UButton
          class="self-start px-0"
          color="neutral"
          trailing-icon="i-lucide-arrow-right"
          variant="link"
          :label="$t('blog.back')"
          :to="localePath('/blog')"
        />
      </div>
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
const { locale, localeProperties } = useI18n()
const localePath = useLocalePath()
const { config } = await useWebConfig()

const lead = computed(() => posts.value?.[0])
const rest = computed(() => posts.value?.slice(1) ?? [])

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
