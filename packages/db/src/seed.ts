import { readFileSync } from "fs";
import * as XLSX from "xlsx";
import OpenAI from "openai";
import { config } from "dotenv";
import { db } from "./index.js";
import {
  booksTable,
  partsTable,
  chaptersTable,
  sectionsTable,
  subSectionsTable,
  synonymsTable,
} from "./schema.js";

config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ==========================================
// 1. HELPER & CLEANING UTILITIES
// ==========================================

/**
 * Strips pseudo-set/JSON brackets e.g. `{"general criminal law"}` -> `general criminal law`
 */
function cleanBracketString(val: any): string {
  if (val === null || val === undefined) return "";
  const str = String(val).trim();
  return str.replace(/^\{"?|"?\}$/g, "").trim();
}

/**
 * Parses Postgres-style array representations or comma-separated strings into a JS Array
 * e.g. `{"General Principles",fine}` -> `["General Principles", "fine"]`
 */
function parseTextArray(val: any): string[] | null {
  if (!val || val === "{}" || val === "") return null;
  if (Array.isArray(val)) return val;

  const cleaned = cleanBracketString(val);
  if (!cleaned) return null;

  return cleaned
    .split(",")
    .map((item) => item.replace(/^"|"$/g, "").trim())
    .filter(Boolean);
}

/**
 * Parses integer array fields like `law_references`
 */
function parseIntArray(val: any): number[] | null {
  if (!val || val === "{}" || val === "") return null;
  const arr = parseTextArray(val);
  if (!arr) return null;

  return arr.map((num) => parseInt(num, 10)).filter((n) => !isNaN(n));
}

/**
 * Safe boolean parser (handles 1/0, "true"/"false", "TRUE"/"FALSE")
 */
function parseBoolean(val: any): boolean | null {
  if (val === null || val === undefined || val === "") return null;
  if (typeof val === "boolean") return val;
  const s = String(val).trim().toLowerCase();
  return s === "true" || s === "1";
}

/**
 * Safe integer parser
 */
function parseInteger(val: any): number | null {
  if (val === null || val === undefined || val === "") return null;
  if (val === Infinity || val === "Infinity") {
    return Infinity;
  }
  const n = parseInt(String(val), 10);
  return isNaN(n) ? null : n;
}

/**
 * Reads a sheet dynamically by matching singular or plural tab names
 */
function getSheetData(workbook: XLSX.WorkBook, ...targetNames: string[]): any[] {
  const normalizedSheetNames = workbook.SheetNames;

  for (const target of targetNames) {
    const found = normalizedSheetNames.find(
      (name) => name.toLowerCase() === target.toLowerCase()
    );
    if (found) {
      return XLSX.utils.sheet_to_json(workbook.Sheets[found]);
    }
  }
  return [];
}

/**
 * Generates embeddings in batches of 50 to respect OpenAI limits
 */
async function generateEmbeddingsBatch(texts: string[]): Promise<number[][]> {
  const BATCH_SIZE = 50;
  const allEmbeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);

    // Replace empty strings with a single space to avoid OpenAI API rejection
    const sanitizedBatch = batch.map((t) => (t.trim().length > 0 ? t : " "));

    const response = await openai.embeddings.create({
      model: "text-embedding-3-large",
      dimensions: 3072,
      input: sanitizedBatch,
    });

    const embeddings = response.data.map((item) => item.embedding);
    allEmbeddings.push(...embeddings);
  }

  return allEmbeddings;
}

// ==========================================
// 2. SEED FUNCTIONS BY TABLE
// ==========================================

async function seedBooks(tx: any, rows: any[]) {
  if (!rows.length) return;
  console.log(`⏳ Seeding ${rows.length} books...`);

  const records = rows.map((row) => ({
    bookId: parseInteger(row.book_id || row.bookId || row.book_num),
    title: String(row.title || "").trim(),
    // lang: row.lang ? String(row.lang).trim() : "en",
    description: row.description ? String(row.description).trim() : null,
  }));

  await tx.insert(booksTable).values(records);
  console.log(`✅ Books seeded.`);
}

async function seedParts(tx: any, rows: any[]) {
  if (!rows.length) return;
  console.log(`⏳ Seeding ${rows.length} parts...`);

  const records = rows.map((row, idx) => ({
    partId: idx + 1,
    bookId: parseInteger(row.book_id || row.bookId)!,
    partNum: parseInteger(row.part_num || row.partNum)!,
    title: row.title ? String(row.title).trim() : null,
    // lang: row.lang ? String(row.lang).trim() : "en",
    description: row.description ? String(row.description).trim() : null,
  }));

  await tx.insert(partsTable).values(records);
  console.log(`✅ Parts seeded.`);
}

