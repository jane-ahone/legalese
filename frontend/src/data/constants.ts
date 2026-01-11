import { FilterTypes } from "@/types/types";

export const initialFilterState: FilterTypes = {
  book: "",
  chapter: "",
  part: "",
  offense: "",
  has_fine: false,
  minimum_fine: 0,
  maximum_fine: 0,
  has_imprisonment: false,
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

export const severities = ["Felony", "Misdemeanor", "Simple Offense"];

export const entities: string[] = [
  "Person",
  "Public Officer",
  "Corporation",
  "Minor",
  "Government Agency",
  "Foreign National",
  "Offender/Accused",
  "Family Member ",
  "Victim",
  "Citizen",
  "Property Owner",
  "Employer/Employee",
  "Medical Professiona",
  "Religious Figure",
];

export const actions: string[] = [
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
];

export const intentLevels: string[] = [
  "Intentional",
  "Strict Liability",
  "Omission",
  "Reckless",
  "Negligent",
  "Knowledge-Based",
  "Mixed Intent",
  "Presumed Intent",
  "Transferred Intent",
];
