<template>
  <div class="mt-6 space-y-6">
    <UCard
      v-for="group in groups"
      :key="group.title"
      :title="group.title"
    >
      <dl class="grid grid-cols-6 gap-x-6 gap-y-3">
        <div
          v-for="row in group.rows"
          :key="row.label"
          :class="spanClass(row.cols)"
        >
          <dt class="text-sm text-muted">
            {{ row.label }}
          </dt>
          <dd class="mt-0.5 wrap-break-word whitespace-pre-wrap">
            {{ row.value }}
          </dd>
        </div>
      </dl>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import type { ReviewGroup } from "./types"

defineProps<{
  groups: ReviewGroup[]
}>()

function spanClass(cols: number) {
  if (cols === 6) {
    return "col-span-6 sm:col-span-3"
  }

  if (cols === 4) {
    return "col-span-6 sm:col-span-2"
  }

  return "col-span-6"
}
</script>
