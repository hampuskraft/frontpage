<script setup lang="ts">
definePageMeta({
  contained: false,
})

const title = computed(() => $t("pages.index.title"))
const description = computed(() => $t("pages.index.description"))

useSeoMeta({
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
</script>

<template>
  <HomeHero />
  <HomeMembership />
  <HomeVm />
  <HomeServices />
  <HomeGoals />
  <HomeLatest />
  <HomePartners />
  <HomeTeam />
  <HomeCta />
</template>
