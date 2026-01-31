import {
  books,
  parts,
  severities,
  entities,
  actions,
  intentLevels,
} from "@/data/constants";
import { FilterConfig, FilterNames } from "./types";

export const filterConfig: FilterConfig = [
  {
    id: "book",
    label: "Book",
    type: "checkbox-multi",
    options: books,
  },
  {
    id: "part",
    label: "Part",
    type: "checkbox-multi",
    options: parts,
  },
  {
    id: "chapter",
    label: "Chapter",
    type: "checkbox-multi",
    options: parts,
  },
  {
    id: "offense",
    label: "Offense Severity",
    type: "checkbox-multi",
    options: severities,
  },
  {
    id: "has_fine",
    label: "Has Fine",
    type: "boolean",
    checkboxLabel: "Only show offenses with fines",
  },
  {
    id: "fine",
    label: "Fine Range (CFAF)",
    type: "range",
    minKey: "minimum_fine",
    maxKey: "maximum_fine",
  },
  {
    id: "has_imprisonment",
    label: "Has Imprisonment",
    type: "boolean",
    checkboxLabel: "Only show offenses with imprisonment",
  },
  {
    id: "imprisonment",
    label: "Imprisonment Range (months)",
    type: "range",
    minKey: "min_imprisonment",
    maxKey: "max_imprisonment",
  },
  {
    id: "entity_involved",
    label: "Entity Involved",
    type: "checkbox-multi",
    options: entities,
  },
  {
    id: "action_type",
    label: "Action Type",
    type: "checkbox-multi",
    options: actions,
  },
  {
    id: "intent",
    label: "Intent",
    type: "checkbox-multi",
    options: intentLevels,
  },
];

export const defaultFilterStates: Record<FilterNames, boolean> = {
    book: true,
    chapter: false,
    part: false,
    offense: false,
    has_fine: false,
    fine: false,
    minimum_fine: false,
    maximum_fine: false,
    imprisonment: false,
    has_imprisonment: false,
    min_imprisonment: false,
    max_imprisonment: false,
    entity_involved: false,
    action_type: false,
    intent: false,
  }
