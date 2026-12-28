<template>
  <div class="mt-6 space-y-4">
    <UFormField
      :class="{ 'join-error': errors.username }"
      :error="errors.username"
      :help="$t('join.username_hint')"
      :label="$t('join.username')"
    >
      <UInput
        v-model="values.username"
        autocomplete="off"
        class="w-full"
      />
    </UFormField>

    <UFormField
      :class="{ 'join-error': errors.distro }"
      :error="errors.distro"
      :label="$t('join.distro')"
    >
      <USelect
        v-model="values.distro"
        class="w-full"
        :items="distros"
        label-key="label"
        value-key="value"
      />
    </UFormField>

    <UFormField
      v-if="values.distro === 'custom'"
      :class="{ 'join-error': errors.distroCustom }"
      :error="errors.distroCustom"
      :label="$t('join.distro_custom')"
    >
      <UInput v-model="values.distroCustom" class="w-full" />
    </UFormField>

    <UFormField :label="$t('join.login')">
      <UToggleGroup
        active-color="primary"
        active-variant="solid"
        :aria-label="$t('join.login')"
        attached
        class="w-full"
        color="neutral"
        :items="loginItems"
        :model-value="values.login"
        variant="outline"
        @update:model-value="onLogin"
      />
    </UFormField>

    <UFormField
      v-if="values.login !== 'password'"
      :class="{ 'join-error': errors.sshKey }"
      :error="errors.sshKey"
      :help="$t('join.ssh_hint')"
      :label="$t('join.ssh')"
    >
      <UTextarea
        v-model="values.sshKey"
        autoresize
        class="w-full"
        :rows="3"
      />
    </UFormField>
    <UAlert
      v-else
      color="neutral"
      :description="$t('join.password_notice')"
      variant="subtle"
    />
  </div>
</template>

<script setup lang="ts">
import type { DistroOption, JoinErrors, JoinValues, LoginOption } from "./types"

const props = defineProps<{
  distros: DistroOption[]
  errors: JoinErrors
  loginItems: LoginOption[]
  values: JoinValues
}>()

function onLogin(value: unknown) {
  if (value === "ssh" || value === "password") {
    props.values.login = value
  }
}
</script>
