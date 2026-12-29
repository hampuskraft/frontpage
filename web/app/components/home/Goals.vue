<template>
  <HomeSection id="purpose" :description="$t('goals.intro')" :title="$t('goals.title')">
    <dl class="grid md:grid-cols-2 md:gap-x-8 lg:grid-cols-4 lg:gap-x-12">
      <div
        v-for="key in goals"
        :key="key"
        class="border-t border-default py-5 last:pb-0 md:nth-last-[-n+2]:pb-0 lg:pb-0"
      >
        <dt class="type-item text-highlighted">
          {{ $t(`features.${key}.title`) }}
        </dt>
        <dd class="type-body mt-1 text-balance text-toned">
          {{ keepHyphens($t(`features.${key}.subtitle`)) }}
        </dd>
      </div>
    </dl>
  </HomeSection>
</template>

<script setup lang="ts">
const goals = ["f1", "f2", "f3", "f4"]
</script>
