<template>
  <aside class="w-full lg:max-w-md lg:shrink-0">
    <UPageHeader
      :as="{ title: 'h2' }"
      :headline="$t('join.faq_caption')"
      :title="$t('join.faq_title')"
    />

    <UPageBody>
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
    </UPageBody>
  </aside>
</template>

<script setup lang="ts">
defineProps<{
  items: readonly ("cost" | "who" | "included" | "address" | "member" | "contact")[]
}>()
</script>
