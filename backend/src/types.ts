export interface RequestParams {
  q: string;
  book?: string;
  chapter?: string;
  part?: string;
  offense?: string;
  has_fine?: string;
  minimum_fine?: number;
  maximum_fine?: number;
  has_imprisonment?: string;
  min_imprisonment?: number;
  max_imprisonment?: number;
  entity_involved?: string;
  action_type?: string;
  intent?: string;
}

export type Filters = Omit<RequestParams, "q">;

export const filterColumnMapping: Record<string, string> = {
  has_fine: "has_fine",
  minimum_fine: "min_fine",
  maximum_fine: "max_fine",
  has_imprisonment: "has_imprisonment",
  min_imprisonment: "min_imprisonment",
  max_imprisonment: "max_imprisonment",
};
