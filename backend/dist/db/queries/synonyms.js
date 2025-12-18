import { db } from "@db/connection/connectLocalDBDrizzle.mjs";
import { synonymsTable } from "@db/schema";
import { eq } from "drizzle-orm";
export const getSynonymns = async (base_word) => {
    db.select().from(synonymsTable).where(eq(synonymsTable.baseWord, base_word));
};
