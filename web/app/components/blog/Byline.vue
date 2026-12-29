<template>
  <div class="flex items-center gap-3">
    <UAvatar
      :alt="avatar ? '' : author"
      class="size-10 shrink-0 bg-elevated text-sm"
      :src="avatar?.src"
      :ui="{ image: 'object-[50%_25%]', fallback: 'text-toned' }"
    />
    <div class="type-small min-w-0">
      <p class="font-semibold text-highlighted">
        {{ author }}
      </p>
      <p class="text-muted">
        <BlogDate :date="date" /><template v-if="minutes">, {{ $t("blog.reading_time", { minutes }) }}</template><template v-if="language && language !== locale">, {{ $t("fallback.short", { language: languageName(language) }) }}</template>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  author: string
  date: string
  minutes?: number
  language?: string
}>()

const { locale } = useI18n()
const { languageName } = useLanguages()
const { config } = await useWebConfig()
const avatar = computed(() => avatarFor(config.value.users, props.author))
</script>
