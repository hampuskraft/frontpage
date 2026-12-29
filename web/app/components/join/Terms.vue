<template>
  <div>
    <p class="flex flex-wrap items-baseline gap-x-2">
      <span class="type-group text-highlighted tabular-nums">{{ $t("membership.price") }}</span>
      <span class="type-body text-muted">{{ $t("membership.period") }}</span>
    </p>
    <p class="type-small mt-1 text-pretty text-muted">
      {{ $t("membership.terms") }}
    </p>
    <AppPaymentMethods class="mt-3 lg:max-xl:gap-x-2!" />
  </div>
</template>
