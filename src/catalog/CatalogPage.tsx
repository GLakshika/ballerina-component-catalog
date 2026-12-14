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

type ComponentCategory = ComponentMetadata["category"];

const CATEGORY_CARDS: {
  category: ComponentCategory;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    category: "Field",
    title: "Field",
    description: "Inputs for Ballerina data types, with validation and live examples.",
    icon: "T",
  },
  {
    category: "Control Flow",
    title: "Control Flow",
    description: "Branching, loops, and return nodes for integration logic.",
    icon: "↻",
  },
  {
    category: "Statement",
    title: "Statements",
    description: "Variables, function calls, and data mapping operations.",
    icon: "ƒ",
  },
];

function CatalogPage() {
  const [selectedMetadata, setSelectedMetadata] = useState<ComponentMetadata | null>(null);
  const [exampleValues, setExampleValues] = useState<Record<string, string | number | boolean>>({});
  const [controlValues, setControlValues] = useState<Record<string, ControlDefinition>>(CONTROL_EXAMPLES);
  const [statementValues, setStatementValues] = useState<Record<string, StatementDefinition>>(STATEMENT_EXAMPLES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ComponentCategory | null>(null);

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

  const filteredMetadata = useMemo(() => {
    return allMetadataList.filter((meta) => {
      const matchesSearch =
        searchQuery === "" ||
        meta.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.ballerinaType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.category.toLowerCase().includes(searchQuery.toLowerCase());
      return meta.category === selectedCategory && matchesSearch;
    });
  }, [allMetadataList, searchQuery, selectedCategory]);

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
          Browse Ballerina Integrator components by type. Choose a category to see
          the components available in it.
        </p>
      </div>

      {!selectedCategory ? (
        <div className="category-grid">
          {CATEGORY_CARDS.map(({ category, title, description, icon }) => {
            const componentCount = allMetadataList.filter((meta) => meta.category === category).length;
            return (
              <button
                key={category}
                type="button"
                className="category-card"
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedMetadata(null);
                  setSearchQuery("");
                }}
              >
                <span className="category-card-icon" aria-hidden="true">{icon}</span>
                <span className="category-card-title">{title}</span>
                <span className="category-card-description">{description}</span>
                <span className="category-card-count">{componentCount} components</span>
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <div className="component-list-header">
            <button
              type="button"
              className="back-to-categories"
              onClick={() => {
                setSelectedCategory(null);
                setSelectedMetadata(null);
                setSearchQuery("");
              }}
            >
              ← All categories
            </button>
            <div className="component-list-title">
              <h2>{CATEGORY_CARDS.find((item) => item.category === selectedCategory)?.title}</h2>
              <span>{filteredMetadata.length} components</span>
            </div>
            <input
              type="text"
              aria-label={`Filter ${selectedCategory} components`}
              placeholder={`Filter ${selectedCategory.toLowerCase()} components...`}
              className="filter-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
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
        </>
      )}

      {selectedCategory && metadata && (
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
