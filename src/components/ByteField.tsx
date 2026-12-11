import { useEffect, useState } from "react";
import type { ByteFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";
import FieldError from "./FieldError";

interface ByteFieldProps {
  field: ByteFieldDefinition;
  value: number;
  onChange: (value: number) => void;
}

export default function ByteField({
  field,
  value,
  onChange,
}: ByteFieldProps) {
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

    if (
      Number.isInteger(numberValue) &&
      numberValue >= 0 &&
      numberValue <= 255
    ) {
      onChange(numberValue);
    }

    const result = validateField(field, Number(inputValue));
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
        type="number"
        step="1"
        min="0"
        max="255"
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
