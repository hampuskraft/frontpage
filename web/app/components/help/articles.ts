export const helpTopics = ["membership", "payment", "resources", "association"] as const

export async function useHelpArticles() {
  const { locale, t } = useI18n()
  const localePath = useLocalePath()

  const { data } = await useAsyncData(
    () => `help-articles-${locale.value}`,
    () => queryCollection("help")
      .where("locale", "=", locale.value)
      .order("order", "ASC")
      .select("title", "description", "slug", "category", "path")
      .all(),
  )

  return computed(() => helpTopics.map(topic => ({
    id: topic,
    title: t(`help.topics.${topic}`),
    articles: (data.value ?? [])
      .filter(article => article.category === topic)
      .map(article => ({ ...article, to: localePath(`/help/${article.slug}`) })),
  })))
}
