import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db.js";
import { chaptersTable} from "../schema.js";

async function getChapterId(partId: number, chapNum: number | null) {
  const chapNumComparison =
    chapNum == null
      ? isNull(chaptersTable.chapNum)
      : eq(chaptersTable.chapNum, chapNum);
  const result = await db
    .select({
      chapterId: chaptersTable.chapId,
    })
    .from(chaptersTable)
    .where(and(eq(chaptersTable.partId, partId), chapNumComparison));

  return result[0]?.chapterId;
}

export { getChapterId };
