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
    icons: {
      arrowDown: "i-ph-arrow-down",
      arrowLeft: "i-ph-arrow-left",
      arrowRight: "i-ph-arrow-right",
      arrowUp: "i-ph-arrow-up",
      caution: "i-ph-warning-circle",
      check: "i-ph-check",
      chevronDoubleLeft: "i-ph-caret-double-left",
      chevronDoubleRight: "i-ph-caret-double-right",
      chevronDown: "i-ph-caret-down",
      chevronLeft: "i-ph-caret-left",
      chevronRight: "i-ph-caret-right",
      chevronUp: "i-ph-caret-up",
      close: "i-ph-x",
      copy: "i-ph-copy",
      copyCheck: "i-ph-check",
      dark: "i-ph-moon",
      drag: "i-ph-dots-six-vertical",
      edit: "i-ph-pencil-simple",
      ellipsis: "i-ph-dots-three",
      error: "i-ph-x-circle",
      external: "i-ph-arrow-up-right",
      eye: "i-ph-eye",
      eyeOff: "i-ph-eye-slash",
      file: "i-ph-file",
      folder: "i-ph-folder",
      folderOpen: "i-ph-folder-open",
      hash: "i-ph-hash",
      info: "i-ph-info",
      light: "i-ph-sun",
      loading: "i-ph-circle-notch",
      menu: "i-ph-list",
      minus: "i-ph-minus",
      panelClose: "i-ph-sidebar-simple",
      panelOpen: "i-ph-sidebar-simple",
      plus: "i-ph-plus",
      reload: "i-ph-arrow-counter-clockwise",
      search: "i-ph-magnifying-glass",
      star: "i-ph-star",
      stop: "i-ph-stop",
      success: "i-ph-check-circle",
      system: "i-ph-monitor",
      tip: "i-ph-lightbulb",
      trash: "i-ph-trash",
      upload: "i-ph-upload-simple",
      warning: "i-ph-warning",
    },
    container: {
      base: "px-5 sm:px-6 lg:px-8",
    },
    commandPalette: {
      slots: {
        itemLabelPrefix: "max-sm:hidden",
        input: "field-group",
        group: "p-2 sm:p-3",
      },
      variants: {
        size: {
          md: {
            input: "[&>input]:h-16 [&>input]:ps-13 [&>input]:pe-16 [&>input]:text-base sm:[&>input]:ps-14 *:data-[slot=leading]:ps-5 sm:*:data-[slot=leading]:ps-6 *:data-[slot=trailing]:pe-3 sm:*:data-[slot=trailing]:pe-4",
            label: "px-3 pt-3 pb-2 text-sm",
            item: "gap-3 px-3 py-3 text-[0.9375rem] leading-6",
            empty: "px-6 py-10 text-[0.9375rem]",
          },
        },
      },
    },
    contentSearch: {
      variants: {
        fullscreen: {
          false: {
            modal: "sm:h-[36rem]",
          },
        },
      },
    },
    button: {
      slots: {
        base: "justify-center rounded-md font-semibold",
      },
      variants: {
        size: {
          lg: {
            base: "h-11 px-4 text-[0.9375rem]",
          },
          xl: {
            base: "h-12 px-5 text-base",
            leadingIcon: "size-5",
            trailingIcon: "size-5",
          },
        },
      },
      compoundVariants: [
        {
          color: "primary" as const,
          variant: "solid" as const,
          class: "hover:bg-(--ui-primary-hover) active:bg-(--ui-primary-hover)",
        },
        {
          color: "neutral" as const,
          variant: "soft" as const,
          class: "bg-elevated text-highlighted hover:bg-accented active:bg-accented",
        },
        {
          color: "neutral" as const,
          variant: "subtle" as const,
          class: "bg-accented text-highlighted ring-0 hover:bg-accented/75 active:bg-accented/75",
        },
      ],
    },
    formField: {
      slots: {
        label: "type-small font-semibold",
        help: "type-small mt-1.5 text-pretty",
        error: "type-small mt-1.5 text-pretty",
      },
      defaultVariants: {
        size: "xl" as const,
      },
    },
    input: {
      variants: {
        size: {
          xl: {
            base: "h-11",
          },
        },
      },
    },
    select: {
      slots: {
        item: "items-center",
      },
      variants: {
        size: {
          xl: {
            base: "h-11",
            trailingIcon: "size-5",
          },
        },
      },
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
