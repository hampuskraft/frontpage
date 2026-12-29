<template>
  <div>
    <AppPageHeader :description="$t('vms.intro')" :title="$t('pages.vms.title')" />

    <AppPageBody>
      <ul class="grid gap-y-10 lg:grid-cols-2 lg:gap-x-12">
        <li
          v-for="vm in vms"
          :key="vm.id"
          class="group relative border-default max-lg:not-first:border-t max-lg:not-first:pt-10"
        >
          <h2 class="flex min-h-7 items-center gap-3">
            <NuxtLinkLocale
              class="type-group text-highlighted after:absolute after:inset-0"
              :aria-label="$t('vms.open', { name: vm.name })"
              :to="`/vms/${vm.id}`"
            >
              {{ vm.name }}
            </NuxtLinkLocale>
            <UBadge
              class="text-sm text-highlighted"
              :color="vm.status === 'running' ? 'success' : 'neutral'"
              variant="soft"
            >
              {{ $t(vm.status === "running" ? "vms.running" : "vms.stopped") }}
            </UBadge>
            <UIcon class="ms-auto size-5 shrink-0 text-muted transition-colors duration-200 ease-out group-hover:text-highlighted" name="i-ph-caret-right" />
          </h2>

          <dl class="type-small mt-4 space-y-1">
            <div class="flex items-baseline justify-between gap-3">
              <dt class="text-muted">IPv4</dt>
              <dd class="font-mono">{{ vm.ipv4 }}</dd>
            </div>
            <div class="flex items-baseline justify-between gap-3">
              <dt class="text-muted">IPv6</dt>
              <dd class="text-end font-mono">{{ vm.ipv6 }}</dd>
            </div>
            <div
              v-for="disk in vm.disks"
              :key="disk.labelKey"
              class="flex items-baseline justify-between gap-3"
            >
              <dt class="text-muted">{{ $t(disk.labelKey) }}</dt>
              <dd class="tabular-nums">{{ $t("vms.disk_value", { count: disk.gb }) }}</dd>
            </div>
            <div v-if="vm.iso" class="flex items-baseline justify-between gap-3">
              <dt class="text-muted">{{ $t("vms.iso") }}</dt>
              <dd>{{ isoLabel(vm.iso) }}</dd>
            </div>
          </dl>

          <div class="mt-4 space-y-3">
            <div>
              <div class="type-small mb-1 flex justify-between gap-3 text-muted">
                <span>{{ $t("vms.cpu") }}</span>
                <span class="tabular-nums">{{ $t("vms.cpu_value", { count: vm.cpu }) }} ({{ cpuPercent(vm) }}%)</span>
              </div>
              <UProgress
                :get-value-label="() => `${$t('vms.cpu')} ${cpuPercent(vm)}%`"
                color="primary"
                :max="100"
                :model-value="cpuPercent(vm)"
                size="sm"
              />
            </div>
            <div>
              <div class="type-small mb-1 flex justify-between gap-3 text-muted">
                <span>{{ $t("vms.memory") }}</span>
                <span>{{ $n(memoryUsed(vm)) }} / {{ vm.memoryGb }} GB</span>
              </div>
              <UProgress
                :get-value-label="() => `${$t('vms.memory')} ${$n(memoryUsed(vm))} / ${vm.memoryGb} GB`"
                color="primary"
                :max="vm.memoryGb"
                :model-value="memoryUsed(vm)"
                size="sm"
              />
            </div>
          </div>

          <div :aria-label="vm.name" class="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:flex" role="group">
            <UButton
              class="max-sm:col-span-2"
              :color="vm.status === 'running' ? 'primary' : 'neutral'"
              icon="i-ph-terminal-window"
              :label="$t('vms.console')"
              size="lg"
              :to="localePath(`/vms/${vm.id}`)"
              :variant="vm.status === 'running' ? 'solid' : 'soft'"
            />
            <UButton
              v-if="vm.status === 'stopped'"
              class="max-sm:col-span-2"
              icon="i-ph-play"
              :label="$t('vms.start')"
              size="lg"
              @click="keepFocus($event, () => start(vm.id))"
            />
            <template v-else>
              <UButton
                color="neutral"
                icon="i-ph-arrow-clockwise"
                :label="$t('vms.restart')"
                :loading="restartingId === vm.id"
                size="lg"
                variant="soft"
                @click="onRestart($event, vm.id)"
              />
              <UButton
                color="neutral"
                icon="i-ph-stop"
                :label="$t('vms.stop')"
                size="lg"
                variant="soft"
                @click="keepFocus($event, () => stop(vm.id))"
              />
            </template>
          </div>
        </li>
      </ul>
    </AppPageBody>
  </div>
</template>

<script setup lang="ts">
import type { VirtualMachine } from "~/composables/vms"

definePageMeta({
  sitemap: false,
})

const localePath = useLocalePath()
const { vms, start, stop, restart } = useVms()
const restartingId = ref<string | null>(null)
let restartTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  if (restartTimer) {
    clearTimeout(restartTimer)
  }
})

function cpuPercent(vm: VirtualMachine) {
  return vm.status === "running" ? vm.cpuPercent : 0
}

function memoryUsed(vm: VirtualMachine) {
  return vm.status === "running" ? vm.memoryUsedGb : 0
}

function isoLabel(iso: string) {
  return vmIsos.find(item => item.value === iso)?.label ?? iso
}

function onRestart(event: MouseEvent, id: string) {
  if (restartingId.value) {
    return
  }

  const group = (event.currentTarget as HTMLElement).parentElement
  restartingId.value = id
  restart(id)
  restartTimer = setTimeout(() => {
    restartingId.value = null
    void focusFirstButton(group)
  }, 700)
}

const title = computed(() => $t("pages.vms.title"))
const description = computed(() => $t("pages.vms.description"))

usePageSeo({ title, description, cover: "i-ph-terminal-window-fill" })
</script>
