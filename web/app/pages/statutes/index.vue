<template>
  <div>
    <AppPageHeader :description="keepHyphens(`${adoption} ${$t('statutes.language')}`.trim())" :title="$t('statutes.title')">
      <UButton
        class="max-sm:w-full"
        icon="i-ph-file-pdf"
        :label="$t('statutes.download')"
        :loading="downloading"
        size="lg"
        @click="downloadPdf"
      />
      <UButton
        class="max-sm:w-full"
        color="neutral"
        :label="$t('statutes.propose')"
        external
        size="lg"
        to="#propose"
        variant="soft"
      />
    </AppPageHeader>

    <AppPageBody class="max-lg:block max-lg:[&>:first-child]:contents max-lg:[&>:first-child>div]:contents">
      <template #aside>
        <UContentSearchButton
          block
          class="mb-4 h-11 justify-start text-[0.9375rem] focus-visible:-outline-offset-2!"
          :collapsed="false"
          :label="$t('statutes.search')"
        />
        <UContentToc
          v-model:open="contentsOpen"
          :aria-label="$t('statutes.contents')"
          :links="document?.body?.toc?.links ?? []"
          :title="$t('statutes.contents')"
          :ui="{
            root: '-mx-5 mb-8 bg-default px-5 backdrop-blur-none sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:mb-0 lg:max-h-[calc(100dvh-var(--ui-header-height)-8.25rem)] lg:px-0 max-lg:overflow-visible',
            container: 'border-solid py-0 sm:py-0 lg:py-0',
            trigger: 'mt-0 min-h-12 flex-none py-0 text-[0.9375rem] focus-visible:-outline-offset-2! lg:min-h-10',
            content: 'max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100dvh-var(--ui-header-height)-3rem)] max-lg:overflow-y-auto max-lg:border-b max-lg:border-default max-lg:bg-default max-lg:px-5 max-lg:py-2 sm:max-lg:px-6',
            link: 'min-h-8 py-1.5 leading-5 focus-visible:-outline-offset-2! max-lg:min-h-11',
          }"
          @move="contentsOpen = false"
        >
          <template #link="{ link }">
            <span
              class="transition-colors group-hover:text-highlighted"
              :class="[link.id === currentHeading ? 'text-primary' : 'text-toned', { 'font-semibold': link.depth === 2 }]"
              lang="sv-SE"
            >{{ link.text }}</span>
          </template>
        </UContentToc>
      </template>

      <article class="statutes-text article-text" lang="sv-SE">
        <ContentRenderer v-if="readable" :value="readable" />
      </article>

      <section
        id="propose"
        aria-labelledby="propose-title"
        class="mt-16 max-w-[42rem] scroll-mt-[calc(var(--ui-header-height)+4.5rem)] rounded-lg border border-default bg-muted p-6 sm:p-8 lg:scroll-mt-[calc(var(--ui-header-height)+2rem)]"
        tabindex="-1"
      >
        <h2 id="propose-title" class="type-group text-highlighted">{{ $t("statutes.propose_title") }}</h2>
        <p class="type-body mt-3 text-pretty text-toned">{{ $t("statutes.propose_text") }}</p>
        <p class="type-body mt-3 text-pretty text-toned">{{ $t("statutes.propose_github") }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <UButton
            class="max-sm:w-full"
            icon="i-ph-envelope-simple"
            :label="$t('statutes.propose_email')"
            size="lg"
            :to="`mailto:styrelsen@zyner.org?subject=${encodeURIComponent($t('statutes.propose_subject'))}`"
          />
          <UButton
            class="max-sm:w-full"
            color="neutral"
            icon="i-simple-icons-github"
            :label="$t('statutes.propose_edit')"
            size="lg"
            target="_blank"
            to="https://github.com/zynerorg/frontpage/edit/main/web/content/sv/statutes.md"
            variant="subtle"
          />
        </div>
      </section>
    </AppPageBody>

    <ClientOnly>
      <UContentSearch
        :color-mode="false"
        :content="{ onCloseAutoFocus: onSearchClose }"
        :fuse="{ resultLimit: 40 }"
        :groups="groups"
        :placeholder="$t('statutes.search')"
        :title="$t('statutes.search')"
      >
        <template #item-label="{ item, ui }">
          <span class="[&>span+span]:ms-1" lang="sv-SE">
            <span v-if="item.prefix" :class="ui.itemLabelPrefix()">{{ item.prefix }}</span>
            <span v-if="item.labelHtml" :class="ui.itemLabelBase()" v-html="item.labelHtml" />
            <span v-else :class="ui.itemLabelBase()">{{ item.label }}</span>
            <span v-if="item.suffixHtml" :class="ui.itemLabelSuffix()" v-html="item.suffixHtml" />
            <span v-else :class="ui.itemLabelSuffix()">{{ item.suffix }}</span>
          </span>
        </template>
      </UContentSearch>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { downloadStatutesPdf } from "~/utils/statutes-pdf"

const { locale, localeProperties } = useI18n()
const localePath = useLocalePath()
const downloading = ref(false)
const contentsOpen = ref(false)

const { data: document } = await useAsyncData("statutes-document", () =>
  queryCollection("statutes").first(),
)

const readable = computed(() => {
  const source = document.value
  return source && { ...source, body: { ...source.body, value: (source.body.value as unknown[]).map(joinHyphens) } }
})

const currentHeading = useCurrentHeading(() =>
  (document.value?.body?.toc?.links ?? []).flatMap(link => [link.id, ...(link.children ?? []).map(child => child.id)]),
)

const adoption = computed(() => {
  const adopted = document.value?.adopted
  const meeting = document.value?.meeting
  if (!adopted || (meeting !== "ordinary" && meeting !== "extraordinary")) {
    return ""
  }

  const date = locale.value === "sv"
    ? adopted
    : new Intl.DateTimeFormat(localeProperties.value.language, { dateStyle: "long", timeZone: "UTC" }).format(new Date(adopted))

  return $t(`statutes.adopted.${meeting}`, { date })
})

const { data: sections } = await useAsyncData("statutes-search", () =>
  queryCollectionSearchSections("statutes"),
)

let chosen = false

const groups = computed(() => [{
  id: "statutes",
  items: (sections.value ?? [])
    .filter(section => section.id.includes("#"))
    .map(section => {
      const prefix = section.titles.slice(1).filter(Boolean)

      return {
        label: section.title,
        suffix: section.content,
        prefix: prefix.length ? `${prefix.join(" > ")} >` : undefined,
        to: section.id.replace(/^\/statutes/, localePath("/statutes")),
        icon: "i-ph-hash",
        active: false,
        onSelect: () => {
          chosen = true
        },
      }
    }),
}])

const route = useRoute()

function onSearchClose(event: Event) {
  if (!chosen) {
    return
  }

  chosen = false
  event.preventDefault()
  const id = decodeURIComponent(route.hash.slice(1))
  if (!id) {
    return
  }

  nextTick(() => {
    requestAnimationFrame(() => {
      window.document.getElementById(id)?.scrollIntoView()
    })
  })
}

const title = computed(() => $t("pages.statutes.title"))

usePageSeo({ title, description: adoption, cover: "§" })

useSchemaOrg([
  defineArticle({
    headline: title.value,
    inLanguage: "sv-SE",
    datePublished: document.value?.adopted,
  }),
])

async function downloadPdf(event: MouseEvent) {
  if (downloading.value || !document.value) {
    return
  }

  const button = event.currentTarget as HTMLElement
  downloading.value = true
  try {
    await downloadStatutesPdf(document.value, adoption.value)
  } finally {
    downloading.value = false
    await nextTick()
    button.focus({ preventScroll: true })
  }
}
</script>

<style scoped>
.statutes-text :deep(h2:not(:first-child)) {
  border-top: 1px solid var(--ui-border);
  padding-top: 2.5rem;
}

.statutes-text :deep(:is(h2, p, ul, ol)) {
  max-width: 42rem;
}

@media (max-width: 359px) {
  .statutes-text :deep(h2) {
    font-size: 1.375rem;
  }
}

.statutes-text :deep(ol) {
  padding-inline-start: 2.25rem;
}

.statutes-text :deep(li)::marker {
  font-variant-numeric: normal;
}
</style>
