export function useBlogPosts() {
  const { locale, defaultLocale } = useI18n()

  return useAsyncData(
    () => `blog-${locale.value}`,
    async () => pickTranslations(
      await queryCollection("blog")
        .select("title", "description", "date", "slug", "locale", "tags", "author", "cover")
        .order("date", "DESC")
        .all(),
      [locale.value, defaultLocale],
    ),
  )
}
