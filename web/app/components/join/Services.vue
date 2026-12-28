<template>
  <div class="mt-6 space-y-3">
    <UButton
      v-for="option in options"
      :key="option.key"
      :aria-pressed="values[option.key] ? 'true' : 'false'"
      block
      :color="values[option.key] ? 'primary' : 'neutral'"
      type="button"
      :variant="values[option.key] ? 'soft' : 'outline'"
      @click="toggle(option.key)"
    >
      <span class="flex w-full items-start gap-3 text-start">
        <span class="min-w-0 flex-1">
          <span class="block font-medium">{{ option.title }}</span>
          <span class="mt-0.5 block text-sm font-normal opacity-80">{{ option.help }}</span>
        </span>
        <UIcon
          v-if="values[option.key]"
          class="mt-0.5 size-5 shrink-0"
          name="i-mdi-check"
        />
      </span>
    </UButton>
  </div>
</template>

<script setup lang="ts">
import type { JoinValues, ServiceKey, ServiceOption } from "./types"

const props = defineProps<{
  options: ServiceOption[]
  values: JoinValues
}>()

function toggle(key: ServiceKey) {
  props.values[key] = !props.values[key]
}
</script>
