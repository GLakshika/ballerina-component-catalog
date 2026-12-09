
import type { ReactNode } from "react";

import StringField from "../components/StringField";
import IntegerField from "../components/IntegerField";
import BooleanField from "../components/BooleanField";
import EnumField from "../components/EnumField";

import type {
  FieldDefinition,
  FieldValue,
} from "../types/FieldDefinitions";

export const componentRegistry = {
  string: StringField,
  int: IntegerField,
  boolean: BooleanField,
  enum: EnumField,
};

export function renderField(
  field: FieldDefinition,
  value: FieldValue,
  onChange: (value: FieldValue) => void
): ReactNode {
  switch (field.type) {
    case "string":
      return (
        <StringField
          field={field}
          value={typeof value === "string" ? value : field.defaultValue ?? ""}
          onChange={(nextValue) => onChange(nextValue)}
        />
      );

    case "int":
      return (
        <IntegerField
          field={field}
          value={typeof value === "number" ? value : field.defaultValue ?? 0}
          onChange={(nextValue) => onChange(nextValue)}
        />
      );

    case "boolean":
      return (
        <BooleanField
          field={field}
          value={typeof value === "boolean" ? value : field.defaultValue ?? false}
          onChange={(nextValue) => onChange(nextValue)}
        />
      );

    case "enum":
      return (
        <EnumField
          field={field}
          value={typeof value === "string" ? value : field.defaultValue ?? ""}
          onChange={(nextValue) => onChange(nextValue)}
        />
      );

    default: {
      const unsupportedType: never = field;
      return unsupportedType;
    }
  }
}
