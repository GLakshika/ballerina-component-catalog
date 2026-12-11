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

export interface CallFunctionDefinition {
  kind: "call-function";
  functionName: string;
  arguments: string;
  resultVariable: string;
}

export interface MapDataDefinition {
  kind: "map-data";
  mapper: string;
  source: string;
  resultVariable: string;
}

export type StatementDefinition =
  | DeclareVariableDefinition
  | UpdateVariableDefinition
  | CallFunctionDefinition
  | MapDataDefinition;
