import type { BooleanFieldDefinition } from "../types/FieldDefinitions";

interface BooleanFieldProps {
  field: BooleanFieldDefinition;
  value: boolean;
  onChange: (value: boolean) => void;
}

export default function BooleanField({
  field,
  value,
  onChange,
}: BooleanFieldProps) {
  return (
    <div>
      <label htmlFor={field.name}>
        <input
          id={field.name}
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
        />

        {" "}{field.label}
      </label>
    </div>
  );
}
