export function useLanguages() {
  const { locale, locales, localeProperties } = useI18n()

  function languageName(code: string) {
    return new Intl.DisplayNames([localeProperties.value.language ?? code], { type: "language" }).of(code) ?? code
  }

  function languageTag(code: string) {
    return locales.value.find(item => item.code === code)?.language ?? code
  }

  function foreignLanguage(code: string) {
    return code === locale.value ? undefined : languageTag(code)
  }

  return { languageName, languageTag, foreignLanguage }
}

export function useAvailableLanguages() {
  const { locale } = useI18n()
  const route = useRoute()
  const localePath = useLocalePath()
  const setI18nParams = useSetI18nParams()
  const { url } = useSiteConfig()

  return (shown: string, available: string[]) => {
    setI18nParams(Object.fromEntries(available.map(code => [code, route.params])))

    if (shown !== locale.value) {
      const original = localePath({ name: String(route.name), params: route.params }, shown as typeof locale.value)
      useHead({ link: [{ rel: "canonical", href: new URL(original, url).href }] })
    }
  }
}
