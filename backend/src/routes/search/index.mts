import express, { type Request, type Response } from "express";
import { RequestParams } from "../../types.js";
import { fullTextSearch } from "./fts/index.mjs";
import z from "zod";
import {
  ACTION_TYPE_VALUES,
  ENTITY_INVOLVED_VALUES,
  INTENT_VALUES,
  OFFENSE_CATEGORY_VALUES,
} from "../../constants.js";
import { reciprocalRankFusion } from "./handler.mjs";
import { vectorSearch } from "./vs/index.mjs";

const router = express.Router();

const Query = z.string();
const Filters = z.object({
  book: z.string().optional(),
  chapter: z.string().optional(),
  part: z.string().optional(),
  has_fine: z.boolean().optional(),
  minimum_fine: z.number().optional(),
  maximum_fine: z.number().optional(),
  has_imprisonment: z.boolean().optional(),
  min_imprisonment: z.number().positive().optional(),
  max_imprisonment: z.number().positive().optional(),
  offense: z.enum(OFFENSE_CATEGORY_VALUES).optional(),
  entity_involved: z.enum(ENTITY_INVOLVED_VALUES).optional(),
  action_type: z.enum(ACTION_TYPE_VALUES).optional(),
  intent: z.enum(INTENT_VALUES).optional(),
});

router.get(
  "/",
  async (req: Request<{}, {}, {}, RequestParams>, res: Response) => {
    const queryParams = req.query;
    const { q, ...filters } = queryParams;

    try {
      Query.parse(q);
      Filters.parse(filters);

      const ftsResults = await fullTextSearch({ q, filters }, res);
      const vsResults = await vectorSearch(q);

      // Put the 2 results together and filter out the common ones
      const combinedResult = reciprocalRankFusion(ftsResults, vsResults).slice(
        0,
        20
      );

      // res.status(200).json({ fts: ftsResults });
      res.status(200).json({ cb: combinedResult });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json(error.issues);
      }
    }
  }
);

export default router;
