<template>
  <section aria-labelledby="join-faq">
    <h2 id="join-faq" class="type-group text-highlighted">
      {{ $t("join.faq_title") }}
    </h2>

    <dl class="mt-6 divide-y divide-default border-y border-default">
      <div v-for="item in items" :key="item.key" class="py-5 lg:grid lg:grid-cols-3 lg:gap-x-12">
        <dt class="type-item text-balance text-highlighted">
          {{ $t(`join.faq.${item.key}_q`) }}
        </dt>
        <dd class="type-body mt-1 text-pretty text-toned lg:col-span-2 lg:mt-0">
          <i18n-t v-if="item.key === 'leave'" keypath="join.faq.leave_a" scope="global" tag="p">
            <template #email>
              <ULink class="text-link" to="mailto:styrelsen@zyner.org">styrelsen@zyner.org</ULink>
            </template>
          </i18n-t>
          <p v-else>
            {{ keepHyphens($t(`join.faq.${item.key}_a`)) }}
          </p>
          <JoinHelpLink class="-mb-2.5" :to="`/help/${item.slug}`">
            {{ $t("join.faq_more") }}<span class="sr-only">: {{ $t(`join.faq.${item.key}_q`) }}</span>
          </JoinHelpLink>
        </dd>
      </div>
    </dl>

    <JoinHelpLink class="mt-3" to="/help">
      {{ $t("join.faq_all") }}
    </JoinHelpLink>
  </section>
</template>

<script setup lang="ts">
import type { FaqItem } from "./types"

defineProps<{
  items: readonly FaqItem[]
}>()
</script>
