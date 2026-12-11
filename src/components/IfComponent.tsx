import type { IfControlDefinition } from "../types/ControlDefinitions";
import ControlTextField from "./ControlTextField";

interface IfComponentProps {
  value: IfControlDefinition;
  onChange: (value: IfControlDefinition) => void;
}

export default function IfComponent({ value, onChange }: IfComponentProps) {
  const update = (changes: Partial<IfControlDefinition>) => onChange({ ...value, ...changes });
  const code = `if ${value.condition} {\n${value.thenBody}\n}${value.elseBody.trim() ? ` else {\n${value.elseBody}\n}` : ""}`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="if-condition" label="Condition" value={value.condition} onChange={(condition) => update({ condition })} />
        <ControlTextField id="if-then-body" label="If body" value={value.thenBody} onChange={(thenBody) => update({ thenBody })} multiline hint="Ballerina statements for the true branch." />
        <ControlTextField id="if-else-body" label="Else body (optional)" value={value.elseBody} onChange={(elseBody) => update({ elseBody })} multiline hint="Leave empty to omit the else branch." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
