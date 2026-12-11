import type { WhileControlDefinition } from "../types/ControlDefinitions";
import ControlTextField from "./ControlTextField";

interface WhileComponentProps {
  value: WhileControlDefinition;
  onChange: (value: WhileControlDefinition) => void;
}

export default function WhileComponent({ value, onChange }: WhileComponentProps) {
  const update = (changes: Partial<WhileControlDefinition>) => onChange({ ...value, ...changes });
  const code = `while ${value.condition} {\n${value.body}\n}`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="while-condition" label="Condition" value={value.condition} onChange={(condition) => update({ condition })} />
        <ControlTextField id="while-body" label="Loop body" value={value.body} onChange={(body) => update({ body })} multiline hint="Ballerina statements repeated while the condition is true." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
