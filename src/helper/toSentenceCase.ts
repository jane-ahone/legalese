export function toSentenceCase(sentence: string): string {
  if (!sentence?.trim()) return sentence || "";

  const exceptions = new Set([
    "and",
    "of",
    "or",
    "the",
    "a",
    "an",
    "but",
    "for",
    "nor",
    "so",
    "yet",
  ]);

  return sentence
    .toLowerCase()
    .split(" ")
    .map((word, index) => {
      if (!word) return word;

      // Always capitalize first word
      if (index === 0) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }

      // Don't capitalize exceptions (unless they're the first word)
      if (exceptions.has(word)) {
        return word;
      }

      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}
