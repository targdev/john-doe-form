import { useState } from "react";
import type { FormFeedback, FieldErrors } from "../types/customer";
import customerService from "../services/api";
import FormField from "./FormField";
import FeedbackMessage from "./FeedbackMessage";
import { RAINBOW_COLORS } from "@john-doe/shared";

const INITIAL_FORM_STATE = {
  fullName: "",
  cpf: "",
  email: "",
  favoriteColor: "",
  observations: "",
};

const INITIAL_FEEDBACK_STATE: FormFeedback = {
  status: "idle",
  message: "",
};

const RAINBOW_COLOR_MAP: Record<string, { label: string; hex: string }> = {
  vermelho: { label: "Vermelho", hex: "#EF4444" },
  laranja: { label: "Laranja", hex: "#F97316" },
  amarelo: { label: "Amarelo", hex: "#EAB308" },
  verde: { label: "Verde", hex: "#22C55E" },
  azul: { label: "Azul", hex: "#3B82F6" },
  anil: { label: "Anil", hex: "#6366F1" },
  violeta: { label: "Violeta", hex: "#A855F7" },
};

function CustomerForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<FormFeedback>(
    INITIAL_FEEDBACK_STATE,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [colorDropdownOpen, setColorDropdownOpen] = useState(false);

  function handleFieldChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((previousFormData) => ({
      ...previousFormData,
      [name]: value,
    }));

    setFieldErrors((previousErrors) => ({
      ...previousErrors,
      [name]: [],
    }));

    setFeedback(INITIAL_FEEDBACK_STATE);
  }

  function handleCpfChange(event: React.ChangeEvent<HTMLInputElement>) {
    const onlyNumbers = event.target.value.replace(/\D/g, "");
    setFormData((previousFormData) => ({
      ...previousFormData,
      cpf: onlyNumbers,
    }));
    setFieldErrors((previousErrors) => ({
      ...previousErrors,
      cpf: [],
    }));
    setFeedback(INITIAL_FEEDBACK_STATE);
  }

  function handleColorSelect(color: string) {
    setFormData((previousFormData) => ({
      ...previousFormData,
      favoriteColor: color,
    }));
    setFieldErrors((previousErrors) => ({
      ...previousErrors,
      favoriteColor: [],
    }));
    setFeedback(INITIAL_FEEDBACK_STATE);
    setColorDropdownOpen(false);
  }

  async function handleFormSubmit(event: React.FormEvent) {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setFeedback(INITIAL_FEEDBACK_STATE);

    const apiResponse = await customerService.register(formData);

    if (!apiResponse.success) {
      if (typeof apiResponse.error === "object") {
        setFieldErrors(apiResponse.error as FieldErrors);
      } else {
        setFeedback({
          status: "error",
          message: apiResponse.error || "Erro ao realizar cadastro",
        });
      }
      setIsSubmitting(false);
      return;
    }

    setFeedback({
      status: "success",
      message: "Cadastro realizado com sucesso!",
    });
    setFormData(INITIAL_FORM_STATE);
    setIsSubmitting(false);
  }

  const selectedColor = formData.favoriteColor
    ? RAINBOW_COLOR_MAP[formData.favoriteColor]
    : null;

  return (
    <form onSubmit={handleFormSubmit} style={formStyle}>
      <div style={formHeaderStyle}>
        <h2 style={formTitleStyle}>Novo cadastro</h2>
        <p style={formSubtitleStyle}>Preencha os dados do cliente abaixo</p>
      </div>

      <FeedbackMessage feedback={feedback} />

      <FormField
        label="Nome completo"
        fieldName="fullName"
        fieldErrors={fieldErrors}
      >
        <input
          id="fullName"
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleFieldChange}
          placeholder="Digite o nome completo"
          style={inputStyle}
        />
      </FormField>

      <FormField label="CPF" fieldName="cpf" fieldErrors={fieldErrors}>
        <input
          id="cpf"
          name="cpf"
          type="text"
          value={formData.cpf}
          onChange={handleCpfChange}
          placeholder="Somente números, 11 dígitos"
          maxLength={11}
          inputMode="numeric"
          style={inputStyle}
        />
      </FormField>

      <FormField label="E-mail" fieldName="email" fieldErrors={fieldErrors}>
        <input
          id="email"
          name="email"
          type="text"
          value={formData.email}
          onChange={handleFieldChange}
          placeholder="exemplo@email.com"
          style={inputStyle}
        />
      </FormField>

      <FormField
        label="Cor preferida"
        fieldName="favoriteColor"
        fieldErrors={fieldErrors}
      >
        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setColorDropdownOpen(!colorDropdownOpen)}
            style={{
              ...inputStyle,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              cursor: "pointer",
              backgroundColor: "#ffffff",
              textAlign: "left",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {selectedColor ? (
                <>
                  <span
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      backgroundColor: selectedColor.hex,
                      display: "inline-block",
                      border: "2px solid rgba(0,0,0,0.1)",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ color: "#111827" }}>
                    {selectedColor.label}
                  </span>
                </>
              ) : (
                <span style={{ color: "#9ca3af" }}>Selecione uma cor</span>
              )}
            </div>
            <span style={{ color: "#6b7280", fontSize: "12px" }}>
              {colorDropdownOpen ? "▲" : "▼"}
            </span>
          </button>

          {colorDropdownOpen && (
            <div style={dropdownStyle}>
              {RAINBOW_COLORS.map((rainbowColor) => {
                const colorInfo = RAINBOW_COLOR_MAP[rainbowColor];
                const isSelected = formData.favoriteColor === rainbowColor;
                return (
                  <button
                    key={rainbowColor}
                    type="button"
                    onClick={() => handleColorSelect(rainbowColor)}
                    style={{
                      ...dropdownItemStyle,
                      backgroundColor: isSelected ? "#f3f4f6" : "#ffffff",
                    }}
                  >
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        backgroundColor: colorInfo.hex,
                        display: "inline-block",
                        border: "2px solid rgba(0,0,0,0.1)",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        color: "#111827",
                        fontWeight: isSelected ? 500 : 400,
                      }}
                    >
                      {colorInfo.label}
                    </span>
                    {isSelected && (
                      <span style={{ marginLeft: "auto", color: "#2563eb" }}>
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </FormField>

      <FormField
        label="Observações"
        fieldName="observations"
        fieldErrors={fieldErrors}
      >
        <div style={{ position: "relative" }}>
          <textarea
            id="observations"
            name="observations"
            value={formData.observations}
            onChange={handleFieldChange}
            placeholder="Informações adicionais sobre o cliente"
            rows={3}
            maxLength={500}
            style={{ ...inputStyle, resize: "none", paddingBottom: "1.75rem" }}
          />
          <span
            style={{
              position: "absolute",
              bottom: "0.5rem",
              right: "0.75rem",
              fontSize: "0.75rem",
              color:
                formData.observations.length >= 450 ? "#f87171" : "#666666",
            }}
          >
            {formData.observations.length}/500
          </span>
        </div>
      </FormField>

      <button
        type="submit"
        disabled={isSubmitting}
        style={{
          ...buttonStyle,
          opacity: isSubmitting ? 0.7 : 1,
          cursor: isSubmitting ? "not-allowed" : "pointer",
        }}
      >
        {isSubmitting ? "Cadastrando..." : "Cadastrar cliente"}
      </button>
    </form>
  );
}

const formStyle: React.CSSProperties = {
  maxWidth: "520px",
  margin: "0 auto",
  backgroundColor: "#111111",
  borderRadius: "12px",
  padding: "2rem",
  border: "1px solid #222222",
};

const formHeaderStyle: React.CSSProperties = {
  marginBottom: "1.5rem",
  paddingBottom: "1rem",
  borderBottom: "1px solid #1a1a1a",
};

const formTitleStyle: React.CSSProperties = {
  fontSize: "1.125rem",
  fontWeight: 600,
  color: "#ffffff",
  margin: "0 0 4px",
};

const formSubtitleStyle: React.CSSProperties = {
  fontSize: "0.875rem",
  color: "#666666",
  margin: 0,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.625rem 0.75rem",
  borderRadius: "8px",
  border: "1px solid #2a2a2a",
  fontSize: "0.9375rem",
  color: "#ffffff",
  backgroundColor: "#1a1a1a",
  boxSizing: "border-box",
  outline: "none",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  borderRadius: "8px",
  border: "none",
  backgroundColor: "#E91E8C",
  color: "#ffffff",
  fontSize: "0.9375rem",
  fontWeight: 600,
  cursor: "pointer",
  marginTop: "0.5rem",
  letterSpacing: "0.01em",
};

const dropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "calc(100% + 4px)",
  left: 0,
  right: 0,
  backgroundColor: "#1a1a1a",
  border: "1px solid #2a2a2a",
  borderRadius: "8px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  zIndex: 10,
  overflow: "hidden",
};

const dropdownItemStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.625rem 0.75rem",
  border: "none",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  fontSize: "0.9375rem",
  color: "#ffffff",
  transition: "background-color 0.1s",
};

export default CustomerForm;
