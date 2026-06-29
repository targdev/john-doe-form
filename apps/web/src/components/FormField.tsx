import type { FieldErrors } from "../types/customer";

type FormFieldProps = {
  label: string;
  fieldName: string;
  fieldErrors: FieldErrors;
  children: React.ReactNode;
};

function FormField({
  label,
  fieldName,
  fieldErrors,
  children,
}: FormFieldProps) {
  const fieldErrorMessages = fieldErrors[fieldName] ?? [];
  const hasError = fieldErrorMessages.length > 0;

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label
        htmlFor={fieldName}
        style={{
          display: "block",
          marginBottom: "0.375rem",
          fontSize: "0.875rem",
          fontWeight: 500,
          color: hasError ? "#f87171" : "#aaaaaa",
        }}
      >
        {label}
      </label>

      {children}

      {hasError && (
        <span
          role="alert"
          style={{
            display: "block",
            marginTop: "0.375rem",
            fontSize: "0.8125rem",
            color: "#f87171",
          }}
        >
          {fieldErrorMessages[0]}
        </span>
      )}
    </div>
  );
}

export default FormField;
