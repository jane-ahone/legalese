import express from "express";
import cors from "cors";
import SectionRouter from "./routes/fetch-sections.mjs";
const app = express();
const port = 5000;
app.use(cors());
app.use(express.json());
app.use("/fetch-section", SectionRouter);
app.get("/", (req, res) => {
  console.log("Hey ladiess");
  res.send("Hello World!");
});
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
