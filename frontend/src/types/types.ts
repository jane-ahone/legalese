import {
  SeverityValue,
  EntityValue,
  ActionValue,
  IntentValue,
} from "@/data/constants";

export enum ContentCategories {
  PARTS = "Part",
  CHAP = "Chapter",
}

// export interface SearchResult {
//   id: number;
//   title: string;
//   subtitle: string;
//   book: string;
//   chapter: string;
//   severity: string;
//   category: string;
//   description: string;
//   fine: string;
//   prison: string;
// }

export type FilterOptionsType = {
  value: string;
  title: string;
};

export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  hasDropdown?: boolean;
  isLink?: boolean;
}

export type NavigationDataType = {
  title: string;
  desc: string;
  parts: {
    part_num: number;
    title: string;
    description: string;
    chapters: (
      | {
          chap_num: number;
          title: string;
          description: string;
          subchapters: {
            num: string;
            title: string;
            description: string;
          }[];
        }
      | {
          chap_num: number;
          title: string;
          description: string;
          subchapters?: undefined;
        }
    )[];
  }[];
}[];

export interface LinkType {
  num: number | string;
  title: string;
}
export interface ChapterDataType {
  part_num?: number;
  chap_num?: number;
  title: string;
  subchapters?: LinkType[];
}

// Chapter Type from DB

export interface SubSection {
  sub_section: number[] | null;
  subsection_title: string[] | null;
  sub_description: string[] | null;
}

export interface Section {
  section_num: number;
  section_title: string;
  description: string;
  sub_section: number[] | null;
  subsection_title: string[] | null;
  sub_description: string[] | null;
}

export interface Chapter {
  chap_num: number;
  chapter_title: string;
  sub_chapter: number | null;
  subchapter_title: string | null;
  sections: Section[];
}

// The full response type
export type ChaptersResponse = { toc: TocChapter[]; chapter: Chapter[] };

// Each section in the TOC
export interface TocSection {
  section_num: number;
  section_title: string;
}

// Chapter-level structure
export interface TocChapter {
  chap_num: number;
  chapter_title: string;
  sub_chapter: string | null;
  subchapter_title: string | null;
  sections: TocSection[];
}

export interface FilterTypes {
  book: string[];
  chapter: string[];
  part: string[];
  offense: SeverityValue[];
  has_fine: boolean;
  fine?: number;
  minimum_fine: number;
  maximum_fine: number;
  has_imprisonment: boolean;
  imprisonment?: number;
  min_imprisonment: number;
  max_imprisonment: number;
  entity_involved: EntityValue[];
  action_type: ActionValue[];
  intent: IntentValue[];
}

export interface SearchResult {
  bookId: number;
  partNum: number;
  partTitle: string;
  chapNum: number;
  chapterTitle: string;
  sectionNum: number;
  sectionTitle: string;
  description: string;

  // Fine details
  hasFine: boolean;
  minFine: number | null;
  maxFine: number | null;

  // Imprisonment details
  hasImprisonment: boolean;
  minImprisonment: number | null;
  maxImprisonment: number | null;

  // Metadata
  lawReferences: string[]; // Assuming array of strings
  rank: number;
  rrf: number;
}

export interface SearchResults {
  cb: SearchResult[];
}
