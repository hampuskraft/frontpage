<template>
  <HomeSection id="vm" :description="$t('vm.intro')" :title="$t('vm.title')">
    <dl class="grid gap-px overflow-hidden rounded-xl border border-default bg-[color-mix(in_oklab,var(--ui-primary)_25%,var(--ui-bg))] sm:grid-cols-3">
      <div
        v-for="item in resources"
        :key="item.key"
        class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4 bg-[color-mix(in_oklab,var(--ui-primary)_15%,var(--ui-bg))] p-5 sm:block sm:p-6 sm:text-center lg:p-10"
      >
        <dt class="contents">
          <span class="row-span-3 flex size-11 items-center justify-center rounded-md bg-primary/15 text-primary sm:mx-auto">
            <UIcon class="size-6" :name="item.icon" />
          </span>
          <span class="type-small text-toned sm:mt-4 sm:block">{{ $t(`vm.${item.key}.label`) }}</span>
        </dt>
        <dd class="type-group whitespace-nowrap text-highlighted sm:mt-1 sm:text-[1.375rem]/8 lg:text-[2.25rem]/11 lg:tracking-[-0.02em]">
          {{ $t(`vm.${item.key}.value`) }}
        </dd>
        <dd class="type-body mt-1 text-balance text-toned sm:mt-2">
          {{ $t(`vm.${item.key}.help`) }}
        </dd>
      </div>
      <div
        v-for="key in network"
        :key="key"
        class="flex items-center justify-between gap-1 bg-muted px-4 py-3.5 sm:block sm:px-3 sm:py-5 sm:text-center"
      >
        <dt class="type-small text-muted">
          {{ $t(`vm.${key}.label`) }}
        </dt>
        <dd class="type-item whitespace-nowrap text-highlighted sm:mt-1">
          {{ $t(`vm.${key}.value`) }}
        </dd>
      </div>
    </dl>

    <h3 class="type-group mt-10 mb-6 text-center text-balance text-highlighted md:mt-12 lg:mt-14 lg:mb-8">
      {{ $t("vm.examples_title") }}
    </h3>
    <ul class="grid gap-px overflow-hidden rounded-xl border border-default bg-(--ui-border) sm:grid-cols-2 lg:grid-cols-4">
      <li
        v-for="project in examples"
        :key="project.key"
        class="bg-muted"
      >
        <ULink class="block h-full p-5 transition-colors duration-200 ease-out hover:bg-elevated [--focus-offset:-2px] lg:p-6" raw rel="noopener noreferrer" target="_blank" :to="project.href">
          <div class="flex items-center gap-4">
            <span class="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/12 text-primary">
              <UIcon class="size-6" :name="project.icon" />
            </span>
            <div class="min-w-0">
              <h4 class="type-item text-highlighted">
                {{ $t(`vm.examples.${project.key}.title`) }}
              </h4>
              <p class="type-small -mt-0.5 text-muted">
                {{ project.name }}
              </p>
            </div>
          </div>
          <p class="type-body mt-3 text-balance text-toned">
            {{ $t(`vm.examples.${project.key}.description`) }}
          </p>
        </ULink>
      </li>
    </ul>

    <template #actions>
      <p class="type-body text-toned">
        {{ $t("vm.more_examples") }}
        <ULink class="text-link" raw rel="noopener noreferrer" target="_blank" to="https://selfh.st/apps/">selfh.st</ULink>
      </p>
    </template>
  </HomeSection>
</template>

<script setup lang="ts">
const resources = [
  { key: "threads", icon: "i-ph-cpu" },
  { key: "memory", icon: "i-ph-memory" },
  { key: "storage", icon: "i-ph-hard-drive" },
]
const network = ["ipv4", "ipv6", "bgp"]

const examples = [
  { key: "immich", name: "Immich", href: "https://immich.app", icon: "i-ph-image" },
  { key: "nextcloud", name: "Nextcloud", href: "https://nextcloud.com", icon: "i-ph-folder" },
  { key: "ghost", name: "Ghost", href: "https://ghost.org", icon: "i-ph-article" },
  { key: "bookstack", name: "BookStack", href: "https://www.bookstackapp.com", icon: "i-ph-book-open" },
  { key: "vikunja", name: "Vikunja", href: "https://vikunja.io", icon: "i-ph-list-checks" },
  { key: "paperless", name: "Paperless-ngx", href: "https://docs.paperless-ngx.com", icon: "i-ph-files" },
  { key: "ntfy", name: "ntfy", href: "https://ntfy.sh", icon: "i-ph-bell" },
  { key: "mealie", name: "Mealie", href: "https://mealie.io", icon: "i-ph-fork-knife" },
]
</script>
