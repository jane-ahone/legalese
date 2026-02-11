import {
  getSection,
  SearchResultWithRank,
  SearchResultWithRRF,
} from "../../db/queries/sections.js";
import { EXCLUDED_WORDS, getSynonymns } from "../../db/queries/synonyms.js";

export async function fetchReferencedSections(
  sections: SearchResultWithRank[],
) {
  let newSections: SearchResultWithRank[] = [];

  const existingSections = new Set(
    sections.map((section) => section.sectionNum),
  );

  // Recursive function to fetch section and its references
  async function fetchWithReferences(
    sectionNum: number,
    rank: number,
    depth: number,
  ): Promise<void> {
    // Exit function after fetching twice
    if (depth >= 3) {
      return;
    }
    // Exit if reference has been fetched
    if (existingSections.has(sectionNum)) {
      return;
    }
    const response = await getSection(sectionNum);

    if (response === null) {
      return;
    }

    const responseWithRank: SearchResultWithRank = {
      ...response,
      rank: rank * (1 + depth * 0.15),
    };

    // Mark as processed and add to results
    existingSections.add(sectionNum);
    newSections.push(responseWithRank);

    // Recursively fetch its references
    if (response.lawReferences && response.lawReferences.length > 0) {
      for (const reference of response.lawReferences) {
        await fetchWithReferences(reference, rank, depth + 1);
      }
    }
  }

  // Iterate function
  for (const section of sections) {
    if (section.lawReferences && section.lawReferences.length > 0) {
      for (const reference of section.lawReferences) {
        await fetchWithReferences(reference, section.rank, 1);
      }
    }
  }

  return newSections;
}

// Reciprocal Rank Fusion

export function calculateReciprocalRankFusion(
  section: SearchResultWithRank,
  rank: number,
) {
  const k = 60;
  const reciprocalRank = 1 / (k + rank);

  return {
    ...section,
    rrf: reciprocalRank,
  };
}

export function combineRetrievers(
  fts: SearchResultWithRRF[],
  vs: SearchResultWithRRF[],
) {
  const sectionMap = new Map(
    fts.map((section) => [section.sectionNum, section]),
  );

  vs.forEach((section) => {
    if (sectionMap.has(section.sectionNum)) {
      const matchedSection = sectionMap.get(section.sectionNum);
      if (matchedSection) {
        sectionMap.set(section.sectionNum, {
          ...matchedSection,
          rrf: matchedSection.rrf + section.rrf,
        });
      }
    } else {
      sectionMap.set(section.sectionNum, section);
    }
  });
  return sectionMap;
}

export function reciprocalRankFusion(
  fts: SearchResultWithRank[],
  vs: SearchResultWithRank[],
) {
  const ftsRRF = fts.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1),
  );

  const vsRRF = vs.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1),
  );

  let combinedResult = Array.from(combineRetrievers(ftsRRF, vsRRF).values());

  combinedResult.sort((a, b) => b.rrf - a.rrf);

  return combinedResult;
}

// Title boosting

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function titleBoosting(
  query: string,
  fts: SearchResultWithRank[],
): Promise<SearchResultWithRank[]> {
  const queryWords = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length >= 2 && !EXCLUDED_WORDS.has(word));

  // Expand with synonyms (await all at once)
  const synonymPromises = queryWords.map((word) => getSynonymns(word));
  const synonymResults = await Promise.all(synonymPromises);

  const expandedTerms = new Set<string>(queryWords);
  for (const synonyms of synonymResults) {
    if (synonyms) {
      synonyms.forEach((syn) => expandedTerms.add(syn));
    }
  }

  // Create regexes once
  const termRegexes = Array.from(expandedTerms).map(
    (term) => new RegExp(`\\b${escapeRegex(term)}\\b`, "i"),
  );

  // Apply boost
  for (const section of fts) {
    const titleLower = section.sectionTitle?.toLowerCase();
    if (!titleLower) continue;

    let matchCount = 0;
    for (const regex of termRegexes) {
      if (regex.test(titleLower)) {
        matchCount++;
      }
    }

    if (matchCount > 0) {
      section.rank = section.rank * (1 + matchCount * 0.5);
      // 1 match: 1.5x, 2 matches: 2x, 3 matches: 2.5x, etc.
    }
  }

  return fts;
}
