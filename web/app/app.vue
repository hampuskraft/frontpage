<script setup lang="ts">
useHead({
  meta: [{ name: "googlebot", content: "notranslate" }],
})
</script>

<template>
  <UApp :scroll-body="false">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
