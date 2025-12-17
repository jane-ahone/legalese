import express, { type Request, type Response } from "express";
import { fullTextSearch } from "./handler/fts.mjs";
import { vectorSearch } from "./handler/vector-search.mjs";
import { RequestParams } from "../../../types/types";

const router = express.Router();

router.get(
  "/",
  async (req: Request<{}, {}, {}, RequestParams>, res: Response) => {
    const queryParams = req.query;

    const { q, ...filters } = queryParams;

    // validation

    const result1 = await fullTextSearch({ q, filters }, req, res);
    // const result2 = await vectorSearch(q);

    // Put the 2 results together and filter out the common ones

    res.status(200).json({ message: "success" });
  }
);

export default router;
