<template>
  <UContainer class="pb-16 sm:pb-24">
    <UPageCTA
      variant="subtle"
      :description="$t('cta.description')"
      :title="$t('cta.title')"
    >
      <template #links>
        <UButton
          color="primary"
          icon="i-mdi-account-plus"
          :label="$t('hero.btn_join')"
          size="lg"
          :to="localePath('/join')"
        />
        <UDropdownMenu :external-icon="false" :items="communities">
          <UButton
            color="neutral"
            :label="$t('hero.btn_community')"
            size="lg"
            trailing-icon="i-mdi-chevron-down"
            variant="outline"
          />
        </UDropdownMenu>
      </template>
    </UPageCTA>
  </UContainer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const communities = computed(() => [[
  { label: $t("hero.bridge"), type: "label" as const },
  {
    label: $t("hero.community.discord"),
    icon: "i-fa6-brands:discord",
    to: "https://go.zyner.org/discord",
    target: "_blank",
  },
  {
    label: $t("hero.community.fluxer"),
    icon: "i-simple-icons:fluxer",
    to: "https://go.zyner.org/fluxer",
    target: "_blank",
  },
]])
</script>
