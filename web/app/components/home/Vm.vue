<template>
  <UPageSection
    :description="$t('vm.intro')"
    :headline="$t('vm.caption')"
    :title="$t('vm.title')"
  >
    <div class="grid items-start gap-8 lg:grid-cols-4">
      <UCard class="lg:order-2" variant="outline">
        <div class="flex flex-col gap-3">
          <h3 class="text-xl font-semibold text-highlighted sm:text-2xl">
            {{ $t("vm.specs") }}
          </h3>
          <ul class="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-2">
            <li v-for="item in specs" :key="item.label">
              <p class="text-2xl font-bold tracking-tight text-highlighted sm:text-3xl">
                {{ item.value }}
              </p>
              <p class="mt-1 text-sm text-muted">
                {{ item.label }}
              </p>
            </li>
          </ul>
          <UButton
            class="self-start whitespace-normal px-0"
            color="neutral"
            trailing-icon="i-lucide-arrow-right"
            variant="link"
            :label="$t('vm.btn_request')"
            :to="localePath({ path: '/join', query: { vm: '1' } })"
          />
        </div>
      </UCard>

      <div class="flex flex-col gap-3 lg:order-1 lg:col-span-3">
        <h3 class="text-xl font-semibold text-highlighted sm:text-2xl">
          {{ $t("vm.use") }}
        </h3>
        <UPageGrid class="grid-cols-2 gap-3 lg:grid-cols-3">
          <UButton
            v-for="project in visibleExamples"
            :key="project.key"
            block
            class="h-full items-start justify-start whitespace-normal px-4 py-4 text-start"
            color="neutral"
            target="_blank"
            trailing-icon="i-lucide-arrow-up-right"
            variant="outline"
            :to="project.href"
          >
            <span class="flex min-w-0 flex-1 flex-col items-start gap-1">
              <span class="flex items-center gap-2 font-semibold text-highlighted">
                <UIcon class="size-5 shrink-0" :name="project.icon" />
                {{ $t(`vm.examples.${project.key}.title`) }}
              </span>
              <span class="text-sm text-pretty font-normal text-muted">
                {{ $t(`vm.examples.${project.key}.description`) }}
              </span>
              <span class="text-sm font-normal text-primary">
                {{ $t("vm.project_website") }}
              </span>
            </span>
          </UButton>
        </UPageGrid>
        <p v-if="expanded" class="text-sm text-toned">
          {{ $t("vm.more_examples") }}
          <ULink
            class="text-primary"
            target="_blank"
            to="https://selfh.st/apps/"
          >
            selfh.st
            <UIcon aria-hidden="true" class="inline-block size-3 align-top" name="i-lucide-arrow-up-right" />
          </ULink>.
        </p>
        <UButton
          v-if="hiddenCount"
          class="self-start px-0"
          color="neutral"
          variant="link"
          :label="expanded ? $t('vm.show_less') : $t('vm.show_all', { count: hiddenCount })"
          @click="expanded = !expanded"
        />
      </div>
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const expanded = ref(false)
const previewCount = 8

const specs = computed(() => [
  { value: $t("vm.threads.value"), label: $t("vm.threads.label") },
  { value: $t("vm.memory.value"), label: $t("vm.memory.label") },
  { value: $t("vm.boot.value"), label: $t("vm.boot.label") },
  { value: $t("vm.data.value"), label: $t("vm.data.label") },
  { value: $t("vm.ipv4.value"), label: $t("vm.ipv4.label") },
  { value: $t("vm.ipv6.value"), label: $t("vm.ipv6.label") },
  { value: $t("vm.bgp.value"), label: $t("vm.bgp.label") },
])
const examples = [
  { key: "immich", name: "Immich", href: "https://immich.app", icon: "i-selfhst:immich" },
  { key: "nextcloud", name: "Nextcloud", href: "https://nextcloud.com", icon: "i-selfhst:nextcloud" },
  { key: "ghost", name: "Ghost", href: "https://ghost.org", icon: "i-simple-icons:ghost" },
  { key: "bookstack", name: "BookStack", href: "https://www.bookstackapp.com", icon: "i-selfhst:bookstack" },
  { key: "vikunja", name: "Vikunja", href: "https://vikunja.io", icon: "i-selfhst:vikunja" },
  { key: "paperless", name: "Paperless-ngx", href: "https://docs.paperless-ngx.com", icon: "i-selfhst:paperless-ngx" },
  { key: "ntfy", name: "ntfy", href: "https://ntfy.sh", icon: "i-selfhst:ntfy" },
  { key: "mealie", name: "Mealie", href: "https://mealie.io", icon: "i-selfhst:mealie" },
  { key: "miniflux", name: "Miniflux", href: "https://miniflux.app", icon: "i-selfhst:miniflux" },
  { key: "uptimekuma", name: "Uptime Kuma", href: "https://github.com/louislam/uptime-kuma", icon: "i-selfhst:uptime-kuma" },
  { key: "vaultwarden", name: "Vaultwarden", href: "https://github.com/dani-garcia/vaultwarden", icon: "i-selfhst:vaultwarden" },
  { key: "forgejo", name: "Forgejo", href: "https://forgejo.org", icon: "i-selfhst:forgejo" },
]

const visibleExamples = computed(() => expanded.value ? examples : examples.slice(0, previewCount))
const hiddenCount = computed(() => Math.max(examples.length - previewCount, 0))
</script>
