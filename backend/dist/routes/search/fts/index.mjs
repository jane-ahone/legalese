import { filterParamsToString, prepareQuery } from "./handler.mjs";
import { getFTSMatch, getFTSMatch2, } from "../../../db/queries/sections.js";
import { fetchReferencedSections } from "../handler.mjs";
/*

Strategy 2: Ranked OR with Completeness Boosting
Concept:
Use OR to find everything, but rank results with ALL terms much higher.
*/
export async function fullTextSearch(searchInfo, res) {
    const { q, filters } = searchInfo;
    try {
        let baseFilterQuery = filterParamsToString(filters);
        // Expand and convert to an OR FTS query
        const preparedQuery = await prepareQuery(q);
        const response = await getFTSMatch(preparedQuery, baseFilterQuery);
        const response2 = await getFTSMatch2(preparedQuery, baseFilterQuery);
        const referencedSections = await fetchReferencedSections(response2);
        return response2.concat(referencedSections);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database errors" });
        throw err;
    }
}
