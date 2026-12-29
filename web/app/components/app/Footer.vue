<template>
  <footer class="border-t border-default pt-12 pb-8 lg:pt-16">
    <UContainer>
      <div class="flex flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <NuxtLinkLocale class="inline-flex min-h-10 items-center gap-2.5 text-lg font-semibold text-highlighted" to="/">
            <AppLogo class="size-8" />
            Zyner
          </NuxtLinkLocale>
          <p class="type-small mt-2 text-toned">
            {{ $t("footer.about") }}
          </p>
          <ul class="-ms-3 mt-4 flex">
            <li v-for="item in socials" :key="item.label">
              <UButton
                :aria-label="item.label"
                class="size-11 text-toned hover:text-highlighted"
                color="neutral"
                :icon="item.icon"
                rel="noopener noreferrer"
                target="_blank"
                :title="item.label"
                :to="item.to"
                variant="ghost"
              />
            </li>
          </ul>
        </div>

        <div class="grid grid-cols-2 gap-x-6 md:grid-cols-[repeat(2,auto)] md:gap-x-16 lg:gap-x-24">
          <nav v-for="column in columns" :key="column.title" :aria-label="column.title">
            <p class="type-small flex min-h-10 items-center font-semibold text-highlighted">
              {{ column.title }}
            </p>
            <ul>
              <li v-for="item in column.items" :key="item.label">
                <ULink class="type-small inline-flex min-h-10 items-center text-toned underline-offset-3 hover:text-highlighted hover:underline" raw :to="item.to">
                  {{ item.label }}
                </ULink>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div class="type-small mt-10 flex flex-col gap-x-8 gap-y-1 border-t border-default pt-6 text-muted md:flex-row md:justify-between">
        <p>© {{ year }} Zyner</p>
        <ul class="flex flex-wrap gap-x-6 gap-y-1">
          <li>{{ keepHyphens($t("footer.org", { number: "802551-0390" })) }}</li>
          <li>{{ $t("footer.seat") }}</li>
          <li>
            <ULink class="underline-offset-3 hover:text-highlighted hover:underline" raw rel="noopener noreferrer" target="_blank" to="https://bgp.tools/as/199656">AS199656</ULink>
          </li>
        </ul>
      </div>
    </UContainer>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const year = useState("year", () => new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Europe/Stockholm" }).format())

const socials = [
  { label: "Fluxer", icon: "i-simple-icons:fluxer", to: "https://go.zyner.org/fluxer" },
  { label: "Discord", icon: "i-simple-icons:discord", to: "https://go.zyner.org/discord" },
  { label: "GitHub", icon: "i-simple-icons:github", to: "https://github.com/zynerorg" },
  { label: "Docker Hub", icon: "i-fa6-brands:docker", to: "https://hub.docker.com/u/zyner" },
  { label: "Instagram", icon: "i-simple-icons:instagram", to: "https://instagram.com/zynerofficial" },
]

const columns = computed(() => [
  {
    title: $t("footer.pages"),
    items: [
      { label: $t("nav.timeline"), to: localePath("/timeline") },
      { label: $t("nav.blog"), to: localePath("/blog") },
      { label: $t("nav.about"), to: localePath("/statutes") },
    ],
  },
  {
    title: $t("footer.contact"),
    items: [
      { label: $t("nav.help"), to: localePath("/help") },
      { label: "support@zyner.org", to: "mailto:support@zyner.org" },
      { label: "+46 10 808 63 53", to: "tel:+46108086353" },
    ],
  },
])
</script>
