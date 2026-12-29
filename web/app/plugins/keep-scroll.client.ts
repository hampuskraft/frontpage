export default defineNuxtPlugin(() => {
  const page = (route: { name?: unknown, params: object }) =>
    `${String(route.name ?? "").split("___")[0]} ${JSON.stringify(route.params)}`

  useRouter().beforeEach((to, from) => {
    if (to.name && page(to) === page(from)) {
      to.meta.scrollToTop = false
    }
    else {
      delete to.meta.scrollToTop
    }
  })
})
