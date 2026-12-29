<template>
  <div class="mt-8 space-y-6">
    <UFormField :label="$t('join.distro')">
      <URadioGroup
        v-model="values.distro"
        :aria-label="$t('join.distro')"
        indicator="end"
        :items="distros"
        :orientation="anyOrientation"
        :ui="choiceUi"
        variant="card"
      />
    </UFormField>

    <UFormField
      v-if="values.distro === 'custom'"
      :class="{ 'join-error': errors.distroCustom }"
      :error="errors.distroCustom"
      :label="$t('join.distro_custom')"
    >
      <UInput
        v-model="values.distroCustom"
        aria-required="true"
        autocomplete="off"
        class="w-full"
        :placeholder="$t('join.distro_custom_placeholder')"
      />
    </UFormField>

    <UFormField
      :class="{ 'join-error': errors.username }"
      :error="errors.username"
      :help="$t('join.username_hint')"
      :label="$t('join.username')"
    >
      <UInput
        v-model="values.username"
        aria-required="true"
        autocapitalize="none"
        autocomplete="off"
        class="w-full"
        maxlength="32"
        placeholder="anna"
        spellcheck="false"
      />
    </UFormField>

    <UFormField :label="$t('join.login')">
      <URadioGroup
        v-model="values.login"
        :aria-label="$t('join.login')"
        indicator="end"
        :items="loginItems"
        :orientation="anyOrientation"
        :ui="choiceUi"
        variant="card"
      />
    </UFormField>

    <div v-if="values.login === 'ssh'">
      <UFormField
        :class="{ 'join-error': errors.sshKey }"
        :error="errors.sshKey"
        :help="$t('join.ssh_hint')"
        :label="$t('join.ssh')"
      >
        <UTextarea
          v-model="values.sshKey"
          aria-required="true"
          autocapitalize="none"
          autocomplete="off"
          class="w-full"
          :placeholder="$t('join.ssh_placeholder')"
          :rows="3"
          spellcheck="false"
          :ui="{ base: 'resize-none font-mono text-sm/6' }"
        />
      </UFormField>
      <JoinHelpLink to="/help/ssh-key">
        {{ $t("join.ssh_find") }}
      </JoinHelpLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { anyOrientation, choiceUi } from "./types"
import type { ChoiceOption, DistroId, JoinErrors, JoinValues, Login } from "./types"

defineProps<{
  distros: ChoiceOption<DistroId>[]
  errors: JoinErrors
  loginItems: ChoiceOption<Login>[]
  values: JoinValues
}>()
</script>
