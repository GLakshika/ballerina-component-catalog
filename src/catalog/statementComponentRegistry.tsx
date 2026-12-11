import type { ReactNode } from "react";
import type { StatementDefinition } from "../types/StatementDefinitions";
import DeclareVariableComponent from "../components/DeclareVariableComponent";
import UpdateVariableComponent from "../components/UpdateVariableComponent";
import CallFunctionComponent from "../components/CallFunctionComponent";
import MapDataComponent from "../components/MapDataComponent";

export function renderStatementComponent(
  value: StatementDefinition,
  onChange: (value: StatementDefinition) => void
): ReactNode {
  switch (value.kind) {
    case "declare-variable":
      return <DeclareVariableComponent value={value} onChange={onChange} />;
    case "update-variable":
      return <UpdateVariableComponent value={value} onChange={onChange} />;
    case "call-function":
      return <CallFunctionComponent value={value} onChange={onChange} />;
    case "map-data":
      return <MapDataComponent value={value} onChange={onChange} />;
    default: {
      const unsupportedStatement: never = value;
      return unsupportedStatement;
    }
  }
}
