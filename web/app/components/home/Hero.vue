<template>
  <section class="hero relative flex flex-col">
    <UContainer class="grid w-full flex-1 items-center gap-10 pt-12 pb-10 md:grid-cols-[1.1fr_1fr] md:pt-16 lg:grid-cols-[1.2fr_1fr] xl:grid-cols-2 lg:gap-12 lg:pt-20 lg:pb-14">
      <div>
        <h1 class="type-display text-highlighted max-[359px]:text-[2rem] max-[359px]:leading-9">
          <template v-for="(word, index) in words" :key="index"><span class="whitespace-nowrap">{{ word }}</span>{{ " " }}</template>
        </h1>
        <p class="type-lead mt-4 max-w-xl text-pretty text-toned lg:mt-5">
          {{ $t("hero.subtitle") }}
        </p>
        <div class="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-8">
          <UButton size="xl" :label="$t('hero.btn_join')" :to="localePath('/join')" />
          <AppCommunityMenu />
        </div>
        <p class="type-small mt-5 text-toned">
          {{ $t("hero.founded") }}
          <ULink class="whitespace-nowrap text-link" raw :to="localePath('/timeline')">{{ $t("hero.timeline") }}</ULink>
        </p>
      </div>
      <img alt="" class="mx-auto h-auto w-full max-w-sm md:max-w-none" fetchpriority="high" height="860" src="/hero.svg" width="1080">
    </UContainer>
    <div aria-hidden="true" class="hero-wave" />
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const words = computed(() => $t("hero.title").split(" "))
</script>

<style scoped>
.hero {
  --ui-bg-elevated: #fff;
  --ui-bg-accented: color-mix(in oklab, var(--ui-primary) 12%, #fff);
  background-color: color-mix(in oklab, var(--ui-primary) 15%, var(--ui-bg));
}

.dark .hero {
  --ui-bg-elevated: color-mix(in oklab, var(--ui-primary) 32%, var(--ui-bg));
  --ui-bg-accented: color-mix(in oklab, var(--ui-primary) 42%, var(--ui-bg));
}

.hero-wave {
  flex-shrink: 0;
  height: clamp(1.5rem, 4vw, 3.5rem);
  background-color: var(--ui-bg);
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 60' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 60V30C100 6 200 6 300 24C400 42 500 52 600 36C700 20 800 0 900 8C1000 16 1100 40 1200 30V60Z'/%3E%3C/svg%3E") bottom / 100% 100% no-repeat;
}
</style>
