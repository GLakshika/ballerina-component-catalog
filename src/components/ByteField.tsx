import { useState } from "react";
import type { ByteFieldDefinition } from "../types/FieldDefinitions";
import { validateField } from "../utils/validation";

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

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = event.target.value;

    if (inputValue === "") {
      return;
    }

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
