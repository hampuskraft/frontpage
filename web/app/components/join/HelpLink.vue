<template>
  <ULink
    class="type-small inline-flex min-h-11 items-center text-link"
    target="_blank"
    :to="localePath(to)"
  >
    <span><slot /> <span class="sr-only">{{ $t("join.new_tab") }}</span></span>
  </ULink>
</template>

<script setup lang="ts">
defineProps<{
  to: string
}>()

const localePath = useLocalePath()
</script>
