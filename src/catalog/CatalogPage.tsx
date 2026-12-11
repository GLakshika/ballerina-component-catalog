import { useState, useCallback, useMemo } from "react";
import type { ComponentMetadata } from "../types/ComponentMetadata";
import { allComponentMetadata } from "../metadata/componentMetadata";
import type { FieldDefinition } from "../types/FieldDefinitions";
import type { ControlDefinition } from "../types/ControlDefinitions";
import type { StatementDefinition } from "../types/StatementDefinitions";
import { renderField } from "../catalog/componentRegistry";
import { renderControlComponent } from "../catalog/controlComponentRegistry";
import { renderStatementComponent } from "../catalog/statementComponentRegistry";
import "./CatalogPage.css";

const COMPONENT_ICONS: Record<string, string> = {
  string: "T",
  int: "123",
  float: "1.5",
  decimal: "0.01",
  byte: "255",
  boolean: "✓",
  enum: "▾",
  if: "IF",
  match: "M",
  while: "↻",
  foreach: "∀",
  return: "↵",
  "declare variable": "VAR",
  "update variable": "=",
  "call function": "ƒ",
  "map data": "fx",
};

const EXAMPLE_FIELDS: Record<string, FieldDefinition> = {
  string: { name: "apiName", label: "API Name", type: "string", defaultValue: "GitHub Issues", required: true, minLength: 3, maxLength: 50 },
  int: { name: "retryCount", label: "Retry Count", type: "int", defaultValue: 3, min: 0, max: 10 },
  float: { name: "timeoutSeconds", label: "Timeout (seconds)", type: "float", defaultValue: 2.5, min: 0.1, max: 30 },
  decimal: { name: "price", label: "Price", type: "decimal", defaultValue: "19.99" },
  byte: { name: "protocolVersion", label: "Protocol Version", type: "byte", defaultValue: 4 },
  boolean: { name: "authentication", label: "Enable Authentication", type: "boolean", defaultValue: true },
  enum: { name: "httpMethod", label: "HTTP Method", type: "enum", defaultValue: "GET", options: ["GET", "POST", "PUT", "DELETE"] },
};

const CONTROL_EXAMPLES: Record<string, ControlDefinition> = {
  if: {
    kind: "if",
    condition: "request.statusCode == 200",
    thenBody: '    log:printInfo("Request succeeded");',
    elseBody: '    log:printError("Request failed");',
  },
  match: {
    kind: "match",
    expression: "order.status",
    cases: '    "CREATED" => processOrder(order);\n    "CANCELLED" => cancelOrder(order);\n    _ => log:printWarn("Unknown order status");',
  },
  while: {
    kind: "while",
    condition: "retryCount < 3",
    body: "    retryCount += 1;\n    check doRequest();",
  },
  foreach: {
    kind: "foreach",
    bindingPattern: "var item",
    collection: "orderItems",
    body: "    check inventoryClient->reserve(item);",
  },
  return: {
    kind: "return",
    expression: "order",
  },
};

const STATEMENT_EXAMPLES: Record<string, StatementDefinition> = {
  "declare variable": {
    kind: "declare-variable",
    name: "retryCount",
    type: "int",
    expression: "0",
  },
  "update variable": {
    kind: "update-variable",
    variable: "retryCount",
    expression: "retryCount + 1",
  },
  "call function": {
    kind: "call-function",
    functionName: "log:printInfo",
    arguments: '"Integration started"',
    resultVariable: "",
  },
  "map data": {
    kind: "map-data",
    mapper: "transformOrder",
    source: "order",
    resultVariable: "mappedOrder",
  },
};

type Category = "All" | "Field Components" | "Strings" | "Numbers" | "Booleans" | "Enums" | "Control Flow" | "Statements";

