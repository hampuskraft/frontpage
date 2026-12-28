<template>
  <UPageSection
    :description="$t('goals.intro')"
    :features="features"
    :headline="$t('goals.caption')"
    :title="$t('goals.title')"
    :ui="{ features: 'lg:grid-cols-2' }"
  />
</template>

<script setup lang="ts">
const features = computed(() => [
  { icon: "i-mdi-school", title: $t("features.f1.title"), description: $t("features.f1.subtitle") },
  { icon: "i-mdi-server", title: $t("features.f2.title"), description: $t("features.f2.subtitle") },
  { icon: "i-mdi-account-group", title: $t("features.f3.title"), description: $t("features.f3.subtitle") },
  { icon: "i-mdi-file-code", title: $t("features.f4.title"), description: $t("features.f4.subtitle") },
])
</script>
