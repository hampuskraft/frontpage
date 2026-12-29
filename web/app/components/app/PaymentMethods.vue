<template>
  <ul class="flex h-6 items-center gap-4 text-toned" :aria-label="$t('membership.payment')">
    <li>
      <AppSwishLogo class="h-5 w-auto" />
      <span class="sr-only">Swish</span>
    </li>
    <li>
      <span aria-hidden="true" class="bankgirot block h-[1.125rem] w-[5.03rem] bg-current" />
      <span class="sr-only">Bankgirot</span>
    </li>
    <li class="text-[0.9375rem] leading-6 font-semibold">
      IBAN
    </li>
  </ul>
</template>

<style scoped>
.bankgirot {
  mask: url("/payments/bankgirot.png") center / contain no-repeat;
}
</style>
