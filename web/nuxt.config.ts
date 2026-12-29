import { fileURLToPath } from "node:url"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/devtools", "@nuxt/ui", "@nuxtjs/i18n", "@nuxtjs/seo", "@nuxt/content"],
  site: {
    url: "https://zyner.org",
    name: "Zyner",
    defaultLocale: "sv-SE",
    separator: "-",
    trailingSlash: false,
  },
  seo: {
    meta: {
      author: "Zyner",
      keywords: "Zyner, IT, förening, IT-intresse, kunskap, nätverk",
    },
  },
  ogImage: {
    defaults: {
      width: 1200,
      height: 630,
    },
  },
  aiReady: {
    autoI18n: false,
    llmsFullTxt: false,
  },
  sitemap: {
    zeroRuntime: true,
  },
  schemaOrg: {
    reactive: true,
    identity: {
      type: "Organization",
      name: "Zyner",
      legalName: "ZYNER",
      foundingDate: "2025-02-08",
      foundingLocation: {
        "@type": "Place",
        name: "Eslöv",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Torpstigen 2A lgh 1206",
          postalCode: "241 32",
          addressLocality: "Eslöv",
          addressRegion: "Skåne",
          addressCountry: "SE",
        },
      },
      url: "https://zyner.org",
      logo: "https://s3.zyner.org/brand/logo.svg",
      email: "support@zyner.org",
      telephone: "+46-10-808-63-53",
      address: {
        streetAddress: "Telefonistgatan 11 lgh 1408",
        postalCode: "224 81",
        addressLocality: "Lund",
        addressRegion: "Skåne",
        addressCountry: "SE",
      },
      sameAs: [
        "https://github.com/zynerorg",
        "https://hub.docker.com/u/zyner",
        "https://instagram.com/zynerofficial",
      ],
    },
  },
  content: {
    database: {
      type: "sqlite",
      filename: ":memory:",
    },
    experimental: {
      sqliteConnector: "native",
    },
  },
  css: ["~/assets/css/main.css"],
  compatibilityDate: "2026-12-21",
  devtools: { enabled: true },
  devServer: {
    host: "0.0.0.0",
    port: 3000,
  },
  experimental: {
    defaults: {
      nuxtLink: {
        trailingSlash: "remove",
      },
    },
  },
  nitro: {
    compressPublicAssets: true,
    publicAssets: [{
      dir: fileURLToPath(new URL("node_modules/@fontsource-variable/schibsted-grotesk/files", import.meta.url)),
      baseURL: "@fontsource-variable/schibsted-grotesk/files",
    }],
    prerender: {
      autoSubfolderIndex: false,
      crawlLinks: false,
      routes: [],
    },
  },
  routeRules: {
    "/_nuxt/**": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
        "X-Frame-Options": "DENY",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      },
    },
    "/vms/**": { robots: "noindex, follow" },
    "/en/vms/**": { robots: "noindex, follow" },
    "/sv/vms/**": { robots: "noindex, follow" },
    "/statutes/edit": { redirect: "/statutes#propose" },
    "/en/statutes/edit": { redirect: "/en/statutes#propose" },
    "/sv/statutes/edit": { redirect: "/sv/statutes#propose" },
    "/config.json": {
      headers: {
        "cache-control": "no-cache",
      },
    },
    "/**": {
      headers: {
        "cache-control": "no-cache",
        "X-Frame-Options": "DENY",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      },
    },
  },
  hooks: {
    "build:manifest": (manifest) => {
      const heavy = new Set(
        Object.keys(manifest).filter(key =>
          key.includes("takumi-pdf") || key.includes("takumi_pdf") || key.includes("shiki"),
        ),
      )

      for (const item of Object.values(manifest)) {
        if (!item.dynamicImports?.length) {
          continue
        }

        item.dynamicImports = item.dynamicImports.filter(id => !heavy.has(id))
      }
    },
  },
  vue: {
    compilerOptions: {
      isCustomElement: tag => tag === "altcha-widget",
    },
  },
  vite: {
    build: {
      assetsInlineLimit(file) {
        if (file.endsWith(".woff2") || file.endsWith(".woff")) {
          return false
        }
      },
    },
    vue: {
      features: {
        // Scope ids must ignore source. Nuxt i18n rewrites <script setup> before one production compile and not the other.
        componentIdGenerator: "filepath",
      },
    },
  },
  app: {
    head: {
      link: [{ rel: "icon", href: "https://s3.zyner.org/brand/logo.svg" }],
    },
  },
  i18n: {
    baseUrl: "https://zyner.org",
    defaultLocale: "en",
    locales: [
      { code: "en", language: "en-GB", file: "en-US.json" },
      { code: "sv", language: "sv-SE", file: "sv-SE.json" },
    ],
    strategy: "prefix_and_default",
  },
  colorMode: {
    classSuffix: "",
    fallback: "light",
    preference: "system",
    storageKey: "zyner.org.theme",
  },
  ui: {
    fonts: false,
    mdc: true,
    content: true,
  },
  icon: {
    fallbackToApi: false,
    clientBundle: {
      scan: {
        globInclude: ["app/**/*.{ts,vue}", "content/**/*.md"],
      },
      icons: [
        "fa6-brands:discord",
        "fa6-brands:facebook",
        "fa6-brands:x-twitter",
        "mdi:account",
        "mdi:account-group",
        "mdi:account-key",
        "mdi:account-multiple",
        "mdi:account-plus",
        "mdi:apps",
        "mdi:arrow-left",
        "mdi:broadcast",
        "mdi:check",
        "mdi:check-decagram",
        "mdi:chevron-down",
        "mdi:chevron-right",
        "mdi:clipboard-check-outline",
        "mdi:console",
        "mdi:content-copy",
        "mdi:disc",
        "mdi:docker",
        "mdi:eject",
        "mdi:email",
        "mdi:file-code",
        "mdi:file-document",
        "mdi:file-pdf-box",
        "mdi:file-send-outline",
        "mdi:flag",
        "mdi:format-list-text",
        "mdi:github",
        "mdi:home",
        "mdi:instagram",
        "mdi:ip-network",
        "mdi:key",
        "mdi:lan",
        "mdi:link",
        "mdi:menu-down",
        "mdi:linkedin",
        "mdi:minecraft",
        "mdi:newspaper",
        "mdi:open-source-initiative",
        "mdi:phone",
        "mdi:play",
        "mdi:restart",
        "mdi:school",
        "mdi:server",
        "mdi:stop",
        "mdi:web",
        "twemoji:flag-denmark",
        "twemoji:flag-finland",
        "twemoji:flag-norway",
        "twemoji:flag-sweden",
        "twemoji:flag-united-kingdom",
        "twemoji:flag-united-states",
        "lucide:arrow-up-right",
        "lucide:file",
        "lucide:hash",
        "lucide:search",
        "lucide:x",
        "selfhst:bookstack",
        "selfhst:forgejo",
        "selfhst:immich",
        "selfhst:mailcow",
        "selfhst:mealie",
        "selfhst:nextcloud",
        "selfhst:ntfy",
        "selfhst:paperless-ngx",
        "selfhst:vaultwarden",
        "selfhst:vikunja",
        "simple-icons:fluxer",
        "simple-icons:ghost",
        "thesvg-color:zipline",
      ],
    },
  },
})
