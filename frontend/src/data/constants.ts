import { FilterTypes } from "@/types/types";

export const initialFilterState: FilterTypes = {
  book: "",
  chapter: "",
  part: "",
  offense: "",
  has_fine: "",
  minimum_fine: 0,
  maximum_fine: 0,
  has_imprisonment: "",
  min_imprisonment: 0,
  max_imprisonment: 0,
  entity_involved: "",
  action_type: "",
  intent: "",
};

export const legislation = ["Penal Code", "Constitution"];

export const books = [
  "Book 1 : Criminal Law - Application of Criminal Law",
  "Book 2 : Particular Crimes",
];

export const parts = [
  "Part 1 : Criminal Law - Application of Criminal Law",
  "Part 2 : Particular Crimes",
];

export const severities = [
  "Capital Offense",
  "Felony",
  "Misdemeanor",
  "Constitutional",
];
export const types = [
  "Statute",
  "Constitutional Article",
  "Regulation",
  "Amendment",
];

export const categories: string[] = [
  "Violence",
  "Property Offence",
  "Public Order",
  "Financial Crimes",
  "Civil Rights",
  "Procedural Rules",
  "Miscellaneous",
];

export const entities: string[] = [
  "Person",
  "Public Officer",
  "Corporation",
  "Minor",
  "Government Agency",
  "Foreign National",
];

export const actions: string[] = [
  "Assault",
  "Forgery",
  "Theft",
  "Fraud",
  "Obstruction",
  "Harassment",
  "Negligence",
  "Misappropriation",
];

export const intentLevels: string[] = [
  "Intentional",
  "Reckless",
  "Negligent",
  "Strict Liability",
];
