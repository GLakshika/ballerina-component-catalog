interface BaseFieldDefinition {
  name: string;
  label: string;
  required?: boolean;
}

export interface StringFieldDefinition extends BaseFieldDefinition {
  type: "string";
  defaultValue?: string;
}

export interface IntegerFieldDefinition extends BaseFieldDefinition {
  type: "int";
  defaultValue?: number;
}

export interface BooleanFieldDefinition extends BaseFieldDefinition {
  type: "boolean";
  defaultValue?: boolean;
}

export interface EnumFieldDefinition extends BaseFieldDefinition {
  type: "enum";
  defaultValue?: string;
  options: string[];
}

export type FieldDefinition =
  | StringFieldDefinition
  | IntegerFieldDefinition
  | BooleanFieldDefinition
  | EnumFieldDefinition;

export type FieldValue = string | number | boolean;
