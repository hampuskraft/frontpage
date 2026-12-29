<template>
  <div>
    <UContentSearchButton
      block
      class="h-11 justify-start text-[0.9375rem] focus-visible:-outline-offset-2!"
      :collapsed="false"
      :label="$t('help.search')"
    />
    <ClientOnly>
      <UContentSearch
        :color-mode="false"
        :fuse="{ fuseOptions: { includeMatches: false, keys: ['text'] } }"
        :groups="groups"
        :placeholder="$t('help.search')"
        :title="$t('help.search')"
        :ui="{ itemLabel: 'whitespace-normal', itemDescription: 'whitespace-normal text-pretty' }"
      >
        <template #empty>
          {{ $t("help.empty") }}
        </template>
      </UContentSearch>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { useHelpArticles } from "./articles"

const { locale } = useI18n()

const topics = await useHelpArticles()
const { data: sections } = await useAsyncData(
  () => `help-search-${locale.value}`,
  () => queryCollectionSearchSections("help")
    .where("path", "IN", topics.value.flatMap(topic => topic.articles.map(article => article.path))),
)

const groups = computed(() => topics.value.map(topic => ({
  id: topic.id,
  label: topic.title,
  items: topic.articles.map(article => ({
    label: article.title,
    description: article.description,
    text: (sections.value ?? [])
      .filter(section => section.id.split("#")[0] === article.path)
      .map(section => `${section.title} ${section.content}`)
      .join(" "),
    to: article.to,
  })),
})))
</script>
