import type { UpdateVariableDefinition } from "../types/StatementDefinitions";
import ControlTextField from "./ControlTextField";

interface UpdateVariableComponentProps {
  value: UpdateVariableDefinition;
  onChange: (value: UpdateVariableDefinition) => void;
}

export default function UpdateVariableComponent({ value, onChange }: UpdateVariableComponentProps) {
  const code = `${value.variable} = ${value.expression};`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="update-variable-name" label="Variable" value={value.variable} onChange={(variable) => onChange({ ...value, variable })} hint="Name of a variable declared earlier in the flow." />
        <ControlTextField id="update-variable-expression" label="New value" value={value.expression} onChange={(expression) => onChange({ ...value, expression })} hint="Ballerina expression assigned to the variable." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
