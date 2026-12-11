import { useState } from "react";
import type { DecimalFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";
import FieldError from "./FieldError";

interface DecimalFieldProps {
  field: DecimalFieldDefinition;
  value: string;
  onChange: (value: string) => void;
}

export default function DecimalField({
  field,
  value,
  onChange,
}: DecimalFieldProps) {
  const [error, setError] = useState<string | undefined>(undefined);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value;

    if (inputValue === "") {
      onChange("");
      setError(field.required ? `${field.label} is required` : undefined);
      return;
    }

    if (/^-?\d*\.?\d*$/.test(inputValue)) {
      onChange(inputValue);
      const result = validateField(field, inputValue);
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
        type="text"
        inputMode="decimal"
        value={value}
        required={field.required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${field.name}-error` : undefined}
        onChange={handleChange}
      />
      <FieldError id={`${field.name}-error`} message={error} />
    </div>
  );
}
