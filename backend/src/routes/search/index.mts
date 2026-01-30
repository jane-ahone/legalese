import express, { type Request, type Response } from "express";
import { filterSchema, querySchema } from "./validation.js";
import { fullTextSearch } from "./fts/index.mjs";
import z from "zod";
import { reciprocalRankFusion } from "./handler.mjs";
import { vectorSearch } from "./vs/index.mjs";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  const queryParams = req.query;
  const { q, ...rawFilters } = queryParams;

  try {
    const validatedQuery = querySchema.parse(q);
    const validatedFilters = filterSchema.parse(rawFilters);

    // Full text search
    const ftsResults = await fullTextSearch(
      validatedQuery,
      validatedFilters,
      res,
    );

    // Vector search
    const vsResults = await vectorSearch(validatedQuery);

    // Put the 2 results together and filter out the common ones
    const combinedResult = reciprocalRankFusion(ftsResults, vsResults).slice(
      0,
      20,
    );

    // res.status(200).json({ fts: ftsResults });
    res.status(200).json({ cb: combinedResult });
  } catch (error) {
    console.error(error);
    if (error instanceof z.ZodError) {
      res.status(400).json(error.issues);
    }
    res.status(500).json("Unhandled error");
  }
});

export default router;
