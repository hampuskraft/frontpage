<template>
  <section class="hero pointer-events-none relative z-10 flex flex-col md:min-h-[70dvh]">
    <div class="absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden md:block">
      <img
        :alt="$t('hero.image_alt')"
        class="size-full origin-[62%_center] scale-150 object-cover object-[62%_center]"
        src="https://s3.zyner.org/frontpage/assets/hero.png"
      >
      <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--hero-surface)_0%,transparent_32%)]" />
    </div>

    <UContainer class="pointer-events-auto relative flex flex-1 flex-col items-start py-10 md:justify-center md:py-16">
      <div class="flex w-full max-w-xl flex-col md:w-1/2">
        <h1 class="text-3xl font-bold tracking-tight text-pretty text-highlighted sm:text-4xl md:text-5xl xl:text-6xl">
          {{ $t("hero.title") }}
        </h1>

        <p class="mt-4 text-lg leading-relaxed text-pretty text-toned md:mt-5">
          {{ $t("hero.subtitle") }}
        </p>

        <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
          <UButton
            class="w-full justify-center sm:w-auto"
            color="primary"
            icon="i-mdi-account-plus"
            :label="$t('hero.btn_join')"
            size="lg"
            :to="localePath('/join')"
          />

          <UDropdownMenu
            :external-icon="false"
            :items="communities"
          >
            <UButton
              class="w-full justify-center sm:w-auto"
              color="neutral"
              :label="$t('hero.btn_community')"
              size="lg"
              trailing-icon="i-mdi-chevron-down"
              variant="outline"
            />
          </UDropdownMenu>
        </div>

        <UPageList as="ul" class="mt-6 gap-2.5 md:mt-8">
          <UPageFeature
            v-for="point in points"
            :key="point.key"
            as="li"
            class="items-center"
          >
            <template #leading>
              <span class="flex size-7 shrink-0 items-center justify-center rounded-md bg-[color-mix(in_oklab,var(--ui-primary)_72%,black)]">
                <UIcon class="size-4 text-white" :name="point.icon" />
              </span>
            </template>

            <span class="text-sm text-pretty text-toned">{{ point.text }}</span>
          </UPageFeature>
        </UPageList>

        <p class="mt-6 text-sm text-pretty text-toned">
          {{ $t("hero.founded") }}
          <ULink class="text-primary underline" :to="localePath('/timeline')">{{ $t("hero.timeline") }}</ULink>
        </p>
      </div>
    </UContainer>

    <div class="hero-wave" aria-hidden="true" />
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

const points = computed(() => [
  { key: "community", icon: "i-mdi-account-multiple", text: $t("hero.points.community") },
  { key: "infra", icon: "i-mdi-server", text: $t("hero.points.infra") },
  { key: "oss", icon: "i-mdi-open-source-initiative", text: $t("hero.points.oss") },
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

<style scoped>
.hero {
  --hero-surface: color-mix(in oklab, var(--ui-primary) 15%, var(--ui-bg));
  background-color: var(--hero-surface);
}

.hero-wave {
  flex-shrink: 0;
  height: clamp(1.5rem, 4vw, 3.5rem);
  background-color: var(--ui-bg);
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 60' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 60V30C100 6 200 6 300 24C400 42 500 52 600 36C700 20 800 0 900 8C1000 16 1100 40 1200 30V60Z'/%3E%3C/svg%3E") bottom / 100% 100% no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 60' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 60V30C100 6 200 6 300 24C400 42 500 52 600 36C700 20 800 0 900 8C1000 16 1100 40 1200 30V60Z'/%3E%3C/svg%3E") bottom / 100% 100% no-repeat;
}
</style>
