import z from "zod";
import {
  OFFENSE_CATEGORY_VALUES,
  ENTITY_INVOLVED_VALUES,
  ACTION_TYPE_VALUES,
  INTENT_VALUES,
} from "../../../../../packages/db/src/constants.js";

// Param validation
export const querySchema = z.string().default("").catch("");

// Helper functions
const numArray = () =>
  z
    .union([
      z.array(z.coerce.number().positive()),
      z.coerce.number().positive(),
    ])
    .transform((val) => (Array.isArray(val) ? val : [val]))
    .optional()
    .catch(undefined);

const boolArray = () =>
  z
    .union([z.array(z.coerce.boolean()), z.coerce.boolean()])
    .transform((val) => (Array.isArray(val) ? val : [val]))
    .optional()
    .catch(undefined);

const minNum = () =>
  z
    .union([
      z.array(z.coerce.number().positive()),
      z.coerce.number().positive(),
    ])
    .transform((val) =>
      Array.isArray(val)
        ? val.reduce((min, curr) => (curr < min ? curr : min), val[0])
        : val,
    )
    .optional()
    .catch(undefined);

const enumArray = <T extends readonly [string, ...string[]]>(values: T) =>
  z
    .union([z.array(z.enum(values)), z.enum(values)])
    .transform((val) => (Array.isArray(val) ? val : [val]))
    .optional()
    .catch(undefined);

export const filterSchema = z.object({
  book: numArray(),
  chapter: numArray(),
  part: numArray(),
  has_fine: boolArray(),
  has_imprisonment: boolArray(),
  min_fine: minNum(),
  max_fine: minNum(),
  min_imprisonment: minNum(),
  max_imprisonment: minNum(),
  offense: enumArray(OFFENSE_CATEGORY_VALUES),
  entity_involved: enumArray(ENTITY_INVOLVED_VALUES),
  action_type: enumArray(ACTION_TYPE_VALUES),
  intent: enumArray(INTENT_VALUES),
});

export const filterColumnMapping: Record<string, string> = {
  book: "p.book_id",
  part: "p.part_num",
  chapter: "c.chap_num",
  has_fine: "s.has_fine",
  min_fine: "s.min_fine",
  max_fine: "s.max_fine",
  has_imprisonment: "s.has_imprisonment",
  min_imprisonment: "s.min_imprisonment",
  max_imprisonment: "s.max_imprisonment",
  offense: "s.offense_category",
  entity_involved: "s.entity_involved",
  action_type: "s.action_type",
  intent: "s.intent",
};
