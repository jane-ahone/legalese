import { integer, pgTable, varchar, text, boolean, vector, customType, index, foreignKey, pgEnum, } from "drizzle-orm/pg-core";
import { ENTITY_INVOLVED_VALUES, OFFENSE_CATEGORY_VALUES, ACTION_TYPE_VALUES, INTENT_VALUES, } from "../constants.js";
export const tsvector = customType({
    dataType() {
        return `tsvector`;
    },
});
export const entityInvolvedEnum = pgEnum("entity_involved", ENTITY_INVOLVED_VALUES);
export const offenseCategoryEnum = pgEnum("offense_category", OFFENSE_CATEGORY_VALUES);
export const actionTypeEnum = pgEnum("action_type", ACTION_TYPE_VALUES);
export const intentEnum = pgEnum("intent", INTENT_VALUES);
export const booksTable = pgTable("tbl_p_books", {
    bookId: integer("book_id")
        .primaryKey()
        .notNull()
        .generatedByDefaultAsIdentity(),
    title: varchar("title", { length: 255 }).notNull(),
    lang: varchar("lang", { length: 2 }).default("en"),
    description: text("description"),
});
export const partsTable = pgTable("tbl_p_parts", {
    partId: integer("part_id")
        .primaryKey()
        .notNull()
        .generatedByDefaultAsIdentity(),
    bookId: integer("book_id")
        .notNull()
        .references(() => booksTable.bookId),
    partNum: integer("part_num").notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    lang: varchar("lang", { length: 2 }).default("en"),
    description: text("description"),
});
export const chaptersTable = pgTable("tbl_p_chapters", {
    chapId: integer("chap_id")
        .primaryKey()
        .notNull()
        .generatedByDefaultAsIdentity(),
    partId: integer("part_id")
        .notNull()
        .references(() => partsTable.partId),
    chapNum: integer("chap_num").notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    subChapter: varchar("sub_chapter", { length: 1 }),
    subTitle: varchar("sub_title", { length: 255 }),
    lang: varchar("lang", { length: 2 }).default("en"),
    description: text("description"),
});
export const sectionsTable = pgTable("tbl_p_sections", {
    sectionId: integer("section_id").primaryKey().notNull(),
    chapId: integer("chap_id").references(() => chaptersTable.chapId),
    parentSectionId: integer("parent_section_id").notNull(),
    level: integer("level").notNull(),
    sectionNum: integer("section_num").notNull(),
    title: varchar("title", { length: 150 }),
    description: text("description"),
    tags: text("tags").array(),
    hasFine: boolean("has_fine"),
    maxFine: integer("max_fine"),
    minFine: integer("min_fine"),
    hasImprisonment: boolean("has_imprisonment"),
    minImprisonment: integer("min_imprisonment"),
    maxImprisonment: integer("max_imprisonment"),
    entityInvolved: entityInvolvedEnum("entity_involved"),
    actionType: actionTypeEnum("action_type"),
    intent: intentEnum("intent"),
    offenseCategory: offenseCategoryEnum("offense_category"),
    lawReferences: integer("law_references").array().notNull(),
    searchVector: tsvector("search_vector"),
    embeddings: vector("embeddings", { dimensions: 1536 }),
}, (table) => [
    foreignKey({
        columns: [table.parentSectionId],
        foreignColumns: [table.sectionId],
        name: "self_sectionid_fk",
    }),
    index("idx_search").using("gin", table.searchVector),
]);
export const synonymsTable = pgTable("tbl_p_synonyms", {
    baseWord: text("base_word").primaryKey(),
    synonyms: text("synonyms").array().notNull(),
});
