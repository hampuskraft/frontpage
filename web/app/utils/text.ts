export function keepHyphens(text: string) {
  return text.replace(/(?<=[\p{L}\p{N}])-(?=[\p{L}\p{N}])/gu, "-\u2060")
}

export function joinHyphens(node: unknown): unknown {
  if (typeof node === "string") {
    return keepHyphens(node)
  }

  if (!Array.isArray(node) || ["a", "code", "pre", "style"].includes(node[0])) {
    return node
  }

  return [node[0], node[1], ...node.slice(2).map(joinHyphens)]
}