const CATEGORIES: { label: string; category: Category }[] = [
  { label: "All", category: "All" },
  { label: "Field Components", category: "Field Components" },
  { label: "Strings", category: "Strings" },
  { label: "Numbers", category: "Numbers" },
  { label: "Booleans", category: "Booleans" },
  { label: "Enums", category: "Enums" },
  { label: "Control Flow", category: "Control Flow" },
  { label: "Statements", category: "Statements" },
];

function getCategoryForMetadata(meta: ComponentMetadata): Category {
  if (meta.category === "Control Flow") return "Control Flow";
  if (meta.category === "Statement") return "Statements";
  if (meta.category === "Field") {
    if (meta.ballerinaType === "string") return "Strings";
    if (["int", "float", "decimal", "byte"].includes(meta.ballerinaType)) return "Numbers";
    if (meta.ballerinaType === "boolean") return "Booleans";
    if (meta.ballerinaType === "enum") return "Enums";
    return "Field Components";
  }
  return "Field Components";
}

function CatalogPage() {
  const [selectedMetadata, setSelectedMetadata] = useState<ComponentMetadata | null>(null);
  const [exampleValues, setExampleValues] = useState<Record<string, string | number | boolean>>({});
  const [controlValues, setControlValues] = useState<Record<string, ControlDefinition>>(CONTROL_EXAMPLES);
  const [statementValues, setStatementValues] = useState<Record<string, StatementDefinition>>(STATEMENT_EXAMPLES);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const handleCardClick = useCallback((metadata: ComponentMetadata) => {
    setSelectedMetadata((prev) =>
      prev?.ballerinaType === metadata.ballerinaType ? null : metadata
    );
  }, []);

  const handleExampleChange = useCallback(
    (type: string, value: string | number | boolean) => {
      setExampleValues((prev) => ({
        ...prev,
        [type]: value,
      }));
    },
    []
  );

  const handleControlChange = useCallback((type: string, value: ControlDefinition) => {
    setControlValues((previous) => ({ ...previous, [type]: value }));
  }, []);

  const handleStatementChange = useCallback((type: string, value: StatementDefinition) => {
    setStatementValues((previous) => ({ ...previous, [type]: value }));
  }, []);

  const allMetadataList = useMemo(() => Object.values(allComponentMetadata), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      All: 0,
      "Field Components": 0,
      Strings: 0,
      Numbers: 0,
      Booleans: 0,
      Enums: 0,
      "Control Flow": 0,
      Statements: 0,
    };
    allMetadataList.forEach((meta) => {
      const matchesSearch =
        searchQuery === "" ||
        meta.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.ballerinaType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (matchesSearch) {
        counts.All += 1;
        counts[getCategoryForMetadata(meta)] += 1;
        if (meta.category === "Field") counts["Field Components"] += 1;
      }
    });
    return counts;
  }, [allMetadataList, searchQuery]);

  const filteredMetadata = useMemo(() => {
    return allMetadataList.filter((meta) => {
      const matchesSearch =
        searchQuery === "" ||
        meta.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.ballerinaType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.category.toLowerCase().includes(searchQuery.toLowerCase());

      const cat = getCategoryForMetadata(meta);
      const matchesCategory =
        activeCategory === "All" ||
        cat === activeCategory ||
        (activeCategory === "Field Components" && meta.category === "Field");

      return matchesSearch && matchesCategory;
    });
  }, [allMetadataList, searchQuery, activeCategory]);

  const metadata = selectedMetadata;
  const exampleField = metadata ? EXAMPLE_FIELDS[metadata.ballerinaType] : null;
  const controlValue = metadata?.category === "Control Flow"
    ? controlValues[metadata.ballerinaType]
    : null;
  const statementValue = metadata?.category === "Statement"
    ? statementValues[metadata.ballerinaType]
    : null;
  const exampleValue = metadata && exampleField
    ? exampleValues[metadata.ballerinaType] ?? exampleField.defaultValue ?? ""
    : "";

  const propNames = metadata ? Object.keys(metadata.props) : [];
  const signatureParts = metadata
    ? propNames.map((prop) => {
        const propMeta = metadata.props[prop as keyof typeof metadata.props];
        return `${prop}${propMeta.required ? "" : "?"}`;
      })
    : [];

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Catalog</h1>
        <p>
          Browse Ballerina field components by data type, control flow components,
          and statements for building integration logic.
        </p>
      </div>

      <div className="catalog-filter">
        <input
          type="text"
          aria-label="Filter components"
          placeholder="Filter components..."
          className="filter-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="filter-pills">
          {CATEGORIES.map(({ label, category }) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${activeCategory === category ? "active" : ""}`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {label} {categoryCounts[category]}
            </button>
          ))}
        </div>
      </div>

      <div className="catalog-grid">
        {filteredMetadata.length === 0 ? (
          <div className="no-results">
            <p>No components match your search filter.</p>
          </div>
        ) : (
          filteredMetadata.map((meta) => {
            const isSelected = selectedMetadata?.ballerinaType === meta.ballerinaType;
            return (
              <button
                key={meta.ballerinaType}
                type="button"
                className={`catalog-card ${isSelected ? "selected" : ""}`}
                onClick={() => handleCardClick(meta)}
                aria-pressed={isSelected}
                aria-controls={isSelected ? "component-details" : undefined}
              >
                <span className="card-header">
                  <span className="card-icon">
                    <span>{COMPONENT_ICONS[meta.ballerinaType]}</span>
                  </span>
                  <span className="card-title">{meta.name}</span>
                </span>
                <span className="card-description">{meta.description}</span>
                <span className="card-type">
                  {meta.category === "Field" ? meta.ballerinaType : meta.category}
                </span>
              </button>
            );
          })
        )}
      </div>

      {metadata && (
        <div className="catalog-detail" id="component-details" aria-live="polite">
          <div className="detail-header">
            <h2>{metadata.name}</h2>
            <span className="detail-type">
              {metadata.ballerinaType}
            </span>
          </div>

          <div className="detail-section">
            <h4>Description</h4>
            <p>{metadata.description}</p>
          </div>

          {metadata.category === "Field" && <div className="detail-section">
            <h4>Supported Constraints</h4>
            <p>
              {metadata.supportedConstraints.join(", ") || "None specified"}
            </p>
          </div>}

          <div className="detail-section">
            <h4>Signature</h4>
            <code>{signatureParts.join(", ")}</code>
          </div>

          <div className="detail-section">
            <h4>{metadata.category === "Field" ? "Props" : "Configuration"}</h4>
            <div className="props-list">
              {propNames.map((prop) => {
                const propMeta = metadata.props[prop as keyof typeof metadata.props];
                return (
                  <div key={prop} className="prop-row">
                    <span className="prop-name">
                      {prop}
                      {propMeta.required && (
                        <span className="prop-badge required">REQUIRED</span>
                      )}
                      {!propMeta.required && (
                        <span className="prop-badge optional">OPTIONAL</span>
                      )}
                    </span>
                    <span className="prop-type">{propMeta.type}</span>
                    <span className="prop-description">
                      {propMeta.description}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {(controlValue || statementValue || exampleField) && <div className="detail-section example-section">
            <h4>Example</h4>
            {controlValue ? (
              renderControlComponent(
                controlValue,
                (value) => handleControlChange(metadata.ballerinaType, value)
              )
            ) : statementValue ? (
              renderStatementComponent(
                statementValue,
                (value) => handleStatementChange(metadata.ballerinaType, value)
              )
            ) : exampleField ? (
              <div className="example-content">
                <div className="example-field">
                  {renderField(
                    exampleField,
                    exampleValue,
                    (value) => handleExampleChange(metadata.ballerinaType, value)
                  )}
                </div>
              </div>
            ) : null}
          </div>}
        </div>
      )}
    </div>
  );
}

export default CatalogPage;
