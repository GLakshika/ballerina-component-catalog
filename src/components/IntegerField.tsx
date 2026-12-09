import type { IntegerFieldDefinition } from "../types/FieldDefinitions";

interface IntegerFieldProps {
  field: IntegerFieldDefinition;
  value: number;
  onChange: (value: number) => void;
}

export default function IntegerField({
  field,
  value,
  onChange,
}: IntegerFieldProps) {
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
        value={value}
        required={field.required}
        onChange={(event) => {
            const inputValue = event.target.value;

            if (inputValue === "") {
                return;
            }

            const numberValue = Number(inputValue);

            if (Number.isInteger(numberValue)) {
                onChange(numberValue);
            }
            }}
      />
    </div>
  );
}
