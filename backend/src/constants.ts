//Change db entries to lowercase

export const ENTITY_INVOLVED_VALUES = [
  "person",
  "public_officer",
  "corporation",
  "minor",
  "government_agency",
  "foreign_national",
  "citizen",
  "offender_accused",
  "family_member",
  "religious_figure",
  "property_owner",
  "medical_professional",
  "employer_employee",
  "victim",
] as const;

export const OFFENSE_CATEGORY_VALUES = [
  "not_applicable",
  "misdemeanour",
  "felony",
  "simple_offence",
] as const;

export const ACTION_TYPE_VALUES = [
  "procedural_administrative",
  "treason_sedition",
  "corruption",
  "corporate_offence",
  "general_offence",
  "public_order_offence",
  "fraud",
  "obstruction",
  "assault",
  "misappropriation",
  "theft",
  "electoral_offence",
  "abuse_of_authority",
  "official_misconduct",
  "forgery",
  "negligence",
  "harassment",
  "sexual_offence",
  "perjury_false_statement",
  "drug_substance_offence",
  "kidnapping_unlawful_detention",
  "property_damage",
  "gaming_offence",
  "money_laundering",
  "public_morals_offence",
  "human_trafficking",
] as const;

export const INTENT_VALUES = [
  "not_applicable",
  "intentional",
  "strict_liability",
  "negligent",
  "reckless",
  "knowledge_based",
  "omission",
  "presumed_intent",
  "mixed_intent",
  "transferred_intent",
] as const;
