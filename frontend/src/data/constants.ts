import { FilterOptionsType, FilterTypes } from "@/types/types";

export const initialFilterState: FilterTypes = {
  book: [],
  chapter: [],
  part: [],
  offense: [],
  has_fine: false,
  minimum_fine: 0,
  maximum_fine: 0,
  has_imprisonment: false,
  min_imprisonment: 0,
  max_imprisonment: 0,
  entity_involved: [],
  action_type: [],
  intent: [],
};

export const legislation = ["Penal Code", "Constitution"];

export const books: FilterOptionsType[] = [
  {
    value: "book-1",
    title: "Book 1 : Criminal Law - Application of Criminal Law",
  },
  {
    value: "book-2",
    title: "Book 2 : Particular Crimes",
  },
];

export const parts: FilterOptionsType[] = [
  {
    value: "part-1",
    title: "Part 1 : Criminal Law - Application of Criminal Law",
  },
  {
    value: "part-2",
    title: "Part 2 : Particular Crimes",
  },
];

export const severities: FilterOptionsType[] = [
  { value: "felony", title: "Felony" },
  { value: "misdemeanor", title: "Misdemeanor" },
  { value: "simple-offense", title: "Simple Offense" },
];

export const entities = [
  { value: "person", title: "Person" },
  { value: "public-officer", title: "Public Officer" },
  { value: "corporation", title: "Corporation" },
  { value: "minor", title: "Minor" },
  { value: "government-agency", title: "Government Agency" },
  { value: "foreign-national", title: "Foreign National" },
  { value: "offender-accused", title: "Offender/Accused" },
  { value: "family-member", title: "Family Member" },
  { value: "victim", title: "Victim" },
  { value: "citizen", title: "Citizen" },
  { value: "property-owner", title: "Property Owner" },
  { value: "employer-employee", title: "Employer/Employee" },
  { value: "medical-professional", title: "Medical Professional" },
  { value: "religious-figure", title: "Religious Figure" },
];

export const actions = [
  { value: "procedural-administrative", title: "Procedural/Administrative" },
  { value: "treason-sedition", title: "Treason/Sedition" },
  { value: "corruption", title: "Corruption" },
  { value: "corporate-offence", title: "Corporate Offence" },
  { value: "general-offence", title: "General Offence" },
  { value: "public-order-offence", title: "Public Order Offence" },
  { value: "fraud", title: "Fraud" },
  { value: "obstruction", title: "Obstruction" },
  { value: "assault", title: "Assault" },
  { value: "misappropriation", title: "Misappropriation" },
  { value: "theft", title: "Theft" },
  { value: "electoral-offence", title: "Electoral Offence" },
  { value: "abuse-of-authority", title: "Abuse of Authority" },
  { value: "official-misconduct", title: "Official Misconduct" },
  { value: "forgery", title: "Forgery" },
  { value: "negligence", title: "Negligence" },
  { value: "harassment", title: "Harassment" },
  { value: "sexual-offence", title: "Sexual Offence" },
  { value: "perjury-false-statement", title: "Perjury/False Statement" },
  { value: "drug-substance-offence", title: "Drug/Substance Offence" },
  {
    value: "kidnapping-unlawful-detention",
    title: "Kidnapping/Unlawful Detention",
  },
  { value: "property-damage", title: "Property Damage" },
  { value: "gaming-offence", title: "Gaming Offence" },
  { value: "money-laundering", title: "Money Laundering" },
  { value: "public-morals-offence", title: "Public Morals Offence" },
  { value: "human-trafficking", title: "Human Trafficking" },
];

export const intentLevels = [
  { value: "intentional", title: "Intentional" },
  { value: "strict-liability", title: "Strict Liability" },
  { value: "omission", title: "Omission" },
  { value: "reckless", title: "Reckless" },
  { value: "negligent", title: "Negligent" },
  { value: "knowledge-based", title: "Knowledge-Based" },
  { value: "mixed-intent", title: "Mixed Intent" },
  { value: "presumed-intent", title: "Presumed Intent" },
  { value: "transferred-intent", title: "Transferred Intent" },
];

// Type definitions
export type Book = (typeof books)[number];
export type BookValue = Book["value"];
export type BookTitle = Book["title"];

export type Part = (typeof parts)[number];
export type PartValue = Part["value"];
export type PartTitle = Part["title"];

export type Severity = (typeof severities)[number];
export type SeverityValue = Severity["value"];
export type SeverityTitle = Severity["title"];

export type Entity = (typeof entities)[number];
export type EntityValue = Entity["value"];
export type EntityTitle = Entity["title"];

export type Action = (typeof actions)[number];
export type ActionValue = Action["value"];
export type ActionTitle = Action["title"];

export type Intent = (typeof intentLevels)[number];
export type IntentValue = Intent["value"];
export type IntentTitle = Intent["title"];

// Updated FilterTypes interface
