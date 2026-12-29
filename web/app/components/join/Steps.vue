<template>
  <div>
    <p :id="labelId" aria-live="polite" class="type-small text-muted max-lg:sr-only lg:mb-3" :class="{ hidden: done }">
      {{ $t("join.step_of", { n: current + 1, total: items.length }) }}
    </p>

    <ol :aria-labelledby="done ? undefined : labelId" class="flex gap-2 sm:gap-4 lg:flex-col lg:gap-0 lg:border-b lg:border-default">
      <li v-for="(item, index) in items" :key="item.name" class="min-w-0 flex-1">
        <component
          :is="done ? 'div' : 'button'"
          :aria-current="!done && index === current ? 'step' : undefined"
          class="flex min-h-16 w-full flex-col items-start gap-1 border-t-2 pt-3 text-start text-sm leading-5 font-semibold -outline-offset-2! sm:min-h-12 sm:flex-row sm:items-center sm:gap-2 sm:text-[0.9375rem] lg:gap-3 lg:border-t lg:border-default lg:py-2 lg:leading-6"
          :class="stepClass(index)"
          :type="done ? undefined : 'button'"
          @click="select(index)"
        >
          <UIcon class="size-5 shrink-0" :name="passed(index) ? 'i-ph-check' : item.icon" />
          {{ item.title }}
          <span v-if="passed(index)" class="sr-only">{{ $t("join.step_done") }}</span>
        </component>
      </li>
    </ol>
  </div>
</template>

<script setup lang="ts">
import type { StepItem } from "./types"

const props = defineProps<{
  items: StepItem[]
  current: number
  done: boolean
}>()

const emit = defineEmits<{ select: [index: number] }>()

const labelId = "join-steps"

function passed(index: number) {
  return props.done || index < props.current
}

function select(index: number) {
  if (!props.done) {
    emit("select", index)
  }
}

function stepClass(index: number) {
  if (props.done) {
    return "border-primary text-toned lg:font-normal"
  }

  if (index === props.current) {
    return "cursor-pointer border-primary text-primary"
  }

  return index < props.current
    ? "cursor-pointer border-primary text-toned hover:text-highlighted lg:font-normal"
    : "cursor-pointer border-accented text-muted hover:text-highlighted lg:font-normal"
}
</script>
