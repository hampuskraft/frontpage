<template>
  <time class="tabular-nums" :datetime="date">{{ text }}</time>
</template>

<script setup lang="ts">
const props = defineProps<{
  date: string
}>()

const { localeProperties } = useI18n()

const text = computed(() => {
  const [year, month, day] = props.date.split("-").map(Number)
  if (!year || !month || !day) {
    return props.date
  }

  return new Intl.DateTimeFormat(localeProperties.value.language, { dateStyle: "long" }).format(new Date(year, month - 1, day))
})
</script>
