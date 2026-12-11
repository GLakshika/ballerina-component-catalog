interface ControlTextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  hint?: string;
}

export default function ControlTextField({
  id,
  label,
  value,
  onChange,
  multiline = false,
  hint,
}: ControlTextFieldProps) {
  const descriptionId = hint ? `${id}-hint` : undefined;

  return (
    <div className="control-config-field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          aria-describedby={descriptionId}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          spellCheck={false}
        />
      ) : (
        <input
          id={id}           
          type="text"
          value={value}
          aria-describedby={descriptionId}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
        />
      )}
      {hint && <span className="control-field-hint" id={descriptionId}>{hint}</span>}
    </div>
  );
}
