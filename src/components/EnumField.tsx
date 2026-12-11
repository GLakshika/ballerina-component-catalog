import { useState } from "react";
import type { EnumFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";
import FieldError from "./FieldError";

interface EnumFieldProps {
  field: EnumFieldDefinition;
  value: string;
  onChange: (value: string) => void;
}

export default function EnumField({
  field,
  value,
  onChange,
}: EnumFieldProps) {
  const [error, setError] = useState<string | undefined>(undefined);

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    onChange(event.target.value);
    const result = validateField(field, event.target.value);
    setError(result.error);
  }

  return (
    <div>
      <label htmlFor={field.name}>
        {field.label}
        {field.required && " *"}
      </label>

      <select
        id={field.name}
        value={value}
        required={field.required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${field.name}-error` : undefined}
        onChange={handleChange}
      >
        <option value="">Select {field.label}</option>

        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FieldError id={`${field.name}-error`} message={error} />
    </div>
  );
}
