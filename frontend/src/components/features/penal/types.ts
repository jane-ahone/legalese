
export type BookOptions = "book1" | "book2";
export type PartOptionsBook1 = "part1" | "part2" | "part3" | "part4";
type PartOptionsBook2 = "part1" | "part2" | "part3" | "part4" | "part5";

interface ChaptersObjectType {
  title: string;
  link: string;
}

interface PartContentType {
  title: string;
  subtitle?: string;
  chapters: ChaptersObjectType[];
}

type Book1PartsType = Record<PartOptionsBook1, PartContentType>;
type Book2PartsType = Record<PartOptionsBook2, PartContentType>;

interface Book1Type {
  title: string;
  parts: Book1PartsType;
}

interface Book2Type {
  title: string;
  parts: Book2PartsType;
}

export type BookType = {
  book1: Book1Type;
  book2: Book2Type;
};

