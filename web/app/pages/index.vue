<script setup lang="ts">
const title = computed(() => $t("pages.index.title"))
const description = computed(() => $t("pages.index.description"))

usePageSeo({ title, description })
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
