import type { DecimalFieldDefinition } from "../types/FieldDefinitions";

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
        onChange={(event) => {
          const inputValue = event.target.value;

          if (inputValue === "") {
            return;
          }

          if (/^-?\d*\.?\d*$/.test(inputValue)) {
            onChange(inputValue);
          }
        }}
      />
    </div>
  );
}