async function seedChapters(tx: any, rows: any[]) {
  if (!rows.length) return;
  console.log(`⏳ Seeding ${rows.length} chapters...`);

  const records = rows.map((row, idx) => ({
    chapId: idx + 1,
    partId: parseInteger(row.part_id || row.partId)!,
    chapNum: parseInteger(row.chap_num || row.chapNum)!,
    title: String(row.title || "").trim(),
    subChapter: row.sub_chapter || row.subChapter ? String(row.sub_chapter || row.subChapter).trim() : null,
    subTitle: row.sub_title || row.subTitle ? String(row.sub_title || row.subTitle).trim() : null,
    // lang: row.lang ? String(row.lang).trim() : "en",
    description: row.description ? String(row.description).trim() : null,
  }));

  await tx.insert(chaptersTable).values(records);
  console.log(`✅ Chapters seeded.`);
}

async function seedSections(tx: any, rows: any[]): Promise<Map<string, { sectionId: number; title: string }>> {
  if (!rows.length) return new Map();
  console.log(`⏳ Processing and embedding ${rows.length} sections...`);

  // Map to store section reference for subsection parent lookup: key = "chapId:sectionNum"
  const sectionLookup = new Map<string, { sectionId: number; title: string }>();

  // 1. Prepare texts for embedding (clean legal semantics only)
  const textsToEmbed = rows.map((row) => {
    const sectionNum = parseInteger(row.section_num || row.sectionNum) || "Unknown";
    const title = String(row.title || "").trim();
    const desc = cleanBracketString(row.description || "");

    return `Section ${sectionNum}: ${title}\n${desc}`;
  });

  // 2. Batch generate embeddings
  console.log(`   Generating embeddings via OpenAI (text-embedding-3-large, 3072 dims)...`);
  const embeddings = await generateEmbeddingsBatch(textsToEmbed);

  // 3. Prepare records for database insertion
  const records = rows.map((row, idx) => {
    const sectionId = parseInteger(row.section_id || row.sectionId) ?? idx + 1;
    const chapId = parseInteger(row.chap_id || row.chapId);
    const sectionNum = parseInteger(row.section_num || row.sectionNum)!;
    const title = row.title ? String(row.title).trim() : null;

    if (chapId && sectionNum) {
      sectionLookup.set(`${chapId}:${sectionNum}`, { sectionId, title: title || "" });
    }

    return {
      sectionId,
      chapId,
      sectionNum,
      title,
      description: row.description ? String(row.description).trim() : null,
      tags: parseTextArray(row.tags),
      hasFine: parseBoolean(row.has_fine ?? row.hasFine),
      minFine: parseInteger(row.min_fine ?? row.minFine),
      maxFine: parseInteger(row.max_fine ?? row.maxFine),
      hasImprisonment: parseBoolean(row.has_imprisonment ?? row.hasImprisonment),
      minImprisonment: parseInteger(row.min_imprisonment ?? row.minImprisonment),
      maxImprisonment: parseInteger(row.max_imprisonment ?? row.maxImprisonment),
      entityInvolved: row.entity_involved || row.entityInvolved || null,
      actionType: row.action_type || row.actionType || null,
      intent: row.intent || null,
      offenseCategory: row.offense_category || row.offenseCategory || null,
      lawReferences: parseIntArray(row.law_references ?? row.lawReferences) || [],
      embeddings: embeddings[idx],
    };
  });

  await tx.insert(sectionsTable).values(records);
  console.log(`✅ Sections seeded with embeddings.`);
  return sectionLookup;
}

async function seedSubSections(
  tx: any,
  rows: any[],
  sectionLookup: Map<string, { sectionId: number; title: string }>
) {
  // Filter out empty rows
  const validRows = rows.filter((row) => {
    const desc = cleanBracketString(row.description || row.sub_description || "");
    return desc.length > 0;
  });

  if (!validRows.length) {
    console.log(`ℹ️ No valid subsections found to seed.`);
    return;
  }

  console.log(`⏳ Processing and embedding ${validRows.length} subsections...`);

  // 1. Prepare texts for embedding with parent context injected
  const textsToEmbed = validRows.map((row) => {
    const chapId = parseInteger(row.chap_id || row.chapId) || "Unknown";
    const sectionNum = parseInteger(row.section_num || row.sectionNum) || "Unknown";
    const subSection = cleanBracketString(row.sub_section || row.subSection || "");
    const title = cleanBracketString(row.title || row.sub_title || "");
    const desc = cleanBracketString(row.description || row.sub_description || "");

    const parent = sectionLookup.get(`${chapId}:${sectionNum}`);
    const parentTitle = parent?.title ? ` (${parent.title})` : "";

    return `Chapter ${chapId} | Section ${sectionNum}${parentTitle} - Subsection ${subSection}: ${title}\n${desc}`;
  });

  // 2. Batch generate embeddings
  console.log(`   Generating embeddings via OpenAI (text-embedding-3-large, 3072 dims)...`);
  const embeddings = await generateEmbeddingsBatch(textsToEmbed);

  // 3. Prepare records for insertion
  const records = validRows.map((row, idx) => {
    const chapId = parseInteger(row.chap_id || row.chapId);
    const sectionNum = parseInteger(row.section_num || row.sectionNum)!;
    const parent = chapId ? sectionLookup.get(`${chapId}:${sectionNum}`) : undefined;

    return {
      subsectionId: parseInteger(row.subsection_id || row.subsectionId) ?? idx + 1,
      sectionId: parent?.sectionId ?? null,
      chapId,
      sectionNum,
      subSection: cleanBracketString(row.sub_section || row.subSection) || null,
      title: cleanBracketString(row.title || row.sub_title) || null,
      description: cleanBracketString(row.description || row.sub_description) || null,
      tags: parseTextArray(row.tags || row.sub_tags),
      hasFine: parseBoolean(row.has_fine ?? row.hasFine ?? row.sub_has_fine),
      minFine: parseInteger(row.min_fine ?? row.minFine ?? row.sub_min_fine),
      maxFine: parseInteger(row.max_fine ?? row.maxFine ?? row.sub_max_fine),
      hasImprisonment: parseBoolean(row.has_imprisonment ?? row.hasImprisonment ?? row.sub_has_imprisonment),
      minImprisonment: parseInteger(row.min_imprisonment ?? row.minImprisonment ?? row.sub_min_imprisonment),
      maxImprisonment: parseInteger(row.max_imprisonment ?? row.maxImprisonment ?? row.sub_max_imprisonment),
      entityInvolved: row.entity_involved || row.entityInvolved || row.sub_entity_involved || null,
      actionType: row.action_type || row.actionType || row.sub_action_type || null,
      intent: row.intent || row.sub_intent || null,
      offenseCategory: row.offense || row.offenseCategory || row.sub_offense || null,
      lawReferences: parseIntArray(row.law_references ?? row.lawReferences ?? row.sub_law_references),
      embeddings: embeddings[idx],
    };
  });

  await tx.insert(subSectionsTable).values(records);
  console.log(`✅ Subsections seeded with embeddings.`);
}

// ==========================================
// 3. MAIN RUNNER (TRANSACTION)
// ==========================================

async function main() {
  const filePath = process.argv[2] || "data.xlsx";
  console.log(`📖 Reading Excel file: ${filePath}`);

  const fileBuffer = readFileSync(filePath);
  const workbook = XLSX.read(fileBuffer, { type: "buffer" });

  console.log(`Sheets detected:`, workbook.SheetNames);

  // Extract sheet rows matching naming conventions (tbl_p_books, tbl_p_book, etc.)
  const booksData = getSheetData(workbook, "tbl_p_books", "tbl_p_book");
  const partsData = getSheetData(workbook, "tbl_p_parts", "tbl_p_part");
  const chaptersData = getSheetData(workbook, "tbl_p_chapters", "tbl_p_chapter");
  const sectionsData = getSheetData(workbook, "tbl_p_sections", "tbl_p_section", "real_data");
  const subSectionsData = getSheetData(workbook, "tbl_p_subsections", "tbl_p_subsection");
  // const synonymsData = getSheetData(workbook, "tbl_p_synonyms", "tbl_p_synonym");

  console.log("\n🚀 Starting atomic database transaction...\n");

  await db.transaction(async (tx) => {
    // 1. Core hierarchy
    await seedBooks(tx, booksData);
    await seedParts(tx, partsData);
    await seedChapters(tx, chaptersData);

    // 2. Sections (embeds & returns lookup map)
    const sectionLookup = await seedSections(tx, sectionsData);

    // 3. Subsections (embeds with parent context)
    await seedSubSections(tx, subSectionsData, sectionLookup);

    // 4. Synonyms
    // await seedSynonyms(tx, synonymsData);
  });

  console.log("\n🎉 Database transaction committed successfully! All data and embeddings seeded.\n");
  process.exit(0);
}

main().catch((err) => {
  console.error("\n❌ Seeding transaction failed and was rolled back:\n", err);
  process.exit(1);
});