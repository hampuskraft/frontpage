<template>
  <div class="flex min-h-dvh flex-col">
    <a
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-md focus:bg-default focus:px-4 focus:py-3 focus:font-semibold focus:text-primary"
      href="#main"
    >{{ $t("nav.skip") }}</a>
    <AppHeader />
    <UMain id="main" class="min-h-0! flex-1" tabindex="-1">
      <slot />
    </UMain>
    <AppFooter />
  </div>
</template>
