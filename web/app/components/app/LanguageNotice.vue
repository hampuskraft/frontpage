<template>
  <p v-if="language !== locale" class="type-small flex items-start gap-3 rounded-lg bg-elevated px-4 py-3 text-toned">
    <UIcon class="mt-0.5 size-5 shrink-0" name="i-ph-translate" />
    {{ $t("fallback.notice", { language: languageName(language) }) }}
  </p>
</template>

<script setup lang="ts">
defineProps<{ language: string }>()

const { locale } = useI18n()
const { languageName } = useLanguages()
</script>
