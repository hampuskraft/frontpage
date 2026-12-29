<script setup lang="ts">
import { en, sv } from "@nuxt/ui/locale"

const { locale } = useI18n()
const head = useLocaleHead({ seo: { canonicalQueries: ["tag", "page"] } })
const uiLocale = computed(() => locale.value === "en" ? en : sv)

useHead(() => ({
  htmlAttrs: {
    lang: head.value.htmlAttrs.lang,
    dir: head.value.htmlAttrs.dir,
  },
  link: head.value.link ?? [],
  meta: [
    { name: "googlebot", content: "notranslate" },
    ...(head.value.meta ?? []),
  ],
}))
</script>

<template>
  <UApp :locale="uiLocale" :scroll-body="false">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
