import { eq } from "drizzle-orm";
import { db } from "../connection/connectLocalDBDrizzle.mjs";
import { synonymsTable } from "../../schema.js";

export const EXCLUDED_WORDS = new Set([
  // STOP WORDS - Too generic, appear everywhere
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "doing",
  "will",
  "would",
  "should",
  "could",
  "may",
  "might",
  "must",
  "can",
  "shall",
  "i",
  "you",
  "he",
  "she",
  "it",
  "we",
  "they",
  "me",
  "him",
  "her",
  "us",
  "them",
  "my",
  "your",
  "his",
  "her",
  "its",
  "our",
  "their",
  "this",
  "that",
  "these",
  "those",
  "what",
  "which",
  "who",
  "whom",
  "whose",
  "when",
  "where",
  "why",
  "how",
  "and",
  "or",
  "but",
  "if",
  "because",
  "as",
  "until",
  "while",
  "of",
  "at",
  "by",
  "for",
  "with",
  "about",
  "against",
  "between",
  "into",
  "through",
  "during",
  "before",
  "after",
  "above",
  "below",
  "to",
  "from",
  "up",
  "down",
  "in",
  "out",
  "on",
  "off",
  "over",
  "under",
  "again",
  "further",
  "then",
  "once",
  "here",
  "there",
  "all",
  "both",
  "each",
  "few",
  "more",
  "most",
  "other",
  "some",
  "such",
  "no",
  "nor",
  "not",
  "only",
  "own",
  "same",
  "so",
  "than",
  "too",
  "very",
  "just",
  "now",

  // LEGAL REDUNDANT WORDS - Already in penal code, no expansion needed
  "illegal", // Everything in penal code is illegal!
  "crime", // Too generic
  "criminal", // Too generic
  "law", // Too generic
  "legal", // Too generic
  "unlawful", // Redundant with illegal
  "prohibited", // Redundant with illegal
  "forbidden", // Redundant with illegal

  // QUESTION WORDS - Keep for query understanding
  "happens", // Part of "what happens if" pattern
  "happen", // Part of query pattern

  // NUMBERS - Never expand
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "first",
  "second",
  "third",
  "fourth",
  "fifth",

  // SECTION REFERENCES - Should be handled separately
  "section",
  "article",
  "chapter",
  "book",
  "part",
  "subsection",
  "paragraph",
  "clause",

  // CONJUNCTIONS & PREPOSITIONS - No value
  "against",
  "between",
  "during",
  "without",
  "within",
  "under",
  "over",

  // GENERIC VERBS - Too ambiguous
  "get",
  "got",
  "getting",
  "make",
  "made",
  "making",
  "take",
  "took",
  "taken",
  "give",
  "gave",
  "given",

  // EMPTY WORDS - No semantic value
  "something",
  "anything",
  "nothing",
  "everything",
  "someone",
  "anyone",
  "everyone",
  "somewhere",
  "anywhere",
  "thing",
  "things",
  "stuff",
  "way",
  "ways",
]);

export const getSynonymns = async (base_word: string) => {
  const word = base_word.toLowerCase().trim();

  // 1. Skip if in excluded list, length is < 3 and is a number
  if (EXCLUDED_WORDS.has(word) || word.length < 3 || /^\d+$/.test(word)) {
    return null;
  }
  const results = await db
    .select({ synonyms: synonymsTable.synonyms })
    .from(synonymsTable)
    .where(eq(synonymsTable.baseWord, base_word.trim().toLowerCase()));

  if (results.length) {
    return results[0].synonyms;
  }
  return null;
};
