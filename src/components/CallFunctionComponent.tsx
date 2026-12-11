import type { CallFunctionDefinition } from "../types/StatementDefinitions";
import ControlTextField from "./ControlTextField";

interface CallFunctionComponentProps {
  value: CallFunctionDefinition;
  onChange: (value: CallFunctionDefinition) => void;
}

export default function CallFunctionComponent({ value, onChange }: CallFunctionComponentProps) {
  const call = `${value.functionName}(${value.arguments});`;
  const code = value.resultVariable.trim() ? `var ${value.resultVariable} = ${call}` : call;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="call-function-name" label="Function" value={value.functionName} onChange={(functionName) => onChange({ ...value, functionName })} hint="Use a function name such as client->get or processOrder." />
        <ControlTextField id="call-function-arguments" label="Arguments" value={value.arguments} onChange={(argumentsValue) => onChange({ ...value, arguments: argumentsValue })} hint="Separate multiple arguments with commas." />
        <ControlTextField id="call-function-result" label="Result variable (optional)" value={value.resultVariable} onChange={(resultVariable) => onChange({ ...value, resultVariable })} hint="Set a name to bind the returned value." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
