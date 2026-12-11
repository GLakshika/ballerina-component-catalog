import type { MatchControlDefinition } from "../types/ControlDefinitions";
import ControlTextField from "./ControlTextField";

interface MatchComponentProps {
  value: MatchControlDefinition;
  onChange: (value: MatchControlDefinition) => void;
}

export default function MatchComponent({ value, onChange }: MatchComponentProps) {
  const update = (changes: Partial<MatchControlDefinition>) => onChange({ ...value, ...changes });
  const code = `match ${value.expression} {\n${value.cases}\n}`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="match-expression" label="Expression" value={value.expression} onChange={(expression) => update({ expression })} />
        <ControlTextField id="match-cases" label="Match cases" value={value.cases} onChange={(cases) => update({ cases })} multiline hint={'Use Ballerina match arms, for example: "READY" => process();'} />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
