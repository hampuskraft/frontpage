<template>
  <div>
    <AppPageHeader :description="description" :title="title">
      <HelpSearch class="w-full sm:w-96" />
    </AppPageHeader>

    <AppPageBody>
      <div class="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-y-16">
        <section v-for="topic in topics" :key="topic.id" :aria-labelledby="topic.id">
          <h2 :id="topic.id" class="type-group mb-4 text-highlighted">
            {{ topic.title }}
          </h2>
          <HelpQuestions :articles="topic.articles" />
        </section>
      </div>

      <p class="type-body mt-12 text-center text-balance text-toned lg:mt-16">
        {{ $t("help.contact") }}
        <ULink class="text-link" to="mailto:support@zyner.org">support@zyner.org</ULink>.
      </p>
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
import { useHelpArticles } from "~/components/help/articles"

const topics = await useHelpArticles()

const title = computed(() => $t("pages.help.title"))
const description = computed(() => $t("pages.help.description"))

usePageSeo({ title, description, cover: "i-ph-question-fill" })

useSchemaOrg([
  defineWebPage({ "@type": "CollectionPage" }),
])
</script>
