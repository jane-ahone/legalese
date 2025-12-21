import {
  getSection,
  SearchResultWithRank,
  SearchResultWithRRF,
} from "../../db/queries/sections.js";

export async function fetchReferencedSections(
  sections: SearchResultWithRank[]
) {
  let newSections: SearchResultWithRank[] = [];

  const existingSections = new Set(
    sections.map((section) => section.sectionNum)
  );

  // Recursive function to fetch section and its references
  async function fetchWithReferences(
    sectionNum: number,
    rank: number
  ): Promise<void> {
    // Skip if already processed
    if (existingSections.has(sectionNum)) {
      return;
    }

    // Fetch the section
    const response = await getSection(sectionNum);
    if (response === null) {
      return;
    }

    const responseWithRank: SearchResultWithRank = {
      ...response,
      rank: rank,
    };

    // Mark as processed and add to results
    existingSections.add(sectionNum);
    newSections.push(responseWithRank);

    // Recursively fetch its references
    if (response.lawReferences.length > 0) {
      for (const reference of response.lawReferences) {
        await fetchWithReferences(reference, rank);
      }
    }
  }

  // Process all sections
  for (const section of sections) {
    if (section.lawReferences.length > 0) {
      for (const reference of section.lawReferences) {
        await fetchWithReferences(reference, section.rank);
      }
    }
  }

  return newSections;
}

// Reciprocal Rank Fusion

export function calculateReciprocalRankFusion(
  section: SearchResultWithRank,
  rank: number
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
  vs: SearchResultWithRRF[]
) {
  const sectionMap = new Map(
    fts.map((section) => [section.sectionNum, section])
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
  vs: SearchResultWithRank[]
) {
  const ftsRRF = fts.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1)
  );

  const vsRRF = vs.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1)
  );

  let combinedResult = Array.from(combineRetrievers(ftsRRF, vsRRF).values());

  combinedResult.sort((a, b) => b.rrf - a.rrf);

  return combinedResult;
}
