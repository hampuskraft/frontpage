<template>
  <UPageSection
    v-if="partners.length"
    :description="$t('partners.intro')"
    :headline="$t('partners.caption')"
    :title="$t('partners.title')"
  >
    <UMarquee pause-on-hover>
        <ULink
          v-for="partner in visiblePartners"
          :key="partner.id"
          :aria-label="partner.title"
          class="flex h-8 max-w-40 shrink-0 items-center"
          :external="!!partner.link"
          :rel="partner.link ? 'noopener noreferrer' : undefined"
          :target="partner.link ? '_blank' : undefined"
          :to="partner.link || undefined"
        >
          <img
            v-if="partner.icon"
            alt=""
            class="h-8 w-auto max-w-40 object-contain"
            :src="partner.icon"
          >
          <span v-else class="truncate text-sm text-muted">
            {{ partner.title }}
          </span>
        </ULink>
      </UMarquee>

      <UButton
        v-if="showToggle"
        class="mt-4 px-0"
        color="primary"
        variant="link"
        :label="expanded ? $t('partners.show_less') : $t('partners.show_all', { count: hiddenCount })"
        @click="expanded = !expanded"
      />
  </UPageSection>
</template>

<script setup lang="ts">
const { config } = await useWebConfig()
const expanded = ref(false)
const partners = computed(() => config.value.partners)
const hasPopular = computed(() => partners.value.some(partner => partner.popular))
const visiblePartners = computed(() => {
  if (!hasPopular.value || expanded.value) {
    return partners.value
  }

  return partners.value.filter(partner => partner.popular)
})
const hiddenCount = computed(() => partners.value.filter(partner => !partner.popular).length)
const showToggle = computed(() => hasPopular.value && hiddenCount.value > 0)
</script>
