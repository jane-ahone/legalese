// Update data to Sentence case
import { type Response } from "express";
import { Filters } from "../../../types.js";
import { filterParamsToString, prepareQuery } from "./handler.mjs";
import {
  getFTSMatch,
  SearchResultWithRank,
} from "../../../db/queries/sections.js";
import { fetchReferencedSections } from "../handler.mjs";
import { setErrorMap } from "zod";

interface SearchInfo {
  q: string;
  filters: Filters;
}

/*

Strategy 2: Ranked OR with Completeness Boosting
Concept:
Use OR to find everything, but rank results with ALL terms much higher.
*/

export async function fullTextSearch(
  searchInfo: SearchInfo,
  res: Response
): Promise<SearchResultWithRank[]> {
  const { q, filters } = searchInfo;

  try {
    let baseFilterQuery = filterParamsToString(filters);

    // Expand and convert to an OR FTS query
    const preparedQuery = await prepareQuery(q);
    const response = await getFTSMatch(preparedQuery, baseFilterQuery);

    const referencedSections = await fetchReferencedSections(response);
    return response.concat(referencedSections);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database errors" });
    throw err;
  }
}
