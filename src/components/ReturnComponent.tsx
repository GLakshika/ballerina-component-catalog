import type { ReturnControlDefinition } from "../types/ControlDefinitions";
import ControlTextField from "./ControlTextField";

interface ReturnComponentProps {
  value: ReturnControlDefinition;
  onChange: (value: ReturnControlDefinition) => void;
}

export default function ReturnComponent({ value, onChange }: ReturnComponentProps) {
  const code = value.expression.trim() ? `return ${value.expression};` : "return;";

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField
          id="return-expression"
          label="Return value (optional)"
          value={value.expression}
          onChange={(expression) => onChange({ ...value, expression })}
          hint="Leave empty to return without a value."
        />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
