import { InferSelectModel, InferInsertModel } from "drizzle-orm";
import {
  booksTable,
  chaptersTable,
  partsTable,
  sectionsTable,
  synonymsTable,
} from "./schema.js";
import {
  ACTION_TYPE_VALUES,
  ENTITY_INVOLVED_VALUES,
  INTENT_VALUES,
  OFFENSE_CATEGORY_VALUES,
} from "./src/constants.js";

export type Book = InferSelectModel<typeof booksTable>;
export type NewBook = InferInsertModel<typeof booksTable>;

export type Parts = InferSelectModel<typeof partsTable>;
export type NewPart = InferInsertModel<typeof partsTable>;

export type Chapters = InferSelectModel<typeof chaptersTable>;
export type NewChapter = InferInsertModel<typeof chaptersTable>;

export type Sections = InferSelectModel<typeof sectionsTable>;
export type NewSection = InferInsertModel<typeof sectionsTable>;

export type Synonyms = InferSelectModel<typeof synonymsTable>;
export type NewSynonym = InferInsertModel<typeof synonymsTable>;

export type ActionType = typeof ACTION_TYPE_VALUES;
export type IntentType = typeof INTENT_VALUES;
export type OffenseType = typeof OFFENSE_CATEGORY_VALUES;
export type EntityType = typeof ENTITY_INVOLVED_VALUES;
