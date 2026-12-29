export default defineAppConfig({
  ui: {
    colors: {
      primary: "zyner",
      neutral: "slate",
      info: "zyner",
      success: "green",
      warning: "amber",
      error: "red",
    },
    prose: {
      h2: {
        slots: {
          base: "mt-12 mb-4 text-2xl leading-8 font-semibold",
        },
      },
      h3: {
        slots: {
          base: "mt-8 mb-3 text-lg leading-7 font-semibold",
        },
      },
      p: {
        base: "my-4 text-[1.0625rem] leading-7 lg:text-lg lg:leading-7.5",
      },
      li: {
        base: "text-[1.0625rem] leading-7 text-pretty lg:text-lg lg:leading-7.5",
      },
      a: {
        base: "border-b-0 underline underline-offset-3",
      },
      code: {
        base: "leading-5",
      },
      table: {
        slots: {
          base: "sm:table-fixed",
        },
      },
      thead: {
        base: "bg-transparent",
      },
      th: {
        base: "border-x-0 border-t-0 ps-0 pe-3 text-[0.9375rem] leading-6 first:border-s-0 last:pe-0",
      },
      td: {
        base: "[&_code]:[overflow-wrap:anywhere] border-x-0 ps-0 pe-3 text-[0.9375rem] leading-6 first:border-s-0 last:pe-0",
      },
      callout: {
        slots: {
          base: "border-0! text-base leading-6.5 text-default! [&_code]:border-default! [&_code]:text-highlighted! [&_li]:text-base [&_li]:leading-6.5 [&_p]:text-base [&_p]:leading-6.5",
          icon: "size-5",
        },
      },
    },
    pageSection: {
      slots: {
        container: "py-8 sm:py-12 lg:py-16",
      },
    },
  },
})
