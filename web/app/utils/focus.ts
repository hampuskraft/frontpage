export async function focusFirstButton(group: HTMLElement | null) {
  await nextTick()
  group?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
}

export function keepFocus(event: MouseEvent, action: () => void) {
  const group = (event.currentTarget as HTMLElement).parentElement
  action()
  void focusFirstButton(group)
}
