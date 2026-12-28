<template>
  <UPageSection
    v-if="members.length"
    :description="$t('team.intro')"
    :headline="$t('team.caption')"
    :title="$t('team.title')"
  >
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <UPageCard
        v-for="member in members"
        :key="member.id"
        class="min-w-0"
        itemscope
        itemtype="https://schema.org/Person"
        variant="subtle"
      >
        <div class="flex items-center gap-3">
          <UAvatar
            v-if="member.avatar"
            :alt="photoAlt(member)"
            class="size-12 shrink-0 rounded-lg"
            :src="member.avatar"
          />

          <div class="min-w-0 flex-1">
            <p class="truncate font-semibold text-highlighted" itemprop="name">
              {{ member.name }}
            </p>
            <p class="truncate text-sm text-muted">@{{ member.id }}<span v-if="primaryRole(member)" itemprop="jobTitle"> · {{ primaryRole(member) }}</span></p>
          </div>

          <div v-if="member.links?.length" class="ms-auto flex shrink-0 gap-1">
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
      </UPageCard>
    </div>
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
