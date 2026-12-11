import type { ForeachControlDefinition } from "../types/ControlDefinitions";
import ControlTextField from "./ControlTextField";

interface ForeachComponentProps {
  value: ForeachControlDefinition;
  onChange: (value: ForeachControlDefinition) => void;
}

export default function ForeachComponent({ value, onChange }: ForeachComponentProps) {
  const update = (changes: Partial<ForeachControlDefinition>) => onChange({ ...value, ...changes });
  const code = `foreach ${value.bindingPattern} in ${value.collection} {\n${value.body}\n}`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="foreach-binding" label="Item binding" value={value.bindingPattern} onChange={(bindingPattern) => update({ bindingPattern })} />
        <ControlTextField id="foreach-collection" label="Collection" value={value.collection} onChange={(collection) => update({ collection })} />
        <ControlTextField id="foreach-body" label="Loop body" value={value.body} onChange={(body) => update({ body })} multiline hint="Ballerina statements executed for each item." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
