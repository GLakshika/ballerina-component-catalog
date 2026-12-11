import { useEffect, useState } from "react";
import type { FloatFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";
import FieldError from "./FieldError";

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
  const [draft, setDraft] = useState(String(value));

  useEffect(() => setDraft(String(value)), [value]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value;

    if (inputValue === "") {
      setDraft("");
      setError(field.required ? `${field.label} is required` : undefined);
      return;
    }

    setDraft(inputValue);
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
        value={draft}
        required={field.required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${field.name}-error` : undefined}
        onChange={handleChange}
      />
      <FieldError id={`${field.name}-error`} message={error} />
    </div>
  );
}
