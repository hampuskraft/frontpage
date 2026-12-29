import type { H3Event } from "h3"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

type Kind = "users" | "partners"
type Entry = { id: string, avatar?: string | null, icon?: string | null }

const size = 512

async function sourceOf(kind: Kind, id: string) {
  const config = JSON.parse(await readFile(join(process.cwd(), "config.json"), "utf8")) as Partial<Record<Kind, Entry[]>>
  const entry = config[kind]?.find(item => item.id === id)

  return entry?.avatar ?? entry?.icon ?? undefined
}

const resize = defineCachedFunction(async (url: string) => {
  const { default: sharp } = await import("sharp")
  const original = await $fetch<ArrayBuffer>(url, { responseType: "arrayBuffer", timeout: 15_000 })
  const image = await sharp(Buffer.from(original))
    .rotate()
    .resize({ width: size, height: size, fit: "outside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer()

  return image.toString("base64")
}, { name: "web-image", maxAge: 60 * 60 * 24, swr: true, getKey: url => url })

export async function sendWebImage(event: H3Event, kind: Kind) {
  const id = getRouterParam(event, "id") ?? ""
  const url = await sourceOf(kind, id).catch(() => undefined)
  if (!url) {
    throw createError({ statusCode: 404, statusMessage: "Image not found" })
  }

  try {
    const image = Buffer.from(await resize(url), "base64")
    setHeader(event, "content-type", "image/webp")
    setHeader(event, "cache-control", "public, max-age=86400, stale-while-revalidate=604800")

    return image
  }
  catch (error) {
    console.error(`Could not resize ${url}`, error)
    return sendRedirect(event, url, 302)
  }
}
