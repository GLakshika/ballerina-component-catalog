import { useState } from "react";
import type { StringFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";

interface StringFieldProps {
  field: StringFieldDefinition;
  value: string;
  onChange: (value: string) => void;
}

export default function StringField({
  field,
  value,
  onChange,
}: StringFieldProps) {
  const [error, setError] = useState<string | undefined>(undefined);

  function handleChange(next: string) {
    onChange(next);
    const result = validateField(field, next);
    setError(result.error);
  }

  return (
    <div>
      <label htmlFor={field.name}>
        {field.label}
        {field.required && " *"}
      </label>

      <input
        id={field.name}
        type="text"
        value={value}
        required={field.required}
        aria-invalid={error ? "true" : undefined}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={`Enter ${field.label.toLowerCase()}`}
      />
      {error && (
        <span style={{ color: "#b91c1c", fontSize: "13.5px", fontWeight: 600, marginTop: "4px", display: "block" }}>
          {error}
        </span>
      )}
    </div>
  );
}
