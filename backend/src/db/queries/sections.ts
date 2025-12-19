import { eq, sql, and } from "drizzle-orm";
import { db } from "../connection/connectLocalDBDrizzle.mjs";
import { Book, Parts, Chapters, Sections } from "../types.js";
import {
  booksTable,
  chaptersTable,
  partsTable,
  sectionsTable,
} from "../schema.js";

export type SearchResult = {
  book_id: Book["bookId"];
  part_num: Parts["partNum"];
  title: Parts["title"];
  chap_num: Chapters["chapNum"];
  section_num: Sections["sectionNum"];
  section_title: Sections["title"];
  description: Sections["description"];
  law_references: Sections["lawReferences"];
  search_vector: Sections["searchVector"];
  rank: number;
};

export const getSection = async (sectionNum: number) => {
  const sectionQuery = await db
    .select({
      bookId: booksTable.bookId,
      partNum: partsTable.partNum,
      partTitle: partsTable.title,
      chapNum: chaptersTable.chapNum,
      chapterTitle: chaptersTable.title,
      sectionNum: sectionsTable.sectionNum,
      sectionTitle: sectionsTable.title,
      description: sectionsTable.description,
      lawReferences: sectionsTable.lawReferences,
    })
    .from(sectionsTable)
    .innerJoin(chaptersTable, eq(sectionsTable.chapId, chaptersTable.chapId))
    .innerJoin(partsTable, eq(chaptersTable.partId, partsTable.partId))
    .innerJoin(booksTable, eq(partsTable.bookId, booksTable.bookId))
    .where(eq(sectionsTable.sectionNum, sectionNum))
    .limit(1);
};

export const getSectionsByChapter = (
  bookId: number,
  partNum: number,
  chapNum: number
) => {
  const chapterQuery = db
    .select({
      chapNum: chaptersTable.chapNum,
      chapterTitle: chaptersTable.title,
      subChapter: chaptersTable.subChapter,
      subchapterTitle: chaptersTable.subTitle,
      sections: sql`
      json_agg(
        json_build_object(
          'section_num', ${sectionsTable.sectionNum},
          'section_title', ${sectionsTable.title},
          'description', ${sectionsTable.description},
        )
        ORDER BY ${sectionsTable.sectionNum}
      )
    `.as("sections"),
    })
    .from(partsTable)
    .innerJoin(chaptersTable, eq(partsTable.partId, chaptersTable.partId))
    .innerJoin(booksTable, eq(partsTable.bookId, booksTable.bookId))
    .innerJoin(sectionsTable, eq(chaptersTable.chapId, sectionsTable.chapId))
    .where(
      and(
        eq(booksTable.bookId, bookId),
        eq(partsTable.partNum, partNum),
        eq(chaptersTable.chapNum, chapNum)
      )
    )
    .groupBy(
      chaptersTable.chapNum,
      chaptersTable.title,
      chaptersTable.subChapter,
      chaptersTable.subTitle
    )
    .orderBy(chaptersTable.chapNum, chaptersTable.subChapter);
};

export const getSectionHeadingByChapter = (
  bookId: number,
  partNum: number,
  chapNum: number
) => {
  const tocQuery = db
    .select({
      chapNum: chaptersTable.chapNum,
      chapterTitle: chaptersTable.title,
      subChapter: chaptersTable.subChapter,
      subchapterTitle: chaptersTable.subTitle,
      sections: sql`
      json_agg(
        json_build_object(
          'section_num', ${sectionsTable.sectionNum},
          'section_title', ${sectionsTable.title}
        )
        ORDER BY ${sectionsTable.sectionNum}
      )
    `.as("sections"),
    })
    .from(partsTable)
    .innerJoin(chaptersTable, eq(partsTable.partId, chaptersTable.partId))
    .innerJoin(booksTable, eq(partsTable.bookId, booksTable.bookId))
    .innerJoin(sectionsTable, eq(chaptersTable.chapId, sectionsTable.chapId))
    .where(
      and(
        eq(booksTable.bookId, bookId),
        eq(partsTable.partNum, partNum),
        eq(chaptersTable.chapNum, chapNum)
      )
    )
    .groupBy(
      chaptersTable.chapNum,
      chaptersTable.title,
      chaptersTable.subChapter,
      chaptersTable.subTitle
    )
    .orderBy(chaptersTable.chapNum, chaptersTable.subChapter);
};

export const getFTSMatch = async (
  searchTerm: string,
  baseFilterQuery: string
) => {
  const response = await db.execute<SearchResult>(sql`
    SELECT 
	  p.book_id, 
      p.part_num,  
      p.title, 
      c.chap_num,
      s.section_num,
      s.title AS section_title,
      s.description,
      s.law_references,
      s.search_vector,
      ts_rank(s.search_vector, query,8) AS rank
    FROM tbl_p_sections s
    INNER JOIN tbl_p_chapters c
        ON s.chap_id = c.chap_id
    INNER JOIN tbl_p_parts p 
        ON c.part_id = p.part_id
    INNER JOIN tbl_p_books b
        ON p.book_id = b.book_id
    CROSS JOIN websearch_to_tsquery('english', ${searchTerm}) AS query
    WHERE s.search_vector @@ query ${sql.raw(baseFilterQuery)}
    ORDER BY rank DESC
    LIMIT 40;`);

  return response.rows;
};
