<template>
  <UPageSection
    :description="$t('services.intro')"
    :headline="$t('services.caption')"
    :title="$t('services.title')"
  >
    <div class="flex flex-col gap-3">
      <UPageGrid class="grid-cols-2 gap-3 lg:grid-cols-4">
        <UButton
          v-for="service in services"
          :key="service.href"
          block
          class="h-full items-start justify-start whitespace-normal px-4 py-4 text-start"
          color="neutral"
          target="_blank"
          trailing-icon="i-lucide-arrow-up-right"
          variant="outline"
          :to="service.href"
        >
          <span class="flex min-w-0 flex-1 flex-col items-start gap-1">
            <span class="flex items-center gap-2 font-semibold text-highlighted">
              <UIcon class="size-5 shrink-0" :name="service.mark" />
              {{ service.label }}
            </span>
            <span class="text-sm text-pretty font-normal text-muted">{{ service.summary }}</span>
            <span class="text-sm font-normal text-primary">{{ service.open }}</span>
          </span>
        </UButton>
      </UPageGrid>
      <UButton
        class="self-start px-0"
        color="neutral"
        trailing-icon="i-lucide-arrow-right"
        variant="link"
        :label="$t('services.btn_request')"
        :to="localePath('/join')"
      />
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const services = computed(() => [
  {
    label: $t("services.zipline_title"),
    summary: $t("services.zipline_summary"),
    open: $t("services.open", { host: "share.zyner.org" }),
    href: "https://share.zyner.org",
    mark: "i-thesvg-color:zipline",
  },
  {
    label: $t("services.forgejo_title"),
    summary: $t("services.forgejo_summary"),
    open: $t("services.open", { host: "git.zyner.org" }),
    href: "https://git.zyner.org",
    mark: "i-selfhst:forgejo",
  },
  {
    label: $t("services.mailcow_title"),
    summary: $t("services.mailcow_summary"),
    open: $t("services.open", { host: "email.zyner.org" }),
    href: "https://email.zyner.org",
    mark: "i-selfhst:mailcow",
  },
  {
    label: $t("services.vaultwarden_title"),
    summary: $t("services.vaultwarden_summary"),
    open: $t("services.open", { host: "vault.zyner.org" }),
    href: "https://vault.zyner.org",
    mark: "i-selfhst:vaultwarden",
  },
])
</script>
