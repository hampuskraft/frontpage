const lines = [30, 150].map(angle =>
  `repeating-linear-gradient(${angle}deg, #1f69b8 0, #1f69b8 0.2em, transparent 0.2em, transparent 9.5em)`,
)

export const coverBackground = { backgroundColor: "#1259a5", backgroundImage: lines.join(", ") }
