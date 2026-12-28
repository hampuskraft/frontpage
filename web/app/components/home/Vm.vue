<template>
  <UPageSection
    :description="$t('vm.intro')"
    :headline="$t('vm.caption')"
    :title="$t('vm.title')"
  >
    <div class="grid items-start gap-12 text-start lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
      <div>
        <h3 class="text-xl font-semibold text-highlighted">
          {{ $t("vm.specs") }}
        </h3>
        <dl class="mt-5 divide-y divide-default border-t border-default">
          <div
            v-for="item in specs"
            :key="item.label"
            class="flex items-baseline justify-between gap-4 py-2.5"
          >
            <dt class="text-sm text-muted">
              {{ item.label }}
            </dt>
            <dd class="font-semibold text-highlighted tabular-nums">
              {{ item.value }}
            </dd>
          </div>
        </dl>
        <UButton
          block
          class="mt-4 bg-accented ring-0 hover:bg-accented/75 active:bg-accented/75"
          color="neutral"
          size="lg"
          variant="outline"
          :label="$t('vm.btn_request')"
          :to="localePath({ path: '/join', query: { vm: '1' } })"
        />
      </div>

      <div>
        <h3 class="text-xl font-semibold text-highlighted">
          {{ $t("vm.use") }}
        </h3>
        <ul class="mt-5 grid gap-8 border-t border-default pt-6 sm:auto-rows-fr sm:grid-cols-2">
          <li v-for="project in examples" :key="project.key">
            <ULink
              class="group flex items-start gap-4"
              raw
              target="_blank"
              :to="project.href"
            >
              <span class="flex size-11 shrink-0 items-center justify-center rounded-lg bg-elevated">
                <UIcon class="size-6" :name="project.icon" />
              </span>
              <span class="flex min-w-0 flex-col">
                <span class="flex flex-wrap items-baseline gap-x-2">
                  <span class="font-semibold text-highlighted underline-offset-3 group-hover:text-primary group-hover:underline">
                    {{ $t(`vm.examples.${project.key}.title`) }}
                  </span>
                  <span class="text-sm text-dimmed">{{ project.name }}</span>
                </span>
                <span class="text-sm text-pretty text-muted">
                  {{ $t(`vm.examples.${project.key}.description`) }}
                </span>
              </span>
            </ULink>
          </li>
        </ul>
        <p class="mt-8 text-sm text-muted">
          {{ $t("vm.more_examples") }}
          <ULink
            class="text-primary underline-offset-3 hover:underline"
            raw
            target="_blank"
            to="https://selfh.st/apps/"
          >selfh.st</ULink>
        </p>
      </div>
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
const localePath = useLocalePath()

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
]
</script>
