<template>
  <div class="mt-6 space-y-4">
    <UFormField
      :class="{ 'join-error': errors.email }"
      :error="errors.email"
      :label="$t('join.email')"
    >
      <UInput
        v-model="values.email"
        autocomplete="email"
        class="w-full"
        :placeholder="$t('join.email_placeholder')"
        type="email"
      />
    </UFormField>

    <UFormField
      :class="{ 'join-error': errors.name }"
      :error="errors.name"
      :label="$t('join.name')"
    >
      <UInput
        v-model="values.name"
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
        class="flex items-center rounded-md bg-default ring ring-inset focus-within:ring-2"
        :class="errors.phone ? 'ring-error' : 'ring-accented focus-within:ring-primary'"
      >
        <UDropdownMenu :external-icon="false" :items="phoneItems">
          <UButton
            autocomplete="tel-country-code"
            class="px-2.5"
            color="neutral"
            size="sm"
            type="button"
            variant="ghost"
          >
            <UIcon class="block h-4 w-5 shrink-0" :name="flagIcon(phoneCountry.code)" />
            <span class="font-normal">{{ phoneCountry.prefix }}</span>
            <UIcon class="size-5 text-muted" name="i-mdi-menu-down" />
          </UButton>
        </UDropdownMenu>
        <USeparator class="h-5" orientation="vertical" />
        <UInput
          v-model="values.phone"
          autocomplete="tel-national"
          class="min-w-0 flex-1"
          type="tel"
          variant="none"
        />
      </div>
    </UFormField>

    <UFormField
      :class="{ 'join-error': errors.address }"
      :error="errors.address"
      :label="$t('join.address')"
    >
      <UInput
        v-model="values.address"
        autocomplete="street-address"
        class="w-full"
        :placeholder="$t('join.address_placeholder')"
      />
    </UFormField>

    <div class="grid gap-4 sm:grid-cols-12">
      <UFormField
        class="sm:col-span-5"
        :class="{ 'join-error': errors.postalCode }"
        :error="errors.postalCode"
        :label="$t('join.postal')"
      >
        <UInput
          v-model="values.postalCode"
          autocomplete="postal-code"
          class="w-full"
        />
      </UFormField>

      <UFormField
        class="sm:col-span-7"
        :class="{ 'join-error': errors.city }"
        :error="errors.city"
        :label="$t('join.city')"
      >
        <UInput
          v-model="values.city"
          autocomplete="address-level2"
          class="w-full"
        />
      </UFormField>
    </div>

    <UFormField
      :class="{ 'join-error': errors.country }"
      :error="errors.country"
      :label="$t('join.country')"
    >
      <USelect
        v-model="values.country"
        :avatar="countryAvatar"
        autocomplete="country"
        class="w-full"
        :items="phoneCountries"
        label-key="name"
        :placeholder="$t('join.country')"
        value-key="code"
      />
    </UFormField>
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
