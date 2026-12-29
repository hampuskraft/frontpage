export default defineI18nLocaleDetector((event, config) => {
  const code = getRouterParam(event, "locale")
  return code || config.defaultLocale
})
