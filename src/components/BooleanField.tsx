import { useState } from "react";
import type { BooleanFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";

interface BooleanFieldProps {
  field: BooleanFieldDefinition;
  value: boolean;
  onChange: (value: boolean) => void;
}

export default function BooleanField({
  field,
  value,
  onChange,
}: BooleanFieldProps) {
  const [error, setError] = useState<string | undefined>(undefined);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    onChange(event.target.checked);
    const result = validateField(field, event.target.checked);
    setError(result.error);
  }

  return (
    <div>
      <label htmlFor={field.name}>
        <input
          id={field.name}
          type="checkbox"
          checked={value}
          required={field.required}
          aria-invalid={error ? "true" : undefined}
          onChange={handleChange}
        />

        {" "}{field.label}
        {field.required && " *"}
      </label>
      {error && (
        <span style={{ color: "#b91c1c", fontSize: "13.5px", fontWeight: 600, marginTop: "4px", display: "block" }}>
          {error}
        </span>
      )}
    </div>
  );
}
