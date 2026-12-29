<template>
  <HomeSection id="services" :description="$t('services.intro')" :title="$t('services.title')">
    <ul class="grid gap-px overflow-hidden rounded-xl border border-default bg-(--ui-border) sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="service in services" :key="service.host" class="bg-muted">
        <ULink
          class="flex h-full gap-4 p-5 transition-colors duration-200 ease-out hover:bg-elevated [--focus-offset:-2px] sm:flex-col sm:gap-5 sm:p-8"
          raw
          rel="noopener noreferrer"
          target="_blank"
          :to="`https://${service.host}`"
        >
          <span class="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary">
            <UIcon class="size-6" :name="service.icon" />
          </span>
          <div class="flex min-w-0 flex-1 flex-col">
            <h3 class="type-item text-highlighted">
              {{ $t(`services.${service.key}_title`) }}
            </h3>
            <p class="type-body mt-1 mb-3 text-balance text-toned">
              {{ $t(`services.${service.key}_summary`) }}
            </p>
            <p class="type-small mt-auto text-primary">
              {{ service.host }}
            </p>
          </div>
        </ULink>
      </li>
      <li class="flex flex-col items-center justify-center gap-3 bg-muted px-5 py-6 text-center sm:p-8" :class="requestSpan">
        <p class="type-body text-balance text-toned">
          {{ $t("services.request") }}
        </p>
        <UButton color="neutral" :label="$t('services.request_button')" size="lg" :to="localePath('/join')" variant="subtle" />
      </li>
    </ul>
  </HomeSection>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const spans = {
  sm: ["sm:col-span-2", "sm:col-span-1"],
  lg: ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"],
}
const requestSpan = [spans.sm[services.length % 2], spans.lg[services.length % 4]]
</script>
