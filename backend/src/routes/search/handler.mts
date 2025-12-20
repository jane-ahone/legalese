import {
  getSection,
  SearchResultOptions,
  SectionDetail,
  type SearchResult,
} from "../../db/queries/sections.js";

// What if the section I fetch references another section?

export function fetchReferencedSections(sections: SearchResult[]) {
  // Check if referenced section already exists in search results If not, fetch section
  let newSections: SectionDetail[] = [];

  const existingSections = new Set(
    sections.map((section) => section.sectionNum)
  );

  sections.forEach((section) => {
    if (section.lawReferences.length) {
      section.lawReferences.map(async (references) => {
        if (!existingSections.has(references)) {
          const response = await getSection(section.sectionNum);
          if (response !== null) {
            newSections.push(response);
          }
        }
      });
    }
  });

  return newSections;
}

// Reciprocal Rank Fusion
// Ranks starts at 1

export function calculateReciprocalRankFusion(
  section: SearchResultOptions,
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
  fts: SearchResultOptions[],
  vs: SearchResultOptions[]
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
  fts: SearchResultOptions[],
  vs: SearchResultOptions[]
) {
  const ftsRRF = fts.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1)
  );

  const vsRRF = vs.map((section, index) =>
    calculateReciprocalRankFusion(section, index + 1)
  );

  return combineRetrievers(ftsRRF, vsRRF);
}
