<template>
  <UModal
    :close="{ class: 'size-11' }"
    :description="$t('hero.community.text')"
    :title="$t('hero.community.title')"
    :ui="{
      content: 'max-w-md divide-y-0',
      header: 'justify-center px-5 pt-8 pb-0 sm:px-8',
      wrapper: 'text-center',
      title: 'type-group',
      description: 'type-body mt-2 text-balance text-toned',
      body: 'grid grid-cols-2 gap-3 px-5 pt-6 pb-5 sm:px-8 sm:pt-6 sm:pb-8',
      close: 'top-2 end-2',
    }"
  >
    <UButton class="w-full sm:w-auto" color="neutral" :label="$t('hero.btn_community')" size="xl" variant="soft" />

    <template #body>
      <ULink
        v-for="platform in platforms"
        :key="platform.key"
        class="type-item flex h-28 flex-col items-center justify-center gap-3 rounded-md bg-elevated text-highlighted transition-colors duration-200 ease-out hover:bg-accented"
        raw
        rel="noopener noreferrer"
        target="_blank"
        :to="`https://go.zyner.org/${platform.key}`"
      >
        <UIcon class="size-8" :name="platform.icon" />
        {{ $t(`hero.community.${platform.key}`) }}
      </ULink>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const platforms = [
  { key: "fluxer", icon: "i-simple-icons:fluxer" },
  { key: "discord", icon: "i-simple-icons:discord" },
]
</script>
