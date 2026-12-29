<template>
  <div class="border-t border-default">
    <HomeSection id="join" :description="$t('cta.description')" :title="$t('cta.title')">
      <template #actions>
        <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <UButton size="xl" :label="$t('hero.btn_join')" :to="localePath('/join')" />
          <AppCommunityMenu />
        </div>
      </template>
    </HomeSection>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
