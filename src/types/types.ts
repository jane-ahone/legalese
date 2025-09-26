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
