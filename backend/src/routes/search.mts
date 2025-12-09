import express, { type Request, type Response } from "express";
import { fullTextSearch } from "./full-text-search.mjs";
import { vectorSearch } from "./vector-search.mjs";

const router = express.Router();

export interface RequestParams {
  q: string;
  book?: string;
  chapter?: string;
  part?: string;
  offense?: string;
  has_fine?: string;
  minimum_fine?: number;
  maximum_fine?: number;
  has_imprisonment?: string;
  min_imprisonment?: number;
  max_imprisonment?: number;
  entity_involved?: string;
  action_type?: string;
  intent?: string;
}

router.get(
  "/",
  async (req: Request<{}, {}, {}, RequestParams>, res: Response) => {
    const queryParams = req.query;

    const { q, ...filters } = queryParams;

    // validation

    const result1 = await fullTextSearch({ q, filters }, req, res);
    const result2 = await vectorSearch(q);

    res.status(200).send({ fts: result1, vectore: result2 });
  }
);

export default router;
