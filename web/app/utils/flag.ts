const flags: Record<string, string> = {
  en: "united-kingdom",
  sv: "sweden",
  se: "sweden",
  no: "norway",
  fi: "finland",
  dk: "denmark",
  us: "united-states",
}

export function flagIcon(code?: string) {
  const country = flags[code?.toLowerCase() ?? ""]

  return country ? `i-twemoji:flag-${country}` : ""
}
