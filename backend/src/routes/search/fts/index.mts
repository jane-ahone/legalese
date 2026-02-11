import { type Response } from "express";
import { type Filters } from "../types.js";
import { buildSafeSqlFilters, prepareQuery } from "./handler.mjs";
import {
  getFTSMatch,
  SearchResultWithRank,
} from "../../../db/queries/sections.js";
import { fetchReferencedSections } from "../handler.mjs";

/*
Concept:
Use OR to find everything, but rank results with ALL terms much higher.
*/

export async function fullTextSearch(
  query: string,
  filters: Filters,
  res: Response,
): Promise<SearchResultWithRank[]> {
  try {
    // Transform web query params to db processable format
    let baseFilterQuery = buildSafeSqlFilters(filters);

    // Expand query(synonyms) and convert them to an OR FTS query
    const preparedQuery = await prepareQuery(query);

    // Query db
    const response = await getFTSMatch(preparedQuery, baseFilterQuery);

    if (response === null) {
      throw new Error("Error performing search");
    }

    // Get referenced sections not in result already
    const referencedSections = await fetchReferencedSections(response);
    return response.concat(referencedSections);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database errors" });
    throw err;
  }
}
