export function useCurrentHeading(ids: MaybeRefOrGetter<string[]>) {
  const current = ref("")
  let frame = 0

  function update() {
    frame = 0
    const list = toValue(ids)
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
    const passed = list.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 160)
    current.value = (atEnd ? list.at(-1) : passed.at(-1)) ?? list[0] ?? ""
  }

  function schedule() {
    frame ||= requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule, { passive: true })
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener("scroll", schedule)
    window.removeEventListener("resize", schedule)
  })

  return current
}
