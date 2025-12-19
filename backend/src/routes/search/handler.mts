import {
  getSection,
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

type SearchResultRRF = SearchResult & {
  rrf: number;
};

function getRRFValue(rank: number) {
  const k = 60;
  return 1 / (k + rank);
}

export function CalculateReciprocalRankFusion(
  section: SearchResultRRF,
  rank: number
) {
  const reciprocalRank = getRRFValue(rank);
  section["rrf"] = reciprocalRank;
}

export function combineRetrievers(
  fts: SearchResultRRF[],
  vs: SearchResultRRF[]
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
          rank: matchedSection.rank + section.rank,
        });
      }
    } else {
      sectionMap.set(section.sectionNum, section);
    }
  });
}
