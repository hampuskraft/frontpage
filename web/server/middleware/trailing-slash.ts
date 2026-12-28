export default defineEventHandler((event) => {
  if (event.method !== "GET" && event.method !== "HEAD") {
    return
  }

  const url = getRequestURL(event)
  if (url.pathname === "/" || !url.pathname.endsWith("/")) {
    return
  }

  const path = url.pathname.replace(/\/+$/, "") || "/"
  return sendRedirect(event, `${path}${url.search}`, 301)
})
