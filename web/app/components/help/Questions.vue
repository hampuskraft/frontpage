<template>
  <ul class="divide-y divide-default overflow-hidden rounded-xl border border-default bg-muted">
    <li v-for="article in articles" :key="article.to">
      <ULink
        class="group flex min-h-14 items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 ease-out hover:bg-elevated [--focus-offset:-2px]"
        raw
        :to="article.to"
      >
        <span class="type-body text-pretty text-highlighted" :lang="foreignLanguage(article.locale)">{{ keepHyphens(article.title) }}</span>
        <UIcon class="size-4 shrink-0 text-muted transition-colors duration-200 ease-out group-hover:text-highlighted" name="i-ph-caret-right" />
      </ULink>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ articles: { title: string, locale: string, to: string }[] }>()

const { foreignLanguage } = useLanguages()
</script>
