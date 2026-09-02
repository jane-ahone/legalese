import { eq, sql, and, SQL } from "drizzle-orm";
import { Book, Parts, Chapters, Sections } from "../types.js";
import {
  booksTable,
  chaptersTable,
  partsTable,
  sectionsTable,
  subSectionsTable,
} from '../schema.js'
import { db } from "../db.js";

// Types

export type SearchResult = {
  bookId: Book["bookId"];
  partNum: Parts["partNum"];
  partTitle: Parts["title"];
  chapNum: Chapters["chapNum"];
  chapterTitle: Chapters["title"];
  sectionNum: Sections["sectionNum"];
  sectionTitle: Sections["title"];
  description: Sections["description"];
  hasFine: Sections["hasFine"];
  minFine: Sections["minFine"];
  maxFine: Sections["maxFine"];
  hasImprisonment: Sections["hasImprisonment"];
  minImprisonment: Sections["minImprisonment"];
  maxImprisonment: Sections["maxImprisonment"];
  lawReferences: Sections["lawReferences"];
};

export type SearchResultWithRank = SearchResult & {
  rank: number;
};

export type SearchResultWithRRF = SearchResult & {
  rrf: number;
};

// Fetch sections

export const getSection = async (
  sectionNum: number,
): Promise<SearchResult | null> => {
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
      hasFine: sectionsTable.hasFine,
      minFine: sectionsTable.minFine,
      maxFine: sectionsTable.maxFine,
      hasImprisonment: sectionsTable.hasImprisonment,
      minImprisonment: sectionsTable.minImprisonment,
      maxImprisonment: sectionsTable.maxImprisonment,
      lawReferences: sectionsTable.lawReferences,
    })
    .from(sectionsTable)
    .innerJoin(chaptersTable, eq(sectionsTable.chapId, chaptersTable.chapId))
    .innerJoin(partsTable, eq(chaptersTable.partId, partsTable.partId))
    .innerJoin(booksTable, eq(partsTable.bookId, booksTable.bookId))
    .where(eq(sectionsTable.sectionNum, sectionNum))
    .limit(1);

  if (sectionQuery.length) {
    return sectionQuery[0];
  }
  return null;
};

export const getSectionsByChapter = (
  chapId: number,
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
          'sub_section', ${subSectionsTable.subSection},
          'subsection_title', ${subSectionsTable.title},
          'sub_description', ${subSectionsTable.description}
        )
        ORDER BY ${sectionsTable.sectionNum}
      )
    `.as("sections"),
    })
    .from(chaptersTable)
    .innerJoin(sectionsTable, eq(chaptersTable.chapId, sectionsTable.chapId))
    .innerJoin(subSectionsTable, eq(chaptersTable.chapId, subSectionsTable.chapId))
    .where(
      and(
        eq(sectionsTable.chapId, chapId),
        eq(subSectionsTable.chapId, chapId),
      ),
    )
    .groupBy(
      chaptersTable.chapNum,
      chaptersTable.title,
      chaptersTable.subChapter,
      chaptersTable.subTitle,
    )
    .orderBy(chaptersTable.chapNum, chaptersTable.subChapter);

  return chapterQuery
};

export const getListofSectionsByChapter = (
  chapId: number,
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
          'sub_section', ${subSectionsTable.subSection},
          'subsection_title', ${subSectionsTable.title},
        )
        ORDER BY ${sectionsTable.sectionNum}
      )
    `.as("sections"),
    })
    .from(chaptersTable)
    .innerJoin(sectionsTable, eq(chaptersTable.chapId, sectionsTable.chapId))
    .innerJoin(subSectionsTable, eq(chaptersTable.chapId, subSectionsTable.chapId))
    .where(
      and(
        eq(sectionsTable.chapId, chapId),
        eq(subSectionsTable.chapId, chapId),
      ),
    )
    .groupBy(
      chaptersTable.chapNum,
      chaptersTable.title,
      chaptersTable.subChapter,
      chaptersTable.subTitle,
    )
    .orderBy(chaptersTable.chapNum, chaptersTable.subChapter);

  return tocQuery
};

// FTS

export const getFTSMatch = async (searchTerm: string, baseFilterQuery: SQL) => {
  try {
    const response = await db.execute<SearchResultWithRank>(sql`
    SELECT 
	    p.book_id as "bookId", 
      p.part_num as "partNum",  
      p.title as "partTitle", 
      c.chap_num as "chapNum",
      s.section_num as "sectionNum",
      s.title as "sectionTitle",
      s.description, 
      s.has_fine as "hasFine",
      s.min_fine as "minFine",
      s.max_fine as "maxFine",
      s.has_imprisonment as "hasImprisonment",
      s.min_imprisonment as "minImprisonment",
      s.max_imprisonment as "maxImprisonment",
      s.law_references as "lawReferences", 
      ts_rank(s.search_vector, query,1) AS rank
    FROM tbl_p_sections s
    INNER JOIN tbl_p_chapters c ON s.chap_id = c.chap_id
    INNER JOIN tbl_p_parts p ON c.part_id = p.part_id
    INNER JOIN tbl_p_books b ON p.book_id = b.book_id
    CROSS JOIN websearch_to_tsquery('english', ${searchTerm}) AS query
    WHERE s.search_vector @@ query ${baseFilterQuery}
    ORDER BY rank DESC
    LIMIT 40;`);

    return response.rows;
  } catch {
    return null;
  }
};
