import type { MapDataDefinition } from "../types/StatementDefinitions";
import ControlTextField from "./ControlTextField";

interface MapDataComponentProps {
  value: MapDataDefinition;
  onChange: (value: MapDataDefinition) => void;
}

export default function MapDataComponent({ value, onChange }: MapDataComponentProps) {
  const invocation = `${value.mapper}(${value.source})`;
  const code = value.resultVariable.trim()
    ? `var ${value.resultVariable} = ${invocation};`
    : `${invocation};`;

  return (
    <div className="control-component">
      <div className="control-config-grid">
        <ControlTextField id="map-data-mapper" label="Data mapper" value={value.mapper} onChange={(mapper) => onChange({ ...value, mapper })} hint="Name of a data mapper defined in the project." />
        <ControlTextField id="map-data-source" label="Input expression" value={value.source} onChange={(source) => onChange({ ...value, source })} hint="Value passed to the mapper." />
        <ControlTextField id="map-data-result" label="Result variable (optional)" value={value.resultVariable} onChange={(resultVariable) => onChange({ ...value, resultVariable })} hint="Set a name to bind the mapped value." />
      </div>
      <pre className="code-example"><code>{code}</code></pre>
    </div>
  );
}
