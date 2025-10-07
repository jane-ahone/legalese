export enum ContentCategories {
  PARTS = "Part",
  CHAP = "Chapter",
}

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
