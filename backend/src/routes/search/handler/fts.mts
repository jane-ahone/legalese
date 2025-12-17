import express, { type Request, type Response } from "express";
// Update data to Sentence case
import pool from "../../../db/connection/connectLocalDB.mjs";
import { Filters, RequestParams } from "../../../../types/types";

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

/*

Strategy 2: Ranked OR with Completeness Boosting
Concept:
Use OR to find everything, but rank results with ALL terms much higher.
*/

export async function fullTextSearch(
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

    const preparedQuery = q.replaceAll(" ", "|");

    const db_query = `SELECT 
	  tbl_p_parts.book_id, tbl_p_parts.part_num,  tbl_p_parts.title, tbl_p_chapters.chap_num,
    tbl_p_sections.section_num,
    tbl_p_sections.title AS section_title,
    tbl_p_sections.description,
    tbl_p_sections.sub_section,
    tbl_p_sections.sub_title,
    tbl_p_sections.sub_description,
    ts_rank_cd(tbl_p_sections.search_vector, query, 1 | 4) AS rank
    FROM tbl_p_sections
    INNER JOIN tbl_p_chapters 
        ON tbl_p_chapters.chap_id = tbl_p_sections.chap_id
    INNER JOIN tbl_p_parts 
        ON tbl_p_parts.part_id = tbl_p_chapters.part_id
    INNER JOIN tbl_p_books 
        ON tbl_p_books.book_id = tbl_p_parts.book_id
    CROSS JOIN to_tsquery('english', $1) AS query
    WHERE tbl_p_sections.search_vector @@ query ${baseFilterQuery}
    ORDER BY rank DESC
    LIMIT 40;`;

    const result = await pool.query(db_query, [preparedQuery]);

    return result.rows;
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}
