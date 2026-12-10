import { useState } from "react";
import { renderField } from "./catalog/componentRegistry";
import { allComponentMetadata } from "./metadata/componentMetadata";
import type { FieldDefinition } from "./types/FieldDefinitions";
import "./index.css";

const fields: FieldDefinition[] = [
  {
    name: "apiName",
    label: "API Name",
    type: "string",
    defaultValue: "GitHub Issues",
    required: true,
    minLength: 3,
    maxLength: 50,
  },
  {
    name: "retryCount",
    label: "Retry Count",
    type: "int",
    defaultValue: 3,
    min: 0,
    max: 10,
  },
  {
    name: "timeoutSeconds",
    label: "Timeout (seconds)",
    type: "float",
    defaultValue: 2.5,
    min: 0.1,
    max: 30,
  },
  {
    name: "price",
    label: "Price",
    type: "decimal",
    defaultValue: "19.99",
  },
  {
    name: "protocolVersion",
    label: "Protocol Version",
    type: "byte",
    defaultValue: 4,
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

const componentInfo = [
  { type: "string", name: "String", description: "Text input", icon: "T" },
  { type: "int", name: "Integer", description: "Integer input", icon: "123" },
  { type: "float", name: "Float", description: "Floating-point input", icon: "1.5" },
  { type: "decimal", name: "Decimal", description: "Exact decimal input", icon: "0.01" },
  { type: "byte", name: "Byte", description: "0–255 input", icon: "255" },
  { type: "boolean", name: "Boolean", description: "Checkbox", icon: "✓" },
  { type: "enum", name: "Enum", description: "Dropdown selection", icon: "▾" },
];

function App() {
  const [values, setValues] = useState<Record<string, string | number | boolean>>(
    () =>
      Object.fromEntries(
        fields.map((field) => [
          field.name,
          field.defaultValue ?? "",
        ])
      )
  );

  const [activeField, setActiveField] = useState("apiName");

  function updateValue(name: string, value: string | number | boolean) {
    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetValues() {
    setValues(
      Object.fromEntries(
        fields.map((field) => [
          field.name,
          field.defaultValue ?? "",
        ])
      )
    );
  }

  const selectedField = fields.find(
    (field) => field.name === activeField
  );

  const selectedMetadata = selectedField
    ? allComponentMetadata[selectedField.type]
    : undefined;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">B</div>
          <div>
            <h1>Component Catalog</h1>
            <span>Ballerina UI Playground</span>
          </div>
        </div>

        <div className="topbar-right">
          <span className="status">
            <span className="status-dot" />
            Development
          </span>
          <button className="reset-button" onClick={resetValues}>
            Reset values
          </button>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-heading">
            <span>COMPONENTS</span>
            <span className="component-count">07</span>
          </div>

          <p className="sidebar-description">
            Basic Ballerina data types
          </p>

          <div className="component-list">
            {componentInfo.map((component) => (
              <button
                key={component.type}
                className={`component-item ${
                  selectedField?.type === component.type ? "active" : ""
                }`}
                onClick={() => {
                  const field = fields.find(
                    (item) => item.type === component.type
                  );
                  if (field) setActiveField(field.name);
                }}
              >
                <span className="component-icon">{component.icon}</span>
                <span className="component-info">
                  <strong>{component.name}</strong>
                  <small>{component.description}</small>
                </span>
                <span className="component-arrow">›</span>
              </button>
            ))}
          </div>

          <div className="sidebar-footer">
            <span className="sidebar-footer-dot" />
            7 components available
          </div>
        </aside>

        <main className="main-content">
          <div className="page-heading">
            <div>
              <div className="breadcrumb">
                Playground <span>/</span> Basic Components
              </div>
              <h2>Component Playground</h2>
              <p>
                Explore and configure reusable Ballerina UI components.
              </p>
            </div>
            <span className="version-tag">v0.1.0</span>
          </div>

          <section className="preview-card">
            <div className="section-heading">
              <div>
                <h3>Configuration Preview</h3>
                <p>Interact with the fields to test the components.</p>
              </div>
              <span className="preview-tag">LIVE PREVIEW</span>
            </div>

            <div className="form-fields">
              {fields.map((field) => (
                <div
                  key={field.name}
                  className={`field-wrapper ${
                    activeField === field.name ? "selected-field" : ""
                  }`}
                  onClick={() => setActiveField(field.name)}
                >
                  {renderField(
                    field,
                    values[field.name],
                    (value) => updateValue(field.name, value)
                  )}
                  <span className="field-type">{field.type}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="details-card">
            <div className="section-heading">
              <div>
                <h3>Selected Component</h3>
                <p>Component metadata and information.</p>
              </div>
            </div>

            {selectedField && (
              <div className="details-content">
                <div>
                  <span className="detail-label">FIELD NAME</span>
                  <strong>{selectedField.name}</strong>
                </div>
                <div>
                  <span className="detail-label">DATA TYPE</span>
                  <strong className="type-value">{selectedField.type}</strong>
                </div>
                <div>
                  <span className="detail-label">REQUIRED</span>
                  <strong>{selectedField.required ? "Yes" : "No"}</strong>
                </div>
                {selectedMetadata && (
                  <>
                    <div>
                      <span className="detail-label">COMPONENT</span>
                      <strong>{selectedMetadata.name}</strong>
                    </div>
                    <div>
                      <span className="detail-label">CONSTRAINTS</span>
                      <strong>{selectedMetadata.supportedConstraints.join(", ")}</strong>
                    </div>
                    <div>
                      <span className="detail-label">DESCRIPTION</span>
                      <strong>{selectedMetadata.description}</strong>
                    </div>
                  </>
                )}
              </div>
            )}
          </section>
        </main>

        <aside className="output-panel">
          <div className="output-heading">
            <div>
              <h3>Configuration</h3>
              <p>Generated field values</p>
            </div>
            <span className="json-badge">JSON</span>
          </div>

          <div className="json-window">
            <div className="json-toolbar">
              <span>configuration.json</span>
              <span className="live-indicator">● Live</span>
            </div>
            <pre>{JSON.stringify(values, null, 2)}</pre>
          </div>

          <div className="output-note">
            <span>ⓘ</span>
            Values update automatically when you interact with the form.
          </div>

          <div className="output-summary">
            <h4>Catalog Summary</h4>
            <div className="summary-row">
              <span>Available components</span>
              <strong>7</strong>
            </div>
            <div className="summary-row">
              <span>Configured fields</span>
              <strong>{fields.length}</strong>
            </div>
            <div className="summary-row">
              <span>Data types</span>
              <strong>7</strong>
            </div>
          </div>
        </aside>
      </div>

      <footer className="app-footer">
        <span>Ballerina Component Catalog</span>
        <span>Reusable UI components for Ballerina Integrator</span>
      </footer>
    </div>
  );
}

export default App;
