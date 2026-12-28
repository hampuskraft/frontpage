<template>
  <div class="flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-elevated px-3 py-2">
    <p class="me-1 text-sm text-muted">
      {{ $t("blog.share") }}
    </p>
    <UButton
      :aria-label="copied ? $t('blog.copied') : $t('blog.share_copy')"
      color="neutral"
      :icon="copied ? 'i-mdi-check' : 'i-mdi-content-copy'"
      size="sm"
      square
      :title="copied ? $t('blog.copied') : $t('blog.share_copy')"
      variant="ghost"
      @click="copyLink"
    />
    <UButton
      v-for="item in shares"
      :key="item.label"
      :aria-label="item.label"
      color="neutral"
      :icon="item.icon"
      rel="noopener noreferrer"
      size="sm"
      square
      target="_blank"
      :title="item.label"
      :to="item.to"
      variant="ghost"
    />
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
    { label: t("blog.share_x"), icon: "i-fa6-brands:x-twitter", to: `https://x.com/intent/post?url=${url}&text=${text}` },
    { label: t("blog.share_facebook"), icon: "i-fa6-brands:facebook", to: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { label: t("blog.share_linkedin"), icon: "i-mdi-linkedin", to: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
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
