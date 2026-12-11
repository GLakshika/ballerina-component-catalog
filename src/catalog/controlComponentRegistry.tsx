import type { ReactNode } from "react";
import type { ControlDefinition } from "../types/ControlDefinitions";
import IfComponent from "../components/IfComponent";
import MatchComponent from "../components/MatchComponent";
import WhileComponent from "../components/WhileComponent";
import ForeachComponent from "../components/ForeachComponent";
import ReturnComponent from "../components/ReturnComponent";

export function renderControlComponent(
  value: ControlDefinition,
  onChange: (value: ControlDefinition) => void
): ReactNode {
  switch (value.kind) {
    case "if":
      return <IfComponent value={value} onChange={onChange} />;
    case "match":
      return <MatchComponent value={value} onChange={onChange} />;
    case "while":
      return <WhileComponent value={value} onChange={onChange} />;
    case "foreach":
      return <ForeachComponent value={value} onChange={onChange} />;
    case "return":
      return <ReturnComponent value={value} onChange={onChange} />;
    default: {
      const unsupportedControl: never = value;
      return unsupportedControl;
    }
  }
}
