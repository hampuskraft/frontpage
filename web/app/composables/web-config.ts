export type Partner = {
  id: string
  title: string
  icon?: string
  link?: string | null
  popular?: boolean
  tile?: "dark" | "light"
}

export type Role = {
  id: string
  name: string
  weight?: number
}

export type UserLink = {
  type: string
  link: string
}

export type User = {
  id: string
  name: string
  avatar: string | null
  teams: { id: string, roles: string[] | null }[]
  links: UserLink[] | null
}

type WebConfig = {
  partners: Partner[]
  roles: Role[]
  users: User[]
}

const emptyConfig: WebConfig = {
  partners: [],
  roles: [],
  users: [],
}

export function webImage(kind: "users" | "partners", id: string, src: string) {
  return /\.svg(\?|$)/i.test(src) ? src : `/images/${kind}/${encodeURIComponent(id)}`
}

export function avatarFor(users: User[], name: string | null | undefined) {
  const user = users.find(item => item.name === name)
  return user?.avatar ? { alt: name ?? "", src: webImage("users", user.id, user.avatar), original: user.avatar } : undefined
}

export async function useWebConfig() {
  const { data } = await useAsyncData("web-config", async () => {
    try {
      const loaded = await $fetch<Partial<WebConfig>>("/config.json")

      return {
        partners: loaded.partners ?? [],
        roles: loaded.roles ?? [],
        users: loaded.users ?? [],
      }
    }
    catch {
      return emptyConfig
    }
  }, {
    default: () => emptyConfig,
  })

  return { config: computed(() => data.value ?? emptyConfig) }
}
