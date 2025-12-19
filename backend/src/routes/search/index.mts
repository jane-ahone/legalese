import express, { type Request, type Response } from "express";
import { RequestParams } from "../../types.js";
import { fullTextSearch } from "./fts/index.mjs";
import { vectorSearch } from "./vs/index.mjs";
import z from "zod";
import {
  ACTION_TYPE_VALUES,
  ENTITY_INVOLVED_VALUES,
  INTENT_VALUES,
  OFFENSE_CATEGORY_VALUES,
} from "../../constants.js";

const router = express.Router();

const queryValidation = z.object({
  q: z.string(),
});

const filterValidation = z.object({
  book: z.string().nullable(),
  chapter: z.string().nullable(),
  part: z.string().nullable(),
  has_fine: z.boolean().nullable(),
  minimum_fine: z.number().nullable(),
  maximum_fine: z.number().nullable(),
  has_imprisonment: z.boolean().nullable(),
  min_imprisonment: z.number().positive().nullable(),
  max_imprisonment: z.number().positive().nullable(),
  offense: z.enum(OFFENSE_CATEGORY_VALUES).nullable(),
  entity_involved: z.enum(ENTITY_INVOLVED_VALUES).nullable(),
  action_type: z.enum(ACTION_TYPE_VALUES).nullable(),
  intent: z.enum(INTENT_VALUES).nullable(),
});

router.get(
  "/",
  async (req: Request<{}, {}, {}, RequestParams>, res: Response) => {
    const queryParams = req.query;

    const { q, ...filters } = queryParams;

    // validation

    const result1 = await fullTextSearch({ q, filters }, res);
    // const result2 = await vectorSearch(q);

    // Put the 2 results together and filter out the common ones

    // res.status(200).json({ fts: result1, vs: result2 });
    res.status(200).json({ fts: result1 });
  }
);

export default router;
