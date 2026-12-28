<template>
  <UContainer class="pb-16 sm:pb-24">
    <UPageCTA
      orientation="horizontal"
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

      <ul class="grid grid-cols-2 gap-3">
        <li
          v-for="spec in specs"
          :key="spec.label"
          class="rounded-lg bg-default px-3 py-2 ring ring-default"
        >
          <p class="text-lg font-semibold text-highlighted">
            {{ spec.value }}
          </p>
          <p class="text-sm text-muted">
            {{ spec.label }}
          </p>
        </li>
      </ul>
    </UPageCTA>
  </UContainer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const specs = computed(() => [
  { value: $t("vm.threads.value"), label: $t("vm.threads.label") },
  { value: $t("vm.memory.value"), label: $t("vm.memory.label") },
  { value: $t("vm.data.value"), label: $t("vm.data.label") },
  { value: $t("vm.ipv4.value"), label: $t("vm.ipv4.label") },
  { value: $t("vm.ipv6.value"), label: $t("vm.ipv6.label") },
  { value: $t("vm.bgp.value"), label: $t("vm.bgp.label") },
])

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
