type PageSeo = {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  cover?: MaybeRefOrGetter<string | undefined>
}

export function usePageSeo({ title, description, cover }: PageSeo) {
  useSeoMeta({
    title,
    description,
    ogDescription: description,
    ogTitle: title,
  })

  const [image = ""] = defineOgImage("Cover", {
    title: toValue(title),
    description: toValue(description),
    subject: toValue(cover),
  }, {
    alt: toValue(title),
  })

  return new URL(image, useSiteConfig().url).href
}
