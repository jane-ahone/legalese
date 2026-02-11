import { getSynonymns } from "../../../db/queries/synonyms.js";
import { sql } from "drizzle-orm";
import { filterColumnMapping } from "../validation.js";
// Convert query params to string, joined together by AND
// in preparation to be queried
export function buildSafeSqlFilters(filters) {
    const chunks = [];
    Object.keys(filters).forEach((key) => {
        const value = filters[key];
        const dbColumn = filterColumnMapping[key];
        if (value !== undefined && dbColumn) {
            // Handle Ranges (Min/Max) specifically
            if (key.startsWith("minimum_") || key.startsWith("min_")) {
                chunks.push(sql.raw(`${dbColumn} >= ${value}`));
            }
            else if (key.startsWith("maximum_") || key.startsWith("max_")) {
                chunks.push(sql.raw(`${dbColumn} <= ${value}`));
            }
            else {
                chunks.push(sql `${sql.raw(dbColumn)} IN ${value}`);
            }
        }
    });
    if (chunks.length === 0) {
        return sql ``;
    }
    return sql ` AND ${sql.join(chunks, sql ` AND `)}`;
}
// Expand query and separate words using OR
export const prepareQuery = async (searchTerm) => {
    const searchWords = searchTerm.split(" ");
    const expandedWords = await Promise.all(searchWords.map(async (word) => {
        const result = await getSynonymns(word);
        if (result !== null) {
            return [word, ...result];
        }
        else {
            return [word];
        }
    }));
    const flattened = expandedWords.flat();
    return flattened.join(" OR ");
};
