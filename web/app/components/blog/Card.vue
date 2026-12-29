<template>
  <article class="group relative flex h-full flex-col overflow-hidden rounded-xl border border-default bg-muted transition-colors duration-200 ease-out hover:border-accented hover:bg-elevated has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary">
    <BlogCover class="rounded-none" :subject="post.cover" />
    <div class="flex flex-1 flex-col p-5 lg:p-6">
      <div :lang="foreignLanguage(post.locale)">
        <component :is="heading" class="type-item text-pretty text-highlighted">
          <NuxtLink class="outline-none! after:absolute after:inset-0" :to="localePath(`/blog/${post.slug}`)">
            {{ keepHyphens(post.title) }}
          </NuxtLink>
        </component>
        <p class="type-body mt-1 mb-6 text-pretty text-toned">
          {{ keepHyphens(post.description) }}
        </p>
      </div>
      <BlogByline class="mt-auto" :author="post.author" :date="post.date" :language="post.locale" />
    </div>
  </article>
</template>

<script setup lang="ts">
const { heading = "h2" } = defineProps<{
  post: { title: string, description: string, slug: string, locale: string, date: string, author: string, cover?: string }
  heading?: "h2" | "h3"
}>()

const localePath = useLocalePath()
const { foreignLanguage } = useLanguages()
</script>
