import type { ComponentMetadata } from "../types/ComponentMetadata";

export const stringFieldMetadata: ComponentMetadata = {
  name: "String",
  ballerinaType: "string",
  category: "Field",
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
  name: "Integer",
  ballerinaType: "int",
  category: "Field",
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
  name: "Float",
  ballerinaType: "float",
  category: "Field",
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
  name: "Decimal",
  ballerinaType: "decimal",
  category: "Field",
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
  name: "Byte",
  ballerinaType: "byte",
  category: "Field",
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
  name: "Boolean",
  ballerinaType: "boolean",
  category: "Field",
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
  name: "Enum",
  ballerinaType: "enum",
  category: "Field",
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

export const ifControlMetadata: ComponentMetadata = {
  name: "If",
  ballerinaType: "if",
  category: "Control Flow",
  description: "Runs a block when its Boolean condition is true, with optional else-if and else branches.",
  props: {
    condition: { type: "boolean expression", required: true, description: "Condition evaluated before entering the block." },
    thenBody: { type: "statement[]", required: true, description: "Statements to run when the condition is true." },
    elseBody: { type: "statement[]", required: false, description: "Optional fallback statements." },
  },
  supportedConstraints: [],
};

export const matchControlMetadata: ComponentMetadata = {
  name: "Match",
  ballerinaType: "match",
  category: "Control Flow",
  description: "Selects the first matching pattern branch for a value.",
  props: {
    expression: { type: "anydata expression", required: true, description: "Value to match against the listed patterns." },
    cases: { type: "string", required: true, description: "Ballerina match arms and their corresponding statement blocks." },
  },
  supportedConstraints: [],
};

export const whileControlMetadata: ComponentMetadata = {
  name: "While",
  ballerinaType: "while",
  category: "Control Flow",
  description: "Repeats a block while its Boolean condition remains true.",
  props: {
    condition: { type: "boolean expression", required: true, description: "Re-evaluated before each iteration." },
    body: { type: "statement[]", required: true, description: "Statements to run on each iteration." },
  },
  supportedConstraints: [],
};

export const foreachControlMetadata: ComponentMetadata = {
  name: "Foreach",
  ballerinaType: "foreach",
  category: "Control Flow",
  description: "Runs a block once for each item in an iterable value.",
  props: {
    item: { type: "typed binding pattern", required: true, description: "Variable or pattern bound to each item." },
    collection: { type: "iterable expression", required: true, description: "Collection of values to iterate over." },
    body: { type: "statement[]", required: true, description: "Statements to run for each item." },
  },
  supportedConstraints: [],
};

export const returnControlMetadata: ComponentMetadata = {
  name: "Return",
  ballerinaType: "return",
  category: "Control Flow",
  description: "Ends the current function or resource and optionally returns a value.",
  props: {
    value: { type: "expression", required: false, description: "Optional value matching the function's return type." },
  },
  supportedConstraints: [],
};

export const declareVariableMetadata: ComponentMetadata = {
  name: "Declare Variable",
  ballerinaType: "declare variable",
  category: "Statement",
  description: "Declares a typed variable in the current flow scope, optionally with an initial value.",
  props: {
    name: { type: "identifier", required: true, description: "Name of the variable to declare." },
    type: { type: "type", required: true, description: "Ballerina type of the variable." },
    expression: { type: "expression", required: false, description: "Optional expression used to initialize the variable." },
  },
  supportedConstraints: [],
};

export const updateVariableMetadata: ComponentMetadata = {
  name: "Update Variable",
  ballerinaType: "update variable",
  category: "Statement",
  description: "Assigns a new expression value to a variable that is already in scope.",
  props: {
    variable: { type: "identifier", required: true, description: "Name of the variable to update." },
    expression: { type: "expression", required: true, description: "New value assigned to the variable." },
  },
  supportedConstraints: [],
};

export const callFunctionMetadata: ComponentMetadata = {
  name: "Call Function",
  ballerinaType: "call function",
  category: "Statement",
  description: "Calls a function defined in the project, an imported library, or the Ballerina standard library.",
  props: {
    functionName: { type: "function reference", required: true, description: "Function to invoke." },
    arguments: { type: "expression[]", required: false, description: "Arguments passed to the function." },
    resultVariable: { type: "identifier", required: false, description: "Optional variable name for the returned value." },
  },
  supportedConstraints: [],
};

export const mapDataMetadata: ComponentMetadata = {
  name: "Map Data",
  ballerinaType: "map data",
  category: "Statement",
  description: "Invokes a project data mapper to transform an input value into its target type.",
  props: {
    mapper: { type: "data mapper", required: true, description: "Mapper function to invoke." },
    source: { type: "expression", required: true, description: "Input value passed to the mapper." },
    resultVariable: { type: "identifier", required: false, description: "Optional variable name for the mapped value." },
  },
  supportedConstraints: [],
};

export const allComponentMetadata: Record<string, ComponentMetadata> = {
  string: stringFieldMetadata,
  int: integerFieldMetadata,
  float: floatFieldMetadata,
  decimal: decimalFieldMetadata,
  byte: byteFieldMetadata,
  boolean: booleanFieldMetadata,
  enum: enumFieldMetadata,
  if: ifControlMetadata,
  match: matchControlMetadata,
  while: whileControlMetadata,
  foreach: foreachControlMetadata,
  return: returnControlMetadata,
  "declare variable": declareVariableMetadata,
  "update variable": updateVariableMetadata,
  "call function": callFunctionMetadata,
  "map data": mapDataMetadata,
};
