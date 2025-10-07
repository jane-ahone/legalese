import express, { type Request, type Response } from "express";

const router = express.Router();

import pool from "../db/connectDb.mjs";

router.post("/", async (req: Request, res: Response) => {
  // {"bookId":1, "partNum":1, "chapterNum":2}

  const { bookId, partNum, chapterNum } = req.body;

  // Improve zod validation

  if (!bookId || !partNum || !chapterNum) {
    res.status(400).json("Missing parameters");
    return;
  }

  const fetchSectionQuery = `
  SELECT 
    c.chap_num,
    c.title AS chapter_title,
    c.sub_chapter,
    c.sub_title AS subchapter_title,
    json_agg(
        json_build_object(
            'section_num', s.section_num,
            'section_title', s.title,
            'description', s.description,
            'sub_section', s.sub_section,
            'subsection_title', s.sub_title,
            'sub_description', s.sub_description
        )
        ORDER BY s.section_num
    ) AS sections
  FROM tbl_p_parts p
  INNER JOIN tbl_p_chapters c ON p.part_id = c.part_id
  INNER JOIN tbl_p_books b ON p.book_id = b.book_id
  INNER JOIN tbl_p_sections s ON c.chap_id =s.chap_id

  WHERE b.book_id = $1 AND p.part_num = $2  AND c.chap_num = $3
  GROUP BY c.chap_num, c.title, c.sub_chapter, c.sub_title
  ORDER BY c.chap_num, c.sub_chapter;`;

  try {
    const values = [bookId, partNum, chapterNum];
    const response = await pool.query(fetchSectionQuery, values);
    let data = [];

    if (response.rows) {
      data = response.rows;
      res.status(200).json(data);
    } else {
      throw new Error("");
    }
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
