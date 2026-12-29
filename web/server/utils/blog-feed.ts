import type { H3Event } from "h3"
import { queryCollection } from "@nuxt/content/server"

type Node = string | [tag: string | null, props?: Record<string, unknown>, ...children: Node[]]

const keptTags = new Set([
  "a", "blockquote", "br", "code", "del", "em", "h2", "h3", "h4", "hr", "img", "li", "ol", "p", "pre",
  "strong", "table", "tbody", "td", "th", "thead", "tr", "ul",
])
const voidTags = new Set(["br", "hr", "img"])
const noteTags = new Set(["note", "tip", "warning", "caution", "callout"])
const hiddenTags = new Set(["script", "style"])

function escapeXml(value: string) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function toHtml(node: Node, base: string): string {
  if (typeof node === "string") {
    return escapeXml(node)
  }

  const [tag, props, ...children] = node
  if (tag && hiddenTags.has(tag)) {
    return ""
  }

  const inner = children.map(child => toHtml(child, base)).join("")
  if (tag && noteTags.has(tag)) {
    return `<blockquote>${inner}</blockquote>`
  }

  if (!tag || !keptTags.has(tag)) {
    return inner
  }

  const attributes = ["href", "src", "alt"]
    .filter(name => typeof props?.[name] === "string")
    .map((name) => {
      const value = String(props![name])
      const absolute = name !== "alt" && URL.canParse(value, base) ? new URL(value, base).href : value
      return ` ${name}="${escapeXml(absolute)}"`
    })
    .join("")

  return voidTags.has(tag) ? `<${tag}${attributes}>` : `<${tag}${attributes}>${inner}</${tag}>`
}

function rfc822(date: string) {
  return new Date(`${date}T00:00:00Z`).toUTCString().replace("GMT", "+0000")
}

function element(name: string, value: string) {
  return `<${name}>${escapeXml(value)}</${name}>`
}

export async function sendBlogFeed(event: H3Event) {
  const { locales, defaultLocale } = useRuntimeConfig(event).public.i18n
  const locale = getRouterParam(event, "locale") ?? defaultLocale
  const language = locales.find(item => typeof item === "object" && item.code === locale)
  if (typeof language !== "object") {
    throw createError({ statusCode: 404 })
  }

  const t = await useTranslation(event)
  const site = getSiteConfig(event).url
  const blogUrl = new URL(locale === defaultLocale ? "/blog" : `/${locale}/blog`, site).href
  const title = `${t("pages.blog.title")} - Zyner`

  const posts = await queryCollection(event, "blog")
    .where("locale", "=", locale)
    .order("date", "DESC")
    .all()

  const items = posts.map((post) => {
    const url = `${blogUrl}/${post.slug}`
    const nodes = (post.body as unknown as { value?: Node[] }).value ?? []

    return [
      "    <item>",
      `      ${element("title", post.title)}`,
      `      ${element("link", url)}`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      ${element("pubDate", rfc822(post.date))}`,
      `      ${element("dc:creator", post.author)}`,
      ...(post.tags ?? []).map(tag => `      ${element("category", t(`blog.tags.${tag}`))}`),
      `      ${element("description", post.description)}`,
      `      ${element("content:encoded", nodes.map(node => toHtml(node, url)).join("\n"))}`,
      "    </item>",
    ].join("\n")
  })

  const newest = posts[0]

  setHeader(event, "content-type", "application/rss+xml; charset=utf-8")

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">`,
    "  <channel>",
    `    ${element("title", title)}`,
    `    ${element("link", blogUrl)}`,
    `    ${element("description", t("pages.blog.description"))}`,
    `    ${element("language", language.language ?? locale)}`,
    ...(newest ? [`    ${element("lastBuildDate", rfc822(newest.date))}`] : []),
    `    <atom:link href="${escapeXml(`${blogUrl}/rss.xml`)}" rel="self" type="application/rss+xml"/>`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n")
}
