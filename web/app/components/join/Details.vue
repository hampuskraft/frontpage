<template>
  <div class="mt-8 space-y-6">
    <UFormField
      :class="{ 'join-error': errors.email }"
      :error="errors.email"
      :label="$t('join.email')"
    >
      <UInput
        v-model="values.email"
        aria-required="true"
        autocomplete="email"
        class="w-full"
        :placeholder="$t('join.email_placeholder')"
        type="email"
      />
    </UFormField>

    <div class="grid items-start gap-6 sm:grid-cols-2 lg:gap-x-12">
      <UFormField
        :class="{ 'join-error': errors.name }"
        :error="errors.name"
        :label="$t('join.name')"
      >
        <UInput
          v-model="values.name"
          aria-required="true"
          autocomplete="name"
          class="w-full"
          :placeholder="$t('join.name_placeholder')"
        />
      </UFormField>

      <UFormField
        :class="{ 'join-error': errors.phone }"
        :error="errors.phone"
        :label="$t('join.phone')"
      >
        <div
          class="field-group flex items-center rounded-md bg-default ring ring-inset has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-primary"
          :class="errors.phone ? 'ring-error' : 'ring-accented'"
        >
          <UDropdownMenu
            :content="{ align: 'start' }"
            :external-icon="false"
            :items="phoneItems"
            :modal="false"
            :ui="{ item: 'items-center' }"
          >
            <UButton
              :aria-label="`${$t('join.phone_code')} ${phoneCountry.prefix}`"
              class="m-1 h-9 gap-2 px-2"
              color="neutral"
              size="xl"
              type="button"
              variant="ghost"
            >
              <UIcon class="block h-4 w-5 shrink-0" :name="flagIcon(phoneCountry.code)" />
              <span class="font-normal tabular-nums">{{ phoneCountry.prefix }}</span>
              <UIcon class="size-4 shrink-0 text-muted" name="i-ph-caret-down" />
            </UButton>
          </UDropdownMenu>
          <USeparator class="h-5" orientation="vertical" />
          <UInput
            v-model="values.phone"
            aria-required="true"
            autocomplete="tel-national"
            class="min-w-0 flex-1"
            :placeholder="values.phonePrefix === '+46' ? '070-174 06 05' : $t('join.phone_placeholder')"
            type="tel"
            :ui="{ base: 'h-11 ring-0' }"
            variant="none"
          />
        </div>
      </UFormField>
    </div>

    <UFormField
      :class="{ 'join-error': errors.address }"
      :error="errors.address"
      :help="$t('join.address_help')"
      :label="$t('join.address')"
    >
      <UInput
        v-model="values.address"
        aria-required="true"
        autocomplete="street-address"
        class="w-full"
        :placeholder="$t('join.address_placeholder')"
      />
    </UFormField>

    <div class="grid items-start gap-6 sm:grid-cols-12 lg:grid-cols-3 lg:gap-x-12">
      <UFormField
        class="sm:col-span-3 lg:col-span-1"
        :class="{ 'join-error': errors.postalCode }"
        :error="errors.postalCode"
        :label="$t('join.postal')"
      >
        <UInput
          v-model="values.postalCode"
          aria-required="true"
          autocomplete="postal-code"
          class="w-full"
          placeholder="123 45"
        />
      </UFormField>

      <UFormField
        class="sm:col-span-5 lg:col-span-1"
        :class="{ 'join-error': errors.city }"
        :error="errors.city"
        :label="$t('join.city')"
      >
        <UInput
          v-model="values.city"
          aria-required="true"
          autocomplete="address-level2"
          class="w-full"
          placeholder="Stockholm"
        />
      </UFormField>

      <UFormField
        class="sm:col-span-4 lg:col-span-1"
        :class="{ 'join-error': errors.country }"
        :error="errors.country"
        :help="$t('join.country_help')"
        :label="$t('join.country')"
      >
        <USelect
          :model-value="values.country ?? undefined"
          aria-required="true"
          :avatar="countryAvatar"
          autocomplete="country"
          class="w-full"
          :items="phoneCountries"
          label-key="name"
          :placeholder="$t('join.country_placeholder')"
          value-key="code"
          @update:model-value="values.country = $event"
        />
      </UFormField>
    </div>
  </div>
</template>

<script setup lang="ts">

import type { JoinErrors, JoinValues, PhoneCountry, PhoneItem } from "./types"

const props = defineProps<{
  errors: JoinErrors
  phoneCountries: PhoneCountry[]
  phoneCountry: PhoneCountry
  phoneItems: PhoneItem[][]
  values: JoinValues
}>()

const countryAvatar = computed(() =>
  props.phoneCountries.find(country => country.code === props.values.country)?.avatar,
)
</script>
