<script setup lang="ts">
const head = useLocaleHead({ seo: { canonicalQueries: ["tag", "page"] } })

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
  <UApp :scroll-body="false">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
