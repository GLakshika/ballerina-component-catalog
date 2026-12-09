import type { EnumFieldDefinition } from "../types/FieldDefinitions";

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
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Select {field.label}</option>

        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
