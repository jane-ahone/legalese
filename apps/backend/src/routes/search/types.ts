import z from "zod";
import { filterSchema, querySchema } from "./validation.js";

export interface RequestParams {
  q: Query;
  filters: Filters;
}
export type Query = z.infer<typeof querySchema>;
export type Filters = z.infer<typeof filterSchema>;
