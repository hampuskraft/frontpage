<template>
  <HomeSection v-if="groups.length" id="team" :title="$t('team.title')">
    <div class="space-y-10 lg:space-y-16">
      <section v-for="group in groups" :key="group.id" :aria-labelledby="`team-${group.id}`" class="grid gap-y-4 border-t border-default pt-6 md:gap-y-6 lg:grid-cols-4 lg:gap-x-12 lg:pt-10">
        <h3 :id="`team-${group.id}`" class="type-group text-highlighted">
          {{ group.title }}
        </h3>
        <ul class="grid md:grid-cols-4 md:gap-x-6 md:gap-y-10 lg:col-span-3">
          <li
            v-for="member in group.members"
            :key="member.id"
            class="flex min-h-20 items-center gap-4 py-4 max-md:not-first:border-t max-md:border-default md:min-h-0 md:py-0 md:flex-col md:items-stretch md:gap-0"
            itemscope
            itemtype="https://schema.org/Person"
          >
            <UAvatar
              :alt="member.avatar ? photoAlt(member) : undefined"
              class="size-12 shrink-0 rounded-lg bg-elevated text-base md:aspect-square md:size-auto md:min-h-0 md:w-full md:text-3xl"
              loading="lazy"
              :src="member.avatar ? webImage('users', member.id, member.avatar) : undefined"
              :text="member.avatar ? undefined : initials(member.name)"
              :ui="{ image: 'rounded-lg object-[50%_25%]', fallback: 'text-toned' }"
            />

            <div class="min-w-0 flex-1 md:mt-3">
              <p class="text-[0.9375rem] leading-6 font-semibold text-highlighted" itemprop="name">
                {{ member.name }}
              </p>
              <p v-if="primaryRole(member)" class="type-small text-muted" itemprop="jobTitle">
                {{ primaryRole(member) }}
              </p>
            </div>

            <div v-if="member.links?.length" class="-me-3 flex shrink-0 md:-ms-3 md:me-0">
              <UButton
                v-for="(link, index) in contactLinks(member)"
                :key="index"
                :aria-label="`${member.name}, ${linkLabel(link.type)}`"
                class="size-11 text-muted hover:text-highlighted"
                color="neutral"
                :icon="linkIcon(link.type)"
                rel="noopener noreferrer"
                target="_blank"
                :to="link.link"
                variant="ghost"
              />
            </div>

            <meta v-if="member.avatar" :content="member.avatar" itemprop="image">
            <meta v-for="link in profileLinks(member)" :key="link" :content="link" itemprop="sameAs">
          </li>
        </ul>
      </section>
    </div>
  </HomeSection>
</template>

<script setup lang="ts">
import type { User as Member } from "~/composables/web-config"

const { locale, t, te } = useI18n()
const { config } = await useWebConfig()

const roles = computed(() => config.value.roles)

const members = computed(() => [...config.value.users].sort((a, b) => roleWeight(b) - roleWeight(a)))

const groups = computed(() => [
  { id: "board", title: t("team.board"), members: members.value.filter(isBoardMember) },
  { id: "others", title: t("team.others"), members: members.value.filter(member => !isBoardMember(member)) },
].filter(group => group.members.length))

const linkIcons: Record<string, string> = {
  email: "i-ph-envelope-simple",
  linkedin: "i-ph-linkedin-logo",
  pgp: "i-ph-key",
}

function isBoardMember(member: Member) {
  return member.teams.some(team => team.id === "styrelsen")
}

function findPrimaryRole(member: Member) {
  const roleId = member.teams.flatMap(team => team.roles ?? [])[0]

  return roles.value.find(role => role.id === roleId)
}

function primaryRole(member: Member) {
  const role = findPrimaryRole(member)

  if (!role) {
    return ""
  }

  const key = `team.roles.${role.id}`
  return locale.value !== "sv" && te(key) ? t(key) : role.name
}

function roleWeight(member: Member) {
  return findPrimaryRole(member)?.weight ?? 0
}

function contactLinks(member: Member) {
  return [...(member.links ?? [])]
    .sort((a, b) => Number(a.type === "email") - Number(b.type === "email"))
    .slice(-3)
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
  return linkIcons[type] || "i-ph-link-simple"
}

function linkLabel(type: string) {
  const labels: Record<string, string> = { email: t("join.email"), linkedin: "LinkedIn", pgp: "PGP" }
  return labels[type] ?? type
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
