<template>
  <aside>
    <UPageHeader
      class="border-0 py-0"
      :as="{ title: 'h2' }"
      :headline="$t('join.faq_caption')"
      :title="$t('join.faq_title')"
    />

    <div class="mt-6 space-y-4">
      <UPageFeature
        v-for="item in items"
        :key="item"
        orientation="vertical"
        :title="$t(`join.faq.${item}_q`)"
      >
        <template #description>
          <template v-if="item === 'contact' || item === 'member'">
            {{ $t(`join.faq.${item}_a`) }}<ULink class="text-primary underline" to="mailto:ops@zyner.org">ops@zyner.org</ULink>.
          </template>
          <template v-else>
            {{ $t(`join.faq.${item}_a`) }}
          </template>
        </template>
      </UPageFeature>
    </div>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  items: readonly ("cost" | "who" | "included" | "address" | "member" | "contact")[]
}>()
</script>
