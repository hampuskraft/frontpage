<template>
  <UPageSection
    v-if="members.length"
    :description="$t('team.intro')"
    :headline="$t('team.caption')"
    :title="$t('team.title')"
  >
    <div>
      <section
        v-for="group in groups"
        :key="group.id"
        class="grid gap-6 border-t border-default py-10 text-start last:pb-0 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8"
      >
        <h3 class="text-xl font-semibold text-highlighted">
          {{ group.title }}
        </h3>

        <ul class="grid gap-x-12 gap-y-8 md:grid-cols-2">
          <li
            v-for="member in group.members"
            :key="member.id"
            class="flex min-w-0 items-center gap-4"
            itemscope
            itemtype="https://schema.org/Person"
          >
            <UAvatar
              :alt="member.avatar ? photoAlt(member) : undefined"
              class="size-14 shrink-0 text-lg"
              size="3xl"
              :src="member.avatar || undefined"
              :text="member.avatar ? undefined : initials(member.name)"
              :ui="{ image: 'object-[50%_25%]' }"
            />

            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-baseline gap-x-2">
                <p class="font-semibold text-pretty text-highlighted" itemprop="name">
                  {{ member.name }}
                </p>
                <p class="text-sm text-dimmed">
                  @{{ member.id }}
                </p>
              </div>
              <p v-if="primaryRole(member)" class="text-sm text-pretty text-muted" itemprop="jobTitle">
                {{ primaryRole(member) }}
              </p>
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
          </li>
        </ul>
      </section>
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
import type { User as Member } from "~/composables/web-config"

const { config } = await useWebConfig()

const members = computed(() => config.value.users)
const roles = computed(() => config.value.roles)

const groups = computed(() => {
  const sorted = [...members.value].sort((a, b) => roleWeight(b) - roleWeight(a))

  return [
    { id: "board", title: $t("team.board"), members: sorted.filter(isBoardMember) },
    { id: "others", title: $t("team.others"), members: sorted.filter(member => !isBoardMember(member)) },
  ].filter(group => group.members.length)
})

const linkIcons: Record<string, string> = {
  email: "i-mdi-email",
  linkedin: "i-mdi-linkedin",
  pgp: "i-mdi-key",
}

function isBoardMember(member: Member) {
  return member.teams.some(team => team.id === "styrelsen")
}

function findPrimaryRole(member: Member) {
  const roleId = member.teams.flatMap(team => team.roles ?? [])[0]

  return roles.value.find(role => role.id === roleId)
}

function primaryRole(member: Member) {
  return findPrimaryRole(member)?.name ?? ""
}

function roleWeight(member: Member) {
  return findPrimaryRole(member)?.weight ?? 0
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
