<script setup lang="ts">
import type { NuxtError } from "#app"
import { en, sv } from "@nuxt/ui/locale"

const props = defineProps<{
  error: NuxtError
}>()

const route = useRoute()
const localePath = useLocalePath()
const { locale, localeProperties } = useI18n()
const uiLocale = computed(() => locale.value === "en" ? en : sv)

const missing = computed(() => props.error.statusCode === 404)
const missingPost = computed(() => missing.value && String(route.name ?? "").startsWith("blog-slug"))

const title = computed(() => missing.value ? $t("error_page.missing") : $t("error_page.failed"))
const description = computed(() => {
  if (missingPost.value) {
    return $t("blog.missing")
  }

  return missing.value ? $t("error_page.missing_help") : $t("error_page.failed_help")
})

useSeoMeta({ description })

useHead(() => ({
  title: title.value,
  htmlAttrs: { lang: localeProperties.value.language },
}))

const links = computed(() => [
  { label: $t("nav.blog"), to: localePath("/blog") },
  { label: $t("nav.timeline"), to: localePath("/timeline") },
  { label: $t("nav.about"), to: localePath("/statutes") },
  { label: $t("nav.join"), to: localePath("/join") },
])
</script>

<template>
  <UApp :locale="uiLocale" :scroll-body="false">
    <NuxtLayout>
      <AppPageHeader :description="description" :title="title">
        <UButton external size="xl" :label="$t('error_page.home')" :to="localePath('/')" />
      </AppPageHeader>

      <AppPageBody>
        <template #aside>
          <p class="type-small text-muted">
            {{ $t("error_page.code", { code: error.statusCode }) }}
          </p>
        </template>

        <nav :aria-label="$t('footer.pages')">
          <ul>
            <li v-for="link in links" :key="link.to" class="border-t border-default first:border-t-0 first:[&>a]:pt-0 last:[&>a]:pb-0">
              <ULink
                class="group flex items-center justify-between gap-4 py-5"
                external
                raw
                :to="link.to"
              >
                <span class="type-item text-highlighted">{{ link.label }}</span>
                <UIcon class="size-5 shrink-0 text-muted transition-colors duration-200 ease-out group-hover:text-highlighted" name="i-ph-caret-right" />
              </ULink>
            </li>
          </ul>
        </nav>
      </AppPageBody>
    </NuxtLayout>
  </UApp>
</template>
