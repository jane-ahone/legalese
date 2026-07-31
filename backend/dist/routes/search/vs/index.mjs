import pool from "../../../db/connection/connectLocalDB.mjs";
import OpenAI from "openai";
export async function vectorSearch(q) {
    const openai = new OpenAI();
    //   Generate embedding for query
    const embedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: q,
    });
    const query_embeddings = JSON.stringify(embedding.data[0].embedding);
    const db_query = `
  SELECT 
    section_id as "sectionId", 
    chap_id as "chapId", 
    section_num as "sectionNum", 
    title as "sectionTitle", 
    description, 
    has_fine as "hasFine",
    min_fine as "minFine",
    max_fine as "maxFine",
    has_imprisonment as "hasImprisonment",
    min_imprisonment as "minImprisonment",
    max_imprisonment as "maxImprisonment",
    law_references as "lawReferences",
    1 - (embeddings <=> $1::vector) as similarity 
  FROM tbl_p_sections 
  WHERE 
    embeddings IS NOT NULL AND 
    (1 - (embeddings <=> $1::vector)) > 0.3
  ORDER BY embeddings <=> $1::vector
  LIMIT 30;
`;
    const result = await pool.query(db_query, [query_embeddings]);
    return result.rows;
}
