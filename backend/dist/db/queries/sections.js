import { sql } from "drizzle-orm";
import { db } from "../connection/connectLocalDBDrizzle.mjs";
export const getFTSMatch = async (searchTerm, baseFilterQuery) => {
    const response = await db.execute(sql `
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
