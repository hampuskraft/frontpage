import { h, nextTick, render, Suspense, type VNode } from "vue"
import { ContentRenderer, UContainer, UFooter, UPage, UPageBody, UPageHeader, UTheme } from "#components"
import { useNuxtApp } from "#app"

const logoUrl = "https://s3.zyner.org/brand/logo.svg"
const noPadding = "px-0 sm:px-0 lg:px-0"

type Renderer = typeof import("takumi-pdf/no-init").render

let renderer: Promise<Renderer> | undefined

function loadRenderer() {
  renderer ??= (async () => {
    const [{ default: init, render: renderPdf }, { default: wasmUrl }] = await Promise.all([
      import("takumi-pdf/no-init"),
      import("takumi-pdf/wasm-url"),
    ])
    await init({ module_or_path: wasmUrl })
    return renderPdf
  })().catch((error: unknown) => {
    renderer = undefined
    throw error
  })

  return renderer
}

function footerNode(caption: string) {
  return h(UFooter, {
    class: "w-full text-sm text-muted",
    ui: {
      center: "hidden",
      container: `w-auto mx-16 flex flex-row items-center justify-between border-t border-default ${noPadding}`,
      left: "order-1 mt-0 justify-start gap-x-3",
      right: "order-2 mt-0 flex-row items-center justify-end",
    },
  }, {
    left: () => [
      h("img", {
        alt: "",
        class: "size-10 rounded-lg",
        height: 40,
        src: logoUrl,
        width: 40,
      }),
      caption,
    ],
    right: () => h("span", { class: "pageNumber" }),
  })
}

function sheetNode(value: object, title: string, adoption: string, onResolve: () => void) {
  return h(UTheme, {
    props: {
      prose: {
        h1: { anchor: false },
        h2: { anchor: false },
        h3: { anchor: false },
        h4: { anchor: false },
      },
    },
  }, () => h(Suspense, { onResolve }, () => h(UContainer, { class: noPadding }, () => [
    h(UPageHeader, {
      description: adoption || undefined,
      title,
    }),
    h(UPage, null, () => h(UPageBody, null, () => h("article", { lang: "sv-SE" }, [
      h(ContentRenderer, { value }),
    ]))),
  ])))
}

function mount(vnode: VNode, host = document.createElement("div")) {
  vnode.appContext = useNuxtApp().vueApp._context
  render(vnode, host)
  return host
}

function pageCss() {
  return [...document.styleSheets].flatMap((styleSheet) => {
    try {
      return [...styleSheet.cssRules].map(rule => rule.cssText)
    } catch {
      return []
    }
  }).join("\n") + `
:root { --spacing: 3px; --text-sm: 11px; --text-lg: 15px; --text-xl: 16px; --text-2xl: 18px; --text-3xl: 22px; --text-4xl: 26px }
article, article p, article li { font-size: 13px }
article :is(h2, h3) { break-after: avoid }
footer [data-slot="container"] { margin-left: 64px; margin-right: 64px }`
}

function openSheet(value: object, title: string, adoption: string) {
  const host = document.createElement("div")
  const html = new Promise<string>((resolve) => {
    mount(sheetNode(value, title, adoption, () => {
      void nextTick(() => resolve(host.innerHTML))
    }), host)
  })

  return { host, html }
}

export async function downloadStatutesPdf(value: { adopted?: string, meeting?: string }, adoption: string) {
  const { $i18n, runWithContext } = useNuxtApp()
  const title = $i18n.t("statutes.title")
  const date = value.adopted ?? ""
  const fileName = value.meeting === "ordinary"
    ? $i18n.t("statutes.filename.ordinary", { date })
    : value.meeting === "extraordinary"
      ? $i18n.t("statutes.filename.extraordinary", { date })
      : $i18n.t("statutes.filename.base", { date })
  const org = $i18n.t("footer.org", { number: "802551-0390" })
  const caption = adoption ? `${org}, ${adoption}` : org
  const { footerHost, sheet } = await runWithContext(() => ({
    footerHost: mount(footerNode(caption)),
    sheet: openSheet(value, title, adoption),
  }))

  try {
    const [renderPdf, html, logo] = await Promise.all([
      loadRenderer(),
      sheet.html,
      fetch(logoUrl).then(async (response) => {
        if (!response.ok) {
          return
        }

        return new Uint8Array(await response.arrayBuffer())
      }).catch(() => undefined),
    ])
    const pdf = await renderPdf(html, {
      size: "a4",
      // 48/56/72pt from pdfmake. The footer band is full-bleed, so its container margin is pinned to the 64px sides.
      margin: { top: 75, right: 64, bottom: 96, left: 64 },
      lang: "sv-SE",
      metadata: { title },
      outline: true,
      css: pageCss(),
      footer: footerHost.innerHTML,
      images: logo ? [{ src: logoUrl, data: logo }] : undefined,
    })
    const url = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }))
    const link = document.createElement("a")
    link.href = url
    link.download = fileName
    link.click()
    URL.revokeObjectURL(url)
  } finally {
    render(null, sheet.host)
    render(null, footerHost)
  }
}
