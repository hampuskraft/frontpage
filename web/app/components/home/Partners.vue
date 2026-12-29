<template>
  <HomeSection v-if="partners.length" id="partners" :title="$t('partners.title')">
    <ul class="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      <li v-for="partner in partners" :key="partner.id">
        <ULink
          :class="[tile, partner.link && 'transition-colors duration-200 ease-out hover:bg-elevated']"
          raw
          :rel="partner.link ? 'noopener noreferrer' : undefined"
          :target="partner.link ? '_blank' : undefined"
          :to="partner.link || undefined"
        >
          <img
            v-if="partner.icon"
            alt=""
            class="size-12 object-contain will-change-transform lg:size-14"
            :class="marks[partner.id]"
            decoding="async"
            height="56"
            loading="lazy"
            :src="webImage('partners', partner.id, partner.icon)"
            width="56"
          >
          <span class="text-sm font-medium text-default sm:type-small sm:font-medium">{{ partner.title }}</span>
        </ULink>
      </li>
      <li :class="contactSpan">
        <div :class="tile">
          <p class="type-item text-highlighted">
            {{ $t("partners.become") }}
          </p>
          <UButton class="whitespace-nowrap" color="neutral" :label="$t('partners.contact')" size="lg" to="mailto:support@zyner.org" variant="subtle" />
        </div>
      </li>
    </ul>
  </HomeSection>
</template>

<script setup lang="ts">
const { config } = await useWebConfig()
const partners = computed(() => config.value.partners)

const tile = "flex h-full min-h-32 flex-col items-center justify-center gap-3 rounded-xl border border-default bg-muted px-1 py-3 text-center sm:min-h-36 lg:min-h-38"

const marks: Record<string, string> = {
  "31173": "dark:invert",
  "46elks": "invert dark:invert-0",
  "byteme": "[clip-path:inset(4%_round_10%)]",
  "fluxercom": "[clip-path:circle(48%)]",
  "fluxerhost": "[clip-path:inset(4%_round_10%)]",
  "royalroppers": "[clip-path:inset(1%_9%_round_10%)]",
  "seaweedfs": "[clip-path:inset(4%_round_10%)]",
  "sgc": "scale-125",
  "swehosting": "scale-125",
}

const spans = {
  base: ["col-span-2", "col-span-1"],
  sm: ["sm:col-span-3", "sm:col-span-2", "sm:col-span-1"],
  lg: ["lg:col-span-4", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"],
}

const contactSpan = computed(() => {
  const count = partners.value.length
  return [spans.base[count % 2], spans.sm[count % 3], spans.lg[count % 4]]
})
</script>
