import { eq } from "drizzle-orm";
import { db } from "../connection/connectLocalDBDrizzle.mjs";
import { synonymsTable } from "../schema.js";
export const getSynonymns = async (base_word) => {
    const results = await db
        .select({ synonyms: synonymsTable.synonyms })
        .from(synonymsTable)
        .where(eq(synonymsTable.baseWord, base_word.trim().toLowerCase()));
    if (results.length) {
        return results;
    }
    return null;
};
