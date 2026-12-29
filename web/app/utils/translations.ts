type Translated = { locale: string, slug: string }

export function pickTranslations<T extends Translated>(items: T[], preferred: string[]) {
  const rank = (item: T) => {
    const index = preferred.indexOf(item.locale)
    return index < 0 ? preferred.length : index
  }

  const picked = new Map<string, T>()
  for (const item of items) {
    const current = picked.get(item.slug)
    if (!current || rank(item) < rank(current)) {
      picked.set(item.slug, item)
    }
  }

  return [...picked.values()]
}

export function pickTranslation<T extends Translated>(items: T[], preferred: string[]) {
  const [item] = pickTranslations(items, preferred)
  return item && { item, languages: items.map(translation => translation.locale) }
}
