export interface DeclareVariableDefinition {
  kind: "declare-variable";
  name: string;
  type: string;
  expression: string;
}

export interface UpdateVariableDefinition {
  kind: "update-variable";
  variable: string;
  expression: string;
}

export type StatementDefinition =
  | DeclareVariableDefinition
  | UpdateVariableDefinition;
