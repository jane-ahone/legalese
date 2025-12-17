import express from "express";
import { fullTextSearch } from "./handler/fts.mjs";
const router = express.Router();
router.get("/", async (req, res) => {
    const queryParams = req.query;
    const { q, ...filters } = queryParams;
    // validation
    const result1 = await fullTextSearch({ q, filters }, req, res);
    // const result2 = await vectorSearch(q);
    // Put the 2 results together and filter out the common ones
    res.status(200).json({ message: "success" });
});
export default router;
