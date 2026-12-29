<template>
  <div class="mt-8 space-y-10">
    <section v-for="group in groups" :key="group.title">
      <h3 class="type-item text-highlighted">
        {{ group.title }}
      </h3>
      <dl class="mt-3 divide-y divide-default border-y border-default">
        <div
          v-for="row in group.rows"
          :key="row.label"
          class="grid gap-x-6 py-3 sm:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-3 lg:gap-x-12"
        >
          <dt class="type-body text-muted">
            {{ row.label }}
          </dt>
          <dd class="type-body min-w-0 lg:col-span-2 wrap-anywhere whitespace-pre-wrap text-highlighted">
            {{ row.value }}
          </dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { ReviewGroup } from "./types"

defineProps<{
  groups: ReviewGroup[]
}>()
</script>
