import { getSection, type SearchResult } from "../../db/queries/sections.js";

export function ReciprocalRankFusion() {
  return "hello";
}

// What if the section I fetch references another section

export function fetchReferencedSections(sections: SearchResult[]) {
  const existingSections = new Set(
    sections.map((section) => section.section_num)
  );

  let newSections = [];

  sections.forEach((section) => {
    if (section.law_references.length) {
      section.law_references.map((references) => {
        if (!existingSections.has(references)) {
          newSections.push(getSection(section.section_num));
        }
      });
    }
  });

  return newSections;
}
