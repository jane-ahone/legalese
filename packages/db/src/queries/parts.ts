import { and, eq } from "drizzle-orm";
import { db } from "../db.js";
import { partsTable } from "../schema.js";

async function getPartId(bookId: number, partNum: number) {
  const result = await db
    .select({
      partId: partsTable.partId
    })
    .from(partsTable)
    .where(and(eq(partsTable.bookId, bookId), eq(partsTable.partNum, partNum)));


  return result[0]?.partId
}


export { getPartId }
