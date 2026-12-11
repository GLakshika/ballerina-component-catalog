import { useState, useCallback, useMemo } from "react";
import type { ComponentMetadata } from "../types/ComponentMetadata";
import { allComponentMetadata } from "../metadata/componentMetadata";
import type { FieldDefinition } from "../types/FieldDefinitions";
import { renderField } from "../catalog/componentRegistry";
import "./CatalogPage.css";

const COMPONENT_ICONS: Record<string, string> = {
  string: "T",
  int: "123",
  float: "1.5",
  decimal: "0.01",
  byte: "255",
  boolean: "✓",
  enum: "▾",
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

type Category = "All" | "Strings" | "Numbers" | "Booleans" | "Enums";

const CATEGORIES: { label: string; category: Category }[] = [
  { label: "All", category: "All" },
  { label: "Strings", category: "Strings" },
  { label: "Numbers", category: "Numbers" },
  { label: "Booleans", category: "Booleans" },
  { label: "Enums", category: "Enums" },
];

function getCategoryForType(type: string): Category {
  if (type === "string") return "Strings";
  if (["int", "float", "decimal", "byte"].includes(type)) return "Numbers";
  if (type === "boolean") return "Booleans";
  if (type === "enum") return "Enums";
  return "All";
}

function CatalogPage() {
  const [selectedMetadata, setSelectedMetadata] = useState<ComponentMetadata | null>(null);
  const [exampleValues, setExampleValues] = useState<Record<string, string | number | boolean>>({});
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

  const allMetadataList = useMemo(() => Object.values(allComponentMetadata), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<Category, number> = {
      All: 0,
      Strings: 0,
      Numbers: 0,
      Booleans: 0,
      Enums: 0,
    };
    allMetadataList.forEach((meta) => {
      const matchesSearch =
        searchQuery === "" ||
        meta.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.ballerinaType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (matchesSearch) {
        counts.All += 1;
        const cat = getCategoryForType(meta.ballerinaType);
        if (cat !== "All") {
          counts[cat] += 1;
        }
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
        meta.description.toLowerCase().includes(searchQuery.toLowerCase());

      const cat = getCategoryForType(meta.ballerinaType);
      const matchesCategory =
        activeCategory === "All" || cat === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [allMetadataList, searchQuery, activeCategory]);

  const metadata = selectedMetadata;
  const exampleField = metadata ? EXAMPLE_FIELDS[metadata.ballerinaType] : null;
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
          Discover reusable Ballerina UI components. Each component represents a
          Ballerina data type and can be configured for your integration.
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
                  {meta.ballerinaType}
                </span>
              </button>
            );
          })
        )}
      </div>

      {metadata && exampleField && (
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

          <div className="detail-section">
            <h4>Supported Constraints</h4>
            <p>
              {metadata.supportedConstraints.join(", ") || "None specified"}
            </p>
          </div>

          <div className="detail-section">
            <h4>Signature</h4>
            <code>{signatureParts.join(", ")}</code>
          </div>

          <div className="detail-section">
            <h4>Props</h4>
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

          <div className="detail-section example-section">
            <h4>Example</h4>
            <div className="example-content">
              <div className="example-field">
                {renderField(
                  exampleField,
                  exampleValue,
                  (value) => handleExampleChange(metadata.ballerinaType, value)
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CatalogPage;
