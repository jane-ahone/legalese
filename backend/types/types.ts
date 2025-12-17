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