import type { StringFieldDefinition } from "../types/FieldDefinitions";

interface StringFieldProps {
  field: StringFieldDefinition;
  value: string;
  onChange: (value: string) => void;
}

export default function StringField({
  field,
  value,
  onChange,
}: StringFieldProps) {
  return (
    <div>
      <label htmlFor={field.name}>
        {field.label}
        {field.required && " *"}
      </label>

      <input
        id={field.name}
        type="text"
        value={value}
        required={field.required}
        onChange={(event) => onChange(event.target.value)}
        placeholder={`Enter ${field.label.toLowerCase()}`}
      />
    </div>
  );
}
