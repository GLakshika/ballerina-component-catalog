export type FieldType = "string" | "int" | "boolean" | "enum";

export interface FieldDefinition {
  name: string;
  label: string;
  type: FieldType;
  defaultValue?: string | number | boolean;
  required?: boolean;
  options?: string[];
}
