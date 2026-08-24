import express, { type Request, type Response } from "express";
import { z } from "zod";
import { db } from "../../db/connection/connectLocalDBDrizzle.mjs";
import { sql } from "drizzle-orm";

const router = express.Router();

// Zod schema for request body
const fetchSectionSchema = z.object({
  bookId: z.number().int().positive(),
  partNum: z.number().int().positive(),
  chapterNum: z.number().int().positive().nullable(),
});

router.post("/", async (req: Request, res: Response) => {
  const parseResult = fetchSectionSchema.safeParse(req.body);

  if (!parseResult.success) {
    return res.status(400).json({
      message: "Invalid request parameters",
      errors: parseResult.error,
    });
  }

  const { bookId, partNum, chapterNum } = parseResult.data;

  try {
    // Fetch full chapter with sections
    const chapterQuery = `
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
      INNER JOIN tbl_p_sections s ON c.chap_id = s.chap_id
      WHERE b.book_id = $1 AND p.part_num = $2 AND c.chap_num = $3
      GROUP BY c.chap_num, c.title, c.sub_chapter, c.sub_title
      ORDER BY c.chap_num, c.sub_chapter;
    `;

    // Fetch TOC (without descriptions)
    const tocQuery = `
      SELECT
      c.chap_num,
      c.title AS chapter_title,
      c.sub_chapter,
      c.sub_title AS subchapter_title,
      json_agg(
          json_build_object(
              'section_num', s.section_num,
              'section_title', s.title
          )
          ORDER BY s.section_num
      ) AS sections
  FROM tbl_p_parts p
  INNER JOIN tbl_p_chapters c ON p.part_id = c.part_id
  INNER JOIN tbl_p_books b ON p.book_id = b.book_id
  INNER JOIN tbl_p_sections s ON c.chap_id = s.chap_id
  WHERE b.book_id = $1
    AND p.part_num = $2
    AND c.chap_num = $3
  GROUP BY c.chap_num, c.title, c.sub_chapter, c.sub_title
  ORDER BY c.chap_num, c.sub_chapter;`;

    const values = [bookId, partNum, chapterNum];
    const tocValues = [bookId, partNum, chapterNum];

    const chapterResult = await db.execute(sql`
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
  INNER JOIN tbl_p_sections s ON c.chap_id = s.chap_id
  WHERE b.book_id = ${bookId} AND p.part_num = ${partNum} AND c.chap_num = ${chapterNum}
  GROUP BY c.chap_num, c.title, c.sub_chapter, c.sub_title
  ORDER BY c.chap_num, c.sub_chapter;
`);

    const tocResult = await db.execute(sql`
  SELECT
      c.chap_num,
      c.title AS chapter_title,
      c.sub_chapter,
      c.sub_title AS subchapter_title,
      json_agg(
          json_build_object(
              'section_num', s.section_num,
              'section_title', s.title
          )
          ORDER BY s.section_num
      ) AS sections
  FROM tbl_p_parts p
  INNER JOIN tbl_p_chapters c ON p.part_id = c.part_id
  INNER JOIN tbl_p_books b ON p.book_id = b.book_id
  INNER JOIN tbl_p_sections s ON c.chap_id = s.chap_id
  WHERE b.book_id = ${bookId}
    AND p.part_num = ${partNum}
    AND c.chap_num = ${chapterNum}
  GROUP BY c.chap_num, c.title, c.sub_chapter, c.sub_title
  ORDER BY c.chap_num, c.sub_chapter;`)

    const chapterData = chapterResult || [];
    const tocData = tocResult || [];

    res.status(200).json({ toc: tocData, chapter: chapterData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
