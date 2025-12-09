import express from "express";
import cors from "cors";
import SectionRouter from "./routes/fetch-sections.mjs";
import SearchRouter from './routes/search.mjs'

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.use("/fetch-section", SectionRouter);

app.use("/search", SearchRouter);


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
