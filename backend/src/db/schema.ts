import { sql, SQL } from "drizzle-orm";
import {
  integer,
  pgTable,
  varchar,
  text,
  boolean,
  vector,
  customType,
  index,
  foreignKey,
  pgEnum,
} from "drizzle-orm/pg-core";

export const tsvector = customType<{ data: string }>({
  dataType() {
    return `tsvector`;
  },
});

const fts_query: string = `setweight(to_tsvector('simple', coalesce('Section ' || section_num::text, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(array_to_string(sub_title, ' '), '')), 'A') ||
        setweight(to_tsvector('english', coalesce(description, '')), 'B') ||
        setweight(to_tsvector('english', coalesce(array_to_string(sub_description, ' '), '')), 'B') ||
        setweight(to_tsvector('english', coalesce(array_to_string(sub_tags, ' '), '')), 'C') ||
        setweight(to_tsvector('english', coalesce(array_to_string(tags, ' '), '')), 'C');`;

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

export const entityInvolvedEnum = pgEnum("entity_involved", [
  "Person",
  "Public Officer",
  "Corporation",
  "Minor",
  "Government Agency",
  "Foreign National",
  "Citizen",
  "Offender/Accused",
  "Family Member",
  "Religious Figure",
  "Property Owner",
  "Medical Professional",
  "Employer/Employee",
  "Victim",
]);

export const offenseCategory = pgEnum("offense_category", [
  "Not Applicable",
  "Misdemeanour",
  "Felony",
  "Simple Offence",
]);

export const actionType = pgEnum("action_type", [
  "Procedural/Administrative",
  "Treason/Sedition",
  "Corruption",
  "Corporate Offence",
  "General Offence",
  "Public Order Offence",
  "Fraud",
  "Obstruction",
  "Assault",
  "Misappropriation",
  "Theft",
  "Electoral Offence",
  "Abuse of Authority",
  "Official Misconduct",
  "Forgery",
  "Negligence",
  "Harassment",
  "Sexual Offence",
  "Perjury/False Statement",
  "Drug/Substance Offence",
  "Kidnapping/Unlawful Detention",
  "Property Damage",
  "Gaming Offence",
  "Money Laundering",
  "Public Morals Offence",
  "Human Trafficking",
]);

export const intentEnum = pgEnum("intent", [
  "Not Applicable",
  "Intentional",
  "Strict Liability",
  "Negligent",
  "Reckless",
  "Knowledge-Based",
  "Omission",
  "Presumed Intent",
  "Mixed Intent",
  "Transferred Intent",
]);

export const sectionsTable = pgTable(
  "tbl_p_sections",
  {
    sectionId: integer("section_id")
      .primaryKey()
      .notNull()
      .generatedByDefaultAsIdentity(),
    chapId: integer("chap_id").references(() => chaptersTable.chapId),
    parentSectionId: integer("parent_section_id"),
    level: integer("level").notNull(),
    sectionNum: integer("section_num"),
    title: varchar("title", { length: 150 }),
    description: text("description"),
    tags: text("tags").array(),
    hasFine: boolean("has_fine"),
    maxFine: integer("max_fine"),
    minFine: integer("min_fine"),
    hasImprisonment: boolean("has_imprisonment"),
    minImprisonment: integer("min_imprisonment"),
    maxImprisonment: integer("max_imprisonment"),
    entityInvolved: entityInvolvedEnum(),
    actionType: actionType(),
    intent: intentEnum(),
    offenseCategory: offenseCategory(),
    lawReferences: integer("law_references").array(),
    searchVector: tsvector("search_vector").generatedAlwaysAs(
      (): SQL => sql`${fts_query}`
    ),
    embeddings: vector("embeddings", { dimensions: 1536 }),
  },
  (table) => [
    foreignKey({
      columns: [table.parentSectionId],
      foreignColumns: [table.sectionId],
      name: "self_sectionId_fk",
    }),
  ]
);
