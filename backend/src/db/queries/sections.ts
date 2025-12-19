import { eq, sql } from "drizzle-orm";
import { db } from "../connection/connectLocalDBDrizzle.mjs";
import { Book, Parts, Chapters, Sections } from "../types.js";

type SearchResult = {
  book_id: Book["bookId"];
  part_num: Parts["partNum"];
  title: Parts["title"];
  chap_num: Chapters["chapNum"];
  section_num: Sections["sectionNum"];
  section_title: Sections["title"];
  description: Sections["description"];
  search_vector: Sections["searchVector"];
  rank: number;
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
      s.search_vector,
      ts_rank(s.search_vector, query,8) AS rank
    FROM tbl_p_sections s
    INNER JOIN tbl_p_chapters c
        ON s.chap_id = c.chap_id
    INNER JOIN tbl_p_parts p 
        ON c.part_id = p.part_id
    INNER JOIN tbl_p_books b
        ON p.book_id = b.book_id
    CROSS JOIN to_tsquery('english', ${searchTerm}) AS query
    WHERE s.search_vector @@ query ${sql.raw(baseFilterQuery)}
    ORDER BY rank DESC
    LIMIT 40;`);

  return response.rows;
};
