import type { ReactNode } from "react";
import type { StatementDefinition } from "../types/StatementDefinitions";
import DeclareVariableComponent from "../components/DeclareVariableComponent";
import UpdateVariableComponent from "../components/UpdateVariableComponent";

export function renderStatementComponent(
  value: StatementDefinition,
  onChange: (value: StatementDefinition) => void
): ReactNode {
  switch (value.kind) {
    case "declare-variable":
      return <DeclareVariableComponent value={value} onChange={onChange} />;
    case "update-variable":
      return <UpdateVariableComponent value={value} onChange={onChange} />;
    default: {
      const unsupportedStatement: never = value;
      return unsupportedStatement;
    }
  }
}
