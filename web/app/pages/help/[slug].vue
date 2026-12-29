<template>
  <div v-if="article">
    <AppPageHeader :description="keepHyphens(article.description)" :title="keepHyphens(article.title)" />

    <AppPageBody class="max-lg:block max-lg:[&>:first-child]:hidden">
      <template #aside>
        <HelpSearch />
        <nav :aria-label="$t('help.menu')" class="mt-6 space-y-5">
          <div v-for="topic in topics" :key="topic.id">
            <p :id="`menu-${topic.id}`" class="type-small font-semibold text-highlighted">
              {{ topic.title }}
            </p>
            <ul :aria-labelledby="`menu-${topic.id}`" class="mt-1">
              <li v-for="item in topic.articles" :key="item.to">
                <ULink
                  :aria-current="item.slug === slug ? 'page' : undefined"
                  class="block py-1.5 text-[0.9375rem] leading-5 text-pretty transition-colors"
                  :class="item.slug === slug ? 'text-primary' : 'text-toned hover:text-highlighted'"
                  raw
                  :to="item.to"
                >
                  {{ keepHyphens(item.title) }}
                </ULink>
              </li>
            </ul>
          </div>
        </nav>
      </template>

      <div class="max-w-[42rem]">
        <AppLanguageNotice class="mb-8" :language="article.locale" />
        <article class="article-text" :lang="foreignLanguage(article.locale)">
          <ContentRenderer :value="article" />
        </article>

        <section aria-labelledby="more-questions" class="mt-12 lg:mt-16">
          <h2 id="more-questions" class="type-group mb-4 text-highlighted">
            {{ $t("help.more") }}
          </h2>
          <HelpQuestions :articles="related" />
          <UButton
            class="mt-6 max-sm:w-full"
            color="neutral"
            :label="$t('help.all')"
            size="xl"
            :to="localePath('/help')"
            variant="soft"
          />
        </section>
      </div>
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
import { useHelpArticles } from "~/components/help/articles"

const { locale, defaultLocale } = useI18n()
const localePath = useLocalePath()
const { foreignLanguage } = useLanguages()
const setAvailableLanguages = useAvailableLanguages()
const route = useRoute()

const slug = String(route.params.slug)

const { data } = await useAsyncData(
  () => `help-${locale.value}-${slug}`,
  async () => pickTranslation(
    await queryCollection("help").where("slug", "=", slug).all(),
    [locale.value, defaultLocale],
  ),
)
const article = computed(() => data.value?.item)

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: "Not Found", fatal: true })
}

setAvailableLanguages(article.value.locale, data.value?.languages ?? [])

const topics = await useHelpArticles()
const related = computed(() => topics.value
  .find(topic => topic.id === article.value?.category)
  ?.articles.filter(item => item.slug !== slug) ?? [])

const title = computed(() => article.value?.title ?? "")
const description = computed(() => article.value?.description ?? "")

usePageSeo({ title, description, cover: "i-ph-question-fill" })

useSchemaOrg([
  defineWebPage({ "@type": "FAQPage" }),
  defineQuestion({ name: title.value, acceptedAnswer: description.value }),
  defineBreadcrumb({
    itemListElement: [
      { name: $t("pages.help.title"), item: localePath("/help") },
      { name: title.value },
    ],
  }),
])
</script>
