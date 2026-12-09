import type { ComponentType } from "react";

import StringField from "../components/StringField";
import IntegerField from "../components/IntegerField";
import BooleanField from "../components/BooleanField";
import EnumField from "../components/EnumField";

import type { FieldDefinition } from "../types/FieldDefinitions";

interface FieldComponentProps {
  field: FieldDefinition;
  value: string | number | boolean;
  onChange: (value: string | number | boolean) => void;
}

export const componentRegistry: Record<
  FieldDefinition["type"],
  ComponentType<FieldComponentProps>
> = {
  string: StringField as ComponentType<FieldComponentProps>,
  int: IntegerField as ComponentType<FieldComponentProps>,
  boolean: BooleanField as ComponentType<FieldComponentProps>,
  enum: EnumField as ComponentType<FieldComponentProps>,
};

export function getFieldComponent(type: FieldDefinition["type"]) {
  return componentRegistry[type];
}
