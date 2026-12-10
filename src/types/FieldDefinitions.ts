interface BaseFieldDefinition {
  name: string;
  label: string;
  required?: boolean;
}

export interface StringFieldDefinition extends BaseFieldDefinition {
  type: "string";
  defaultValue?: string;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
}

export interface IntegerFieldDefinition extends BaseFieldDefinition {
  type: "int";
  defaultValue?: number;
  min?: number;
  max?: number;
}

export interface FloatFieldDefinition extends BaseFieldDefinition {
  type: "float";
  defaultValue?: number;
  min?: number;
  max?: number;
}

export interface DecimalFieldDefinition extends BaseFieldDefinition {
  type: "decimal";
  defaultValue?: string;
  min?: string;
  max?: string;
}

export interface ByteFieldDefinition extends BaseFieldDefinition {
  type: "byte";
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
  | FloatFieldDefinition
  | DecimalFieldDefinition
  | ByteFieldDefinition
  | BooleanFieldDefinition
  | EnumFieldDefinition;

export type FieldValue = string | number | boolean;
