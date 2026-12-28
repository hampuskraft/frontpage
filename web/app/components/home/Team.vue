<template>
  <UPageSection
    v-if="members.length"
    :description="$t('team.intro')"
    :headline="$t('team.caption')"
    :title="$t('team.title')"
  >
    <UPageGrid class="text-start lg:grid-cols-4">
      <UCard
        v-for="member in members"
        :key="member.id"
        class="h-full"
        variant="outline"
      >
        <div
          class="flex min-w-0 items-center gap-3 sm:flex-col sm:items-start sm:gap-3"
          itemscope
          itemtype="https://schema.org/Person"
        >
      <UAvatar
        :alt="member.avatar ? photoAlt(member) : undefined"
        class="size-12 shrink-0 rounded-lg sm:size-16"
        size="3xl"
        :src="member.avatar || undefined"
        :text="member.avatar ? undefined : initials(member.name)"
      />

      <div class="min-w-0 flex-1">
        <p class="text-lg font-semibold text-pretty text-highlighted" itemprop="name">
          {{ member.name }}
        </p>
        <p class="text-sm text-pretty text-muted">@{{ member.id }}<span v-if="primaryRole(member)" itemprop="jobTitle"> · {{ primaryRole(member) }}</span></p>
      </div>
      <div v-if="member.links?.length" class="flex shrink-0 gap-1">
        <UButton
          v-for="(link, index) in member.links.slice(0, 3)"
          :key="index"
          :aria-label="`${member.name}, ${link.type}`"
          color="neutral"
          :icon="linkIcon(link.type)"
          rel="noopener noreferrer"
          size="sm"
          square
          target="_blank"
          :title="link.type"
          :to="link.link"
          variant="ghost"
        />
      </div>

      <meta
        v-if="member.avatar"
        :content="member.avatar"
        itemprop="image"
      >
      <meta
        v-for="link in profileLinks(member)"
        :key="link"
        :content="link"
        itemprop="sameAs"
      >
        </div>
      </UCard>
    </UPageGrid>
  </UPageSection>
</template>

<script setup lang="ts">
import type { User as Member } from "~/composables/web-config"

const { config } = await useWebConfig()

const members = computed(() => config.value.users)
const roles = computed(() => config.value.roles)

const linkIcons: Record<string, string> = {
  email: "i-mdi-email",
  linkedin: "i-mdi-linkedin",
  pgp: "i-mdi-key",
}

function primaryRole(member: Member) {
  const roleId = member.teams.flatMap(team => team.roles ?? [])[0]

  if (!roleId) {
    return ""
  }

  return roles.value.find(role => role.id === roleId)?.name ?? ""
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part.charAt(0).toUpperCase())
    .join("")
}

function photoAlt(member: Member) {
  const role = primaryRole(member)

  if (role) {
    return $t("team.photo_alt", { name: member.name, role })
  }

  return $t("team.photo_alt_name", { name: member.name })
}

function profileLinks(member: Member) {
  return (member.links ?? [])
    .map(link => link.link)
    .filter(link => link.startsWith("https://") || link.startsWith("http://"))
}

function linkIcon(type: string) {
  return linkIcons[type] || "i-mdi-link"
}

const people = computed(() => members.value.map((member) => {
  const role = primaryRole(member)
  const sameAs = profileLinks(member)
  const email = (member.links ?? []).find(link => link.type === "email")?.link.replace(/^mailto:/, "")

  return definePerson({
    "@id": `https://zyner.org/#person-${member.id}`,
    name: member.name,
    jobTitle: role || undefined,
    image: member.avatar || undefined,
    email: email || undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    worksFor: { "@id": "https://zyner.org/#identity" },
  })
}))

useSchemaOrg(people)
</script>
