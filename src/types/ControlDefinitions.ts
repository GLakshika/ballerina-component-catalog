export interface IfControlDefinition {
  kind: "if";
  condition: string;
  thenBody: string;
  elseBody: string;
}

export interface MatchControlDefinition {
  kind: "match";
  expression: string;
  cases: string;
}

export interface WhileControlDefinition {
  kind: "while";
  condition: string;
  body: string;
}

export interface ForeachControlDefinition {
  kind: "foreach";
  bindingPattern: string;
  collection: string;
  body: string;
}

export interface ReturnControlDefinition {
  kind: "return";
  expression: string;
}

export type ControlDefinition =
  | IfControlDefinition
  | MatchControlDefinition
  | WhileControlDefinition
  | ForeachControlDefinition
  | ReturnControlDefinition;
