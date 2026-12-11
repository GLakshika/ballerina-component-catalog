export interface PropMetadata {
  type: string;
  required: boolean;
  description: string;
  default?: unknown;
}

export interface ComponentMetadata {
  name: string;
  ballerinaType: string;
  category: "Field" | "Control Flow" | "Statement";
  description: string;
  documentationUrl?: string;
  props: Record<string, PropMetadata>;
  supportedConstraints: string[];
}
