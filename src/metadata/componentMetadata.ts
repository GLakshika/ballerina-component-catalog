import type { ComponentMetadata } from "../types/ComponentMetadata";

export const stringFieldMetadata: ComponentMetadata = {
  name: "StringField",
  ballerinaType: "string",
  description: "Text input component representing Ballerina string type.",
  props: {
    field: {
      type: "StringFieldDefinition",
      required: true,
      description: "Configuration object defining label, name, and validation rules.",
    },
    value: {
      type: "string",
      required: true,
      description: "Current string value.",
    },
    onChange: {
      type: "(value: string) => void",
      required: true,
      description: "Callback when string value changes.",
    },
  },
  supportedConstraints: ["required", "minLength", "maxLength", "pattern"],
};

export const integerFieldMetadata: ComponentMetadata = {
  name: "IntegerField",
  ballerinaType: "int",
  description: "Numeric input component representing 64-bit signed integer in Ballerina.",
  props: {
    field: {
      type: "IntegerFieldDefinition",
      required: true,
      description: "Configuration object defining bounds and label.",
    },
    value: {
      type: "number",
      required: true,
      description: "Current integer value.",
    },
    onChange: {
      type: "(value: number) => void",
      required: true,
      description: "Callback when integer value changes.",
    },
  },
  supportedConstraints: ["required", "min", "max"],
};

export const floatFieldMetadata: ComponentMetadata = {
  name: "FloatField",
  ballerinaType: "float",
  description: "Floating-point input component representing IEEE 754 64-bit float in Ballerina.",
  props: {
    field: {
      type: "FloatFieldDefinition",
      required: true,
      description: "Configuration object.",
    },
    value: {
      type: "number",
      required: true,
      description: "Current float value.",
    },
    onChange: {
      type: "(value: number) => void",
      required: true,
      description: "Callback when value changes.",
    },
  },
  supportedConstraints: ["required", "min", "max"],
};

export const decimalFieldMetadata: ComponentMetadata = {
  name: "DecimalField",
  ballerinaType: "decimal",
  description: "Arbitrary precision decimal input component. Value is maintained as a string to avoid IEEE 754 precision loss.",
  props: {
    field: {
      type: "DecimalFieldDefinition",
      required: true,
      description: "Configuration object.",
    },
    value: {
      type: "string",
      required: true,
      description: "Current decimal representation string.",
    },
    onChange: {
      type: "(value: string) => void",
      required: true,
      description: "Callback when value changes.",
    },
  },
  supportedConstraints: ["required", "min", "max"],
};

export const byteFieldMetadata: ComponentMetadata = {
  name: "ByteField",
  ballerinaType: "byte",
  description: "Numeric input restricted strictly to 0-255 representing Ballerina byte.",
  props: {
    field: {
      type: "ByteFieldDefinition",
      required: true,
      description: "Configuration object.",
    },
    value: {
      type: "number",
      required: true,
      description: "Current byte value (0-255).",
    },
    onChange: {
      type: "(value: number) => void",
      required: true,
      description: "Callback when byte changes.",
    },
  },
  supportedConstraints: ["required"],
};

export const booleanFieldMetadata: ComponentMetadata = {
  name: "BooleanField",
  ballerinaType: "boolean",
  description: "Checkbox component representing Ballerina boolean type.",
  props: {
    field: {
      type: "BooleanFieldDefinition",
      required: true,
      description: "Configuration object.",
    },
    value: {
      type: "boolean",
      required: true,
      description: "Current boolean state.",
    },
    onChange: {
      type: "(value: boolean) => void",
      required: true,
      description: "Callback when toggle state changes.",
    },
  },
  supportedConstraints: ["required"],
};

export const enumFieldMetadata: ComponentMetadata = {
  name: "EnumField",
  ballerinaType: "enum",
  description: "Dropdown selector representing Ballerina enum or finite string types.",
  props: {
    field: {
      type: "EnumFieldDefinition",
      required: true,
      description: "Configuration object containing options array.",
    },
    value: {
      type: "string",
      required: true,
      description: "Currently selected option string.",
    },
    onChange: {
      type: "(value: string) => void",
      required: true,
      description: "Callback when selection changes.",
    },
  },
  supportedConstraints: ["required"],
};

export const allComponentMetadata: Record<string, ComponentMetadata> = {
  string: stringFieldMetadata,
  int: integerFieldMetadata,
  float: floatFieldMetadata,
  decimal: decimalFieldMetadata,
  byte: byteFieldMetadata,
  boolean: booleanFieldMetadata,
  enum: enumFieldMetadata,
};
