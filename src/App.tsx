import { useState } from "react";

import { getFieldComponent } from "./catalog/componentRegistry";

import type { FieldDefinition } from "./types/FieldDefinitions";

const fields: FieldDefinition[] = [
  {
    name: "apiName",
    label: "API Name",
    type: "string",
    defaultValue: "GitHub Issues",
  },
  {
    name: "retryCount",
    label: "Retry Count",
    type: "int",
    defaultValue: 3,
  },
  {
    name: "authentication",
    label: "Enable Authentication",
    type: "boolean",
    defaultValue: true,
  },
  {
    name: "httpMethod",
    label: "HTTP Method",
    type: "enum",
    defaultValue: "GET",
    options: ["GET", "POST", "PUT", "DELETE"],
  },
];

function App() {
  const [values, setValues] = useState<
    Record<string, string | number | boolean>
  >(() =>
    Object.fromEntries(
      fields.map((field) => [
        field.name,
        field.defaultValue ?? "",
      ])
    )
  );

  function updateValue(name: string, value: string | number | boolean) {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  return (
    <main style={{ maxWidth: "600px", margin: "40px auto", padding: "20px" }}>
      <h1>Ballerina Component Catalog</h1>
      <p>Dynamic UI generated from field definitions.</p>

      {fields.map((field) => {
        const FieldComponent = getFieldComponent(field.type);

        return (
          <div key={field.name} style={{ marginBottom: "24px" }}>
            <FieldComponent
              field={field}
              value={values[field.name]}
              onChange={(value) => updateValue(field.name, value)}
            />
          </div>
        );
      })}

      <h2>Current Configuration</h2>
      <pre
        style={{
          background: "#f1f1f1",
          color: "#222",
          padding: "16px",
          borderRadius: "8px",
          overflowX: "auto",
        }}
      >
        {JSON.stringify(values, null, 2)}
      </pre>
    </main>
  );
}

export default App;
