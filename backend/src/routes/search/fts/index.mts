import { type Response } from "express";
// Update data to Sentence case
import { Filters } from "../../../types.js";
import { filterParamsToString, prepareQuery } from "./handler.mjs";
import { getFTSMatch } from "../../../db/queries/sections.js";

interface SearchInfo {
  q: string;
  filters: Filters;
}

/*

Strategy 2: Ranked OR with Completeness Boosting
Concept:
Use OR to find everything, but rank results with ALL terms much higher.
*/

export async function fullTextSearch(searchInfo: SearchInfo, res: Response) {
  const { q, filters } = searchInfo;

  try {
    let baseFilterQuery = filterParamsToString(filters);

    console.log("Base", baseFilterQuery);

    // Convert to an OR FTS query
    const preparedQuery = await prepareQuery(q);
    console.log("Prepare", preparedQuery);
    const response = await getFTSMatch(preparedQuery, baseFilterQuery);
    return response;
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database errors" });
  }
}
