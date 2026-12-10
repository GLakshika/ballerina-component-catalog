import { useState } from "react";
import type { FloatFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";

interface FloatFieldProps {
  field: FloatFieldDefinition;
  value: number;
  onChange: (value: number) => void;
}

export default function FloatField({
  field,
  value,
  onChange,
}: FloatFieldProps) {
  const [error, setError] = useState<string | undefined>(undefined);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value;

    if (inputValue === "") {
      return;
    }

    const numberValue = Number(inputValue);

    if (Number.isFinite(numberValue)) {
      onChange(numberValue);
      const result = validateField(field, numberValue);
      setError(result.error);
    }
  }

  return (
    <div>
      <label htmlFor={field.name}>
        {field.label}
        {field.required && " *"}
      </label>

      <input
        id={field.name}
        type="number"
        step="any"
        min={field.min}
        max={field.max}
        value={value}
        required={field.required}
        aria-invalid={error ? "true" : undefined}
        onChange={handleChange}
      />
      {error && (
        <span style={{ color: "#b91c1c", fontSize: "13.5px", fontWeight: 600, marginTop: "4px", display: "block" }}>
          {error}
        </span>
      )}
    </div>
  );
}
