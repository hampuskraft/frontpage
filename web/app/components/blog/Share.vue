<template>
  <div>
    <h2 class="sr-only">
      {{ $t("blog.share") }}
    </h2>
    <div class="flex flex-wrap gap-2">
      <UButton
        :aria-label="$t('blog.share_copy')"
        class="size-11 text-toned hover:text-highlighted"
        color="neutral"
        :icon="copied ? 'i-ph-check' : 'i-ph-copy'"
        :title="copied ? $t('blog.copied') : $t('blog.share_copy')"
        variant="soft"
        @click="copyLink"
      />
      <UButton
        v-for="item in shares"
        :key="item.label"
        :aria-label="item.label"
        class="size-11 text-toned hover:text-highlighted"
        color="neutral"
        :icon="item.icon"
        rel="noopener noreferrer"
        target="_blank"
        :title="item.label"
        :to="item.to"
        variant="soft"
      />
    </div>
    <span class="sr-only" role="status">{{ copied ? $t("blog.copied") : "" }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
}>()

const { t } = useI18n()
const route = useRoute()
const site = useSiteConfig()
const shareUrl = computed(() => new URL(route.path, site.url).href)
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

const shares = computed(() => {
  const url = encodeURIComponent(shareUrl.value)
  const text = encodeURIComponent(props.title)

  return [
    { label: t("blog.share_x"), icon: "i-ph-x-logo", to: `https://x.com/intent/post?url=${url}&text=${text}` },
    { label: t("blog.share_facebook"), icon: "i-ph-facebook-logo", to: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: t("blog.share_linkedin"), icon: "i-ph-linkedin-logo", to: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  ]
})

function copyLink() {
  void navigator.clipboard.writeText(shareUrl.value).then(() => {
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => {
      copied.value = false
    }, 2000)
  })
}

onBeforeUnmount(() => {
  clearTimeout(copiedTimer)
})
</script>
