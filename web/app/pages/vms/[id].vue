<template>
  <div>
    <AppPageHeader v-if="vm" :description="$t('vms.summary')">
      <template #title>
        <span class="inline-flex flex-wrap items-center gap-3">
          <span>{{ vm.name }}</span>
          <UBadge
            class="text-sm tracking-normal text-highlighted"
            :color="vm.status === 'running' ? 'success' : 'neutral'"
            variant="soft"
          >
            {{ $t(vm.status === "running" ? "vms.running" : "vms.stopped") }}
          </UBadge>
        </span>
      </template>

      <UButton
        v-if="vm.status === 'stopped'"
        icon="i-ph-play"
        :label="$t('vms.start')"
        size="lg"
        @click="keepFocus($event, () => start(vm!.id))"
      />
      <template v-else>
        <UButton
          color="neutral"
          icon="i-ph-arrow-clockwise"
          :label="$t('vms.restart')"
          :loading="restarting"
          size="lg"
          variant="soft"
          @click="onRestart"
        />
        <UButton
          color="neutral"
          icon="i-ph-stop"
          :label="$t('vms.stop')"
          size="lg"
          variant="soft"
          @click="keepFocus($event, () => stop(vm!.id))"
        />
      </template>
    </AppPageHeader>

    <AppPageBody v-if="vm" class="[&>:first-child]:order-last">
      <template #aside>
        <div :aria-label="$t('vms.details')" class="space-y-8" role="group">
          <section aria-labelledby="vm-usage">
            <h2 id="vm-usage" class="type-item text-highlighted">{{ $t("vms.usage") }}</h2>
            <div class="mt-3 grid gap-x-8 gap-y-4 sm:max-lg:grid-cols-2">
              <div>
                <div class="type-small mb-1 flex items-baseline justify-between gap-2">
                  <span class="text-muted">{{ $t("vms.cpu") }}</span>
                  <span class="tabular-nums">{{ cpuPercent }}%</span>
                </div>
                <UProgress
                  :get-value-label="() => `${$t('vms.cpu')} ${cpuPercent}%`"
                  color="primary"
                  :max="100"
                  :model-value="cpuPercent"
                  size="sm"
                />
                <p class="type-small mt-1 text-muted">{{ $t("vms.cpu_value", { count: vm.cpu }) }}</p>
              </div>
              <div>
                <div class="type-small mb-1 flex items-baseline justify-between gap-2">
                  <span class="text-muted">{{ $t("vms.memory") }}</span>
                  <span class="tabular-nums">{{ memoryPercent }}%</span>
                </div>
                <UProgress
                  :get-value-label="() => `${$t('vms.memory')} ${memoryPercent}%`"
                  color="primary"
                  :max="100"
                  :model-value="memoryPercent"
                  size="sm"
                />
                <p class="type-small mt-1 text-muted">{{ $n(memoryUsed) }} / {{ vm.memoryGb }} GB</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="vm-network">
            <h2 id="vm-network" class="type-item text-highlighted">{{ $t("vms.network") }}</h2>
            <dl class="type-small mt-3 divide-y divide-default border-t border-default">
              <div class="flex min-h-12 items-center justify-between gap-3">
                <dt class="text-muted">IPv4</dt>
                <dd class="font-mono">{{ vm.ipv4 }}</dd>
              </div>
              <div class="flex min-h-12 items-center justify-between gap-3">
                <dt class="text-muted">IPv6</dt>
                <dd class="text-end font-mono">{{ vm.ipv6 }}</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="vm-storage">
            <h2 id="vm-storage" class="type-item text-highlighted">{{ $t("vms.storage") }}</h2>
            <dl class="type-small mt-3 divide-y divide-default border-t border-default">
              <div
                v-for="disk in vm.disks"
                :key="disk.labelKey"
                class="flex min-h-12 items-center justify-between gap-3"
              >
                <dt class="text-muted">{{ $t(disk.labelKey) }}</dt>
                <dd class="tabular-nums">{{ $t("vms.disk_value", { count: disk.gb }) }}</dd>
              </div>
            </dl>
          </section>
        </div>
      </template>

      <section aria-labelledby="vm-console">
        <h2 id="vm-console" class="type-item text-highlighted">{{ $t("vms.console") }}</h2>
        <UEmpty
          class="mt-3 aspect-video w-full overflow-hidden"
          :description="consoleText"
          icon="i-ph-terminal-window"
          variant="naked"
          :ui="{ root: 'bg-elevated' }"
        />
      </section>

      <div class="mt-8 flex items-end gap-3">
        <UFormField class="min-w-0 flex-1" :label="$t('vms.iso')">
          <USelect
            class="h-11 w-full text-base"
            :items="isoItems"
            :model-value="vm.iso ?? 'none'"
            @update:model-value="onIso"
          />
        </UFormField>
        <UButton
          color="neutral"
          :disabled="!vm.iso"
          icon="i-ph-eject"
          :label="$t('vms.eject')"
          size="lg"
          variant="soft"
          @click="ejectIso(vm.id)"
        />
      </div>
    </AppPageBody>

    <UContainer v-if="vm" class="pb-10 md:pb-12 lg:pb-16">
      <div class="border-t border-default pt-8">
        <UButton
          color="neutral"
          icon="i-ph-arrow-left"
          :label="$t('vms.back')"
          size="lg"
          :to="localePath('/vms')"
          variant="soft"
        />
      </div>
    </UContainer>

    <AppPageHeader v-if="!vm" class="[&>header]:border-b-0" :description="$t('vms.missing')" :title="$t('pages.vms-id.title')">
      <UButton
        color="neutral"
        icon="i-ph-arrow-left"
        :label="$t('vms.back')"
        size="lg"
        :to="localePath('/vms')"
        variant="soft"
      />
    </AppPageHeader>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  sitemap: false,
})

const localePath = useLocalePath()
const route = useRoute()
const { find, start, stop, restart, mountIso, ejectIso } = useVms()
const vm = computed(() => find(String(route.params.id)))
const restarting = ref(false)
const title = computed(() => vm.value?.name ?? $t("pages.vms-id.title"))
const description = computed(() => $t("pages.vms-id.description"))
const cpuPercent = computed(() => vm.value?.status === "running" ? vm.value.cpuPercent : 0)
const memoryUsed = computed(() => vm.value?.status === "running" ? vm.value.memoryUsedGb : 0)
const memoryPercent = computed(() => {
  if (!vm.value?.memoryGb) {
    return 0
  }

  return Math.round((memoryUsed.value / vm.value.memoryGb) * 100)
})
const consoleText = computed(() => vm.value?.status === "running"
  ? $t("vms.console_placeholder")
  : $t("vms.console_stopped"))
const isoItems = computed(() => [
  { label: $t("vms.iso_none"), value: "none" },
  ...vmIsos,
])
let restartTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  if (restartTimer) {
    clearTimeout(restartTimer)
  }
})

function onRestart(event: MouseEvent) {
  if (!vm.value || vm.value.status !== "running" || restarting.value) {
    return
  }

  const group = (event.currentTarget as HTMLElement).parentElement
  restarting.value = true
  restart(vm.value.id)
  restartTimer = setTimeout(() => {
    restarting.value = false
    void focusFirstButton(group)
  }, 700)
}

function onIso(value: string) {
  if (!vm.value) {
    return
  }

  if (!value || value === "none") {
    ejectIso(vm.value.id)
    return
  }

  mountIso(vm.value.id, value)
}

usePageSeo({ title, description, cover: "i-ph-terminal-window-fill" })
</script>
