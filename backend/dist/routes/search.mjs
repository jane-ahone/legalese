import express from "express";
import { fullTextSearch } from "./full-text-search.mjs";
import { vectorSearch } from "./vector-search.mjs";
const router = express.Router();
router.get("/", async (req, res) => {
    const queryParams = req.query;
    const { q, ...filters } = queryParams;
    // validation
    const result1 = await fullTextSearch({ q, filters }, req, res);
    const result2 = await vectorSearch(q);
    res.status(200).send({ fts: result1, vectore: result2 });
});
export default router;
