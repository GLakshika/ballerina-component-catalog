import type { DeclareVariableDefinition } from "../types/StatementDefinitions";
import ControlTextField from "./ControlTextField";

interface DeclareVariableComponentProps {
  value: DeclareVariableDefinition;
  onChange: (value: DeclareVariableDefinition) => void;
}

export default function DeclareVariableComponent({ value, onChange }: DeclareVariableComponentProps) {
  const update = (changes: Partial<DeclareVariableDefinition>) => onChange({ ...value, ...changes });
  const initializer = value.expression.trim() ? ` = ${value.expression}` : "";

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="declare-variable-name" label="Variable name" value={value.name} onChange={(name) => update({ name })} />
        <ControlTextField id="declare-variable-type" label="Type" value={value.type} onChange={(type) => update({ type })} hint="Use a Ballerina type such as int, string, or a record name." />
        <ControlTextField id="declare-variable-expression" label="Initial value (optional)" value={value.expression} onChange={(expression) => update({ expression })} hint="Leave empty to declare the variable without an initializer." />
      </div>
      <pre className="code-example"><code>{`${value.type} ${value.name}${initializer};`}</code></pre>
    </div>
  );
}
