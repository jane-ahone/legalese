import { FilterOptionsType, FilterTypes } from "@/types/types";

export interface FilterProps {
  id: FilterNames;
  label: string;
  isOpen: boolean;
  onToggle: (id: FilterNames) => void;
  activeCount: number;
  children: React.ReactNode;
}

export type FilterNames = keyof FilterTypes;

type FilterConfigItem =
  | {
      id: FilterNames;
      label: string;
      type: "checkbox-multi";
      options: FilterOptionsType[];
    }
  | {
      id: FilterNames;
      label: string;
      type: "text";
      placeholder?: string;
    }
  | {
      id: FilterNames;
      label: string;
      type: "boolean";
      checkboxLabel: string;
    }
  | {
      id: FilterNames;
      label: string;
      type: "range";
      minKey: string;
      maxKey: string;
    };

export type FilterConfig = FilterConfigItem[];

export type RangeInputProps = {
  minValue: number;
  maxValue: number;
  onMinChange: (value: number) => void;
  onMaxChange: (value: number) => void;
  placeholder?: {
    min: string;
    max: string;
  };
};

export type CheckboxOptionProps = {
  label: string;
  checked: boolean;
  onChange: () => void;
};
