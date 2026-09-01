import * as z from "zod";
import { describe, it, expect } from "vitest";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import * as XLSX from "xlsx";
import { readFileSync } from "fs";
import {
  booksTable,
  chaptersTable,
  partsTable,
  sectionsTable,
  subSectionsTable,
} from "../../src/schema";
import path from "path";

const booksRowSchema = createInsertSchema(booksTable, {
  bookId: z.number().min(1).max(2),
});

const partsRowSchema = createInsertSchema(partsTable).refine(
  (data) => {
    if (data.partNum === 5 && data.bookId !== 2) {
      return false;
    }
    return true
  },
  {
    message: "Invalid part number",
    path: ["partNum"],
  },
);

const chaptersRowSchema = createInsertSchema(chaptersTable);

const sectionsRowSchema = createInsertSchema(sectionsTable, {
  sectionId: z.number().optional() 
}).superRefine(
  (data, ctx) => {
    const hasFineValues = data.minFine != null || data.maxFine != null;
    const hasImprisonmentValues =
      data.minImprisonment != null || data.maxImprisonment != null;

    if (
      data.hasFine !== hasFineValues ||
      data.hasImprisonment !== hasImprisonmentValues
    ) {
      ctx.addIssue({
        code: "custom",
        message: `"hasFine" does not match the presence of minFine/maxFine values`,
        path: ["minFine", "max Imprisonment"],
      });
    }
    if (
      data.minFine != null &&
      data.maxFine != null && 
      data.maxFine < data.minFine
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Max fine must be greater than minimum fine",
        path: ["maxFine", "minFine"],
      });
    }

    if (
      data.minImprisonment != null &&
      data.maxImprisonment != null &&
      data.maxImprisonment < data.minImprisonment
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Max imprisonment must be greater than minimum imprisonment",
        path: ["maxImprisonment", "minImprisonment"],
      });
    }

    if (data.minFine && data.maxFine) {
      if (data.maxFine < data.minFine) {
        ctx.addIssue({
          code: "custom",
          message: "Max fine cannot be smaller or equal to than minimum fine",
          path: ["maxFine"],
        });
      }
    }
  },
);
const subsectionsRowSchema = createInsertSchema(subSectionsTable,{
  subsectionId: z.number().optional() 
}).superRefine(
  (data, ctx) => {
    const hasFineValues = data.minFine != null || data.maxFine != null;
    const hasImprisonmentValues =
      data.minImprisonment != null || data.maxImprisonment != null;

    if (
      data.hasFine !== hasFineValues ||
      data.hasImprisonment !== hasImprisonmentValues
    ) {
      ctx.addIssue({
        code: "custom",
        message: `"hasFine" does not match the presence of minFine/maxFine values`,
        path: ["minFine", "max Imprisonment"],
      });
    }
    if (
      data.minFine != null &&
      data.maxFine != null &&
      data.maxFine <= data.minFine
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Max fine must be greater than minimum fine",
        path: ["maxFine", "minFine"],
      });
    }

    if (
      data.minImprisonment != null &&
      data.maxImprisonment != null &&
      data.maxImprisonment < data.minImprisonment
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Max imprisonment must be greater than minimum imprisonment",
        path: ["maxImprisonment", "minImprisonment"],
      });
    }

    if (data.minFine && data.maxFine) {
      if (data.maxFine <= data.minFine) {
        ctx.addIssue({
          code: "custom",
          message: "Max fine cannot be smaller or equal to than minimum fine",
          path: ["maxFine"],
        });
      }
    }
  },
);

// Load the excel file

const fileBuffer = readFileSync(path.join(import.meta.dirname, "../data.xlsx"));
const workbook = XLSX.read(fileBuffer, { type: "buffer" });

function toCamelCase(obj: Record<string, any>) {
  const newObj: Record<string, any> = {};
  for (const key in obj) {
    const camelKey = key.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
    newObj[camelKey] = obj[key];
  }
  return newObj;
}
// Define the tests

describe("Seed Data Integrity Tests", () => {
  it("should have valid data in the books sheet", () => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets["tbl_p_books"]);


    rows.forEach((row, index) => {
      const mappedrow = toCamelCase(row as Record<string, any>);
      const result = booksRowSchema.safeParse(mappedrow);
      expect(
        result.success,
        `row ${index + 2} failed validation: ${result.error?.message}`,
      ).toBe(true);
    });
  });

  it("should have valid data in the parts sheet", () => {
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets["tbl_p_parts"]);


    rows.forEach((row, index) => {
      const mappedRow = toCamelCase(row as Record<string, any>);
      const result = partsRowSchema.safeParse(mappedRow);
      expect(
        result.success,
        `Row ${index + 2}, ${mappedRow[index]} failed validation: ${result.error?.message}`,
      ).toBe(true);
    });
  });
})

it("should have valid data in the chapters sheet", () => {
  const rows = XLSX.utils.sheet_to_json(workbook.Sheets["tbl_p_chapters"]);


  rows.forEach((row, index) => {
    const mappedRow = toCamelCase(row as Record<string, any>);
    const result = chaptersRowSchema.safeParse(mappedRow);
    expect(
      result.success,
      `Row ${index + 2}, ${mappedRow[index]} failed validation: ${result.error?.message}`,
    ).toBe(true);
  });
});

it("should have valid data in the sections sheet", () => {
  const rows = XLSX.utils.sheet_to_json(workbook.Sheets["tbl_p_sections"]);


  rows.forEach((row, index) => {
    const mappedRow = toCamelCase(row as Record<string, any>);
    const result = sectionsRowSchema.safeParse(mappedRow);
    expect(
      result.success,
      `Row ${index + 2}, ${mappedRow[index]} failed validation: ${result.error?.message}`,
    ).toBe(true);
  });
});


it("should have valid data in the subsections sheet", () => {
  const rows = XLSX.utils.sheet_to_json(workbook.Sheets["tbl_p_subsections"]);


  rows.forEach((row, index) => {
    const mappedRow = toCamelCase(row as Record<string, any>);
    const result =  subsectionsRowSchema.safeParse(mappedRow);
    expect(
      result.success,
      `Row ${index + 2}, ${mappedRow[index]} failed validation: ${result.error?.message}`,
    ).toBe(true);
  });
});


