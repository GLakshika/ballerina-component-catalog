import type { ByteFieldDefinition } from "../types/FieldDefinitions";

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
        onChange={(event) => {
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
        }}
      />
    </div>
  );
}
