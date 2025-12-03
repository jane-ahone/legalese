import express, { type Request, type Response } from "express";
// Update data to Sentence case
import router from "./fetch-sections.mjs";
import pool from "../db/connectLocalDB.mjs";

interface RequestParams {
  q: string;
  book: string | undefined;
  chapter: string | undefined;
  part: string | undefined;
  offense: string | undefined;
  has_fine: string | undefined;
  minimum_fine: number | undefined;
  maximum_fine: number | undefined;
  has_imprisonment: string | undefined;
  min_imprisonment: number | undefined;
  max_imprisonment: number | undefined;
  entity_involved: string | undefined;
  action_type: string | undefined;
  intent: string | undefined;
}

type Filters = Omit<RequestParams, "q">;

interface SearchInfo {
  q: string;
  filters: Filters;
}

const filterColumnMapping: Record<string, string> = {
  has_fine: "has_fine",
  minimum_fine: "min_fine",
  maximum_fine: "max_fine",
  has_imprisonment: "has_imprisonment",
  min_imprisonment: "min_imprisonment",
  max_imprisonment: "max_imprisonment",
};

async function fullTextSearch(
  searchInfo: SearchInfo,
  req: Request<{}, {}, {}, RequestParams>,
  res: Response
) {
  const { q, filters } = searchInfo;

  try {
    let baseFilterQuery = "";
    if (filters) {
      const filtersArray = Object.entries(filters);

      for (let index = 0; index < filtersArray.length; index++) {
        const element = filtersArray[index];
        const string = `${filterColumnMapping[element[0]]} = ${element[1]} `;

        baseFilterQuery = baseFilterQuery.concat("AND ", string);
      }
    }

    const db_query = `SELECT 
	  tbl_p_parts.book_id, tbl_p_parts.part_num,  tbl_p_parts.title, tbl_p_chapters.chap_num,
    tbl_p_sections.section_num,
    tbl_p_sections.title AS section_title,
    tbl_p_sections.description,
    tbl_p_sections.sub_section,
    tbl_p_sections.sub_title,
    tbl_p_sections.sub_description,
    ts_rank(tbl_p_sections.search_vector, query) AS rank
    FROM tbl_p_sections
    INNER JOIN tbl_p_chapters 
        ON tbl_p_chapters.chap_id = tbl_p_sections.chap_id
    INNER JOIN tbl_p_parts 
        ON tbl_p_parts.part_id = tbl_p_chapters.part_id
    INNER JOIN tbl_p_books 
        ON tbl_p_books.book_id = tbl_p_parts.book_id
    CROSS JOIN plainto_tsquery('english', $1) AS query
    WHERE tbl_p_sections.search_vector @@ query ${baseFilterQuery}
    ORDER BY rank DESC
    LIMIT 40;`;

    const result = await pool.query(db_query, [q]);

    res.send(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

router.get("/", (req: Request<{}, {}, {}, RequestParams>, res: Response) => {
  const queryParams = req.query;

  const { q, ...filters } = queryParams;

  // validation

  fullTextSearch({ q, filters }, req, res);
});

export default router;
