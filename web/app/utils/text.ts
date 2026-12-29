export function keepHyphens(text: string) {
  return text.replace(/(?<=[\p{L}\p{N}])-(?=[\p{L}\p{N}])/gu, "-\u2060")
}
