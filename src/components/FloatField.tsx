import type { FloatFieldDefinition } from "../types/FieldDefinitions";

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
        value={value}
        required={field.required}
        onChange={(event) => {
          const inputValue = event.target.value;

          if (inputValue === "") {
            return;
          }

          const numberValue = Number(inputValue);

          if (Number.isFinite(numberValue)) {
            onChange(numberValue);
          }
        }}
      />
    </div>
  );
}
