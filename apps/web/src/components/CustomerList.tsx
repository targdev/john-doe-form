import { useEffect, useState } from "react";
import type { Customer } from "../types/customer";
import customerService from "../services/api";

const RAINBOW_COLOR_MAP: Record<string, { label: string; hex: string }> = {
  vermelho: { label: "Vermelho", hex: "#EF4444" },
  laranja: { label: "Laranja", hex: "#F97316" },
  amarelo: { label: "Amarelo", hex: "#EAB308" },
  verde: { label: "Verde", hex: "#22C55E" },
  azul: { label: "Azul", hex: "#3B82F6" },
  anil: { label: "Anil", hex: "#6366F1" },
  violeta: { label: "Violeta", hex: "#A855F7" },
};

function CustomerList() {
  const [customerList, setCustomerList] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );

  useEffect(() => {
    async function fetchCustomers() {
      const apiResponse = await customerService.list();

      if (!apiResponse.success || !apiResponse.customers) {
        setErrorMessage("Erro ao carregar clientes");
        setIsLoading(false);
        return;
      }

      setCustomerList(apiResponse.customers);
      setIsLoading(false);
    }

    fetchCustomers();
  }, []);

  if (isLoading) {
    return <p style={feedbackStyle}>Carregando clientes...</p>;
  }

  if (errorMessage) {
    return <p style={{ ...feedbackStyle, color: "#f87171" }}>{errorMessage}</p>;
  }

  if (customerList.length === 0) {
    return <p style={feedbackStyle}>Nenhum cliente cadastrado ainda.</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <div style={listHeaderStyle}>
        <h2 style={listTitleStyle}>Clientes Cadastrados</h2>
        <span style={listCountStyle}>
          {customerList.length} cliente{customerList.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div style={gridStyle}>
        {customerList.map((customer) => {
          const colorInfo = RAINBOW_COLOR_MAP[customer.favoriteColor];
          return (
            <button
              key={customer.id}
              onClick={() => setSelectedCustomer(customer)}
              style={cardStyle}
            >
              <div style={cardHeaderStyle}>
                <div style={avatarStyle}>
                  {customer.fullName.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={cardNameStyle}>{customer.fullName}</div>
                  <div style={cardEmailStyle}>{customer.email}</div>
                </div>
              </div>

              <div style={cardFooterStyle}>
                <div style={colorBadgeStyle}>
                  <span
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: colorInfo?.hex || "#666",
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <span>{colorInfo?.label || customer.favoriteColor}</span>
                </div>
                <span style={cpfBadgeStyle}>{customer.cpf}</span>
              </div>

              {customer.observations && (
                <div style={cardObservationsStyle}>
                  {customer.observations.length > 80
                    ? customer.observations.substring(0, 80) + "..."
                    : customer.observations}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedCustomer && (
        <div style={overlayStyle} onClick={() => setSelectedCustomer(null)}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <div style={modalHeaderStyle}>
              <div style={modalAvatarStyle}>
                {selectedCustomer.fullName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={modalNameStyle}>{selectedCustomer.fullName}</div>
                <div style={modalEmailStyle}>{selectedCustomer.email}</div>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                style={closeButtonStyle}
              >
                ✕
              </button>
            </div>

            <div style={modalBodyStyle}>
              <div style={modalFieldStyle}>
                <span style={modalLabelStyle}>CPF</span>
                <span style={modalValueStyle}>{selectedCustomer.cpf}</span>
              </div>

              <div style={modalFieldStyle}>
                <span style={modalLabelStyle}>Cor preferida</span>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      backgroundColor:
                        RAINBOW_COLOR_MAP[selectedCustomer.favoriteColor]
                          ?.hex || "#666",
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <span style={modalValueStyle}>
                    {RAINBOW_COLOR_MAP[selectedCustomer.favoriteColor]?.label ||
                      selectedCustomer.favoriteColor}
                  </span>
                </div>
              </div>

              {selectedCustomer.observations && (
                <div style={modalFieldStyle}>
                  <span style={modalLabelStyle}>Observações</span>
                  <div
                    style={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                      borderRadius: "8px",
                      padding: "0.75rem",
                      fontSize: "0.9375rem",
                      color: "#dddddd",
                      whiteSpace: "pre-wrap",
                      lineHeight: 1.6,
                      wordBreak: "break-word",
                      maxHeight: "150px",
                      overflowY: "auto",
                    }}
                  >
                    {selectedCustomer.observations}
                  </div>
                </div>
              )}

              <div style={modalFieldStyle}>
                <span style={modalLabelStyle}>Cadastrado em</span>
                <span style={modalValueStyle}>
                  {new Date(selectedCustomer.createdAt).toLocaleDateString(
                    "pt-BR",
                    {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const feedbackStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#666666",
  fontSize: "0.9375rem",
};

const listHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "1.5rem",
};

const listTitleStyle: React.CSSProperties = {
  fontSize: "1.125rem",
  fontWeight: 600,
  color: "#ffffff",
  margin: 0,
};

const listCountStyle: React.CSSProperties = {
  fontSize: "0.8125rem",
  color: "#666666",
  backgroundColor: "#1a1a1a",
  padding: "4px 10px",
  borderRadius: "99px",
  border: "1px solid #222222",
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: "12px",
};

const cardStyle: React.CSSProperties = {
  backgroundColor: "#111111",
  border: "1px solid #222222",
  borderRadius: "12px",
  padding: "1.25rem",
  cursor: "pointer",
  textAlign: "left",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  transition: "border-color 0.15s",
};

const cardHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const avatarStyle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  backgroundColor: "#E91E8C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1rem",
  fontWeight: 600,
  color: "#ffffff",
  flexShrink: 0,
};

const cardNameStyle: React.CSSProperties = {
  fontSize: "0.9375rem",
  fontWeight: 500,
  color: "#ffffff",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const cardEmailStyle: React.CSSProperties = {
  fontSize: "0.8125rem",
  color: "#666666",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const cardFooterStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "8px",
};

const colorBadgeStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "0.8125rem",
  color: "#aaaaaa",
};

const cpfBadgeStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  color: "#555555",
  fontFamily: "monospace",
};

const cardObservationsStyle: React.CSSProperties = {
  fontSize: "0.8125rem",
  color: "#666666",
  lineHeight: 1.5,
  borderTop: "1px solid #1a1a1a",
  paddingTop: "10px",
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.7)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 200,
  padding: "1rem",
};

const modalStyle: React.CSSProperties = {
  backgroundColor: "#111111",
  border: "1px solid #222222",
  borderRadius: "16px",
  width: "100%",
  maxWidth: "480px",
  maxHeight: "80vh",
  overflowY: "auto",
};

const modalHeaderStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "1.25rem 1.5rem",
  borderBottom: "1px solid #1a1a1a",
  position: "sticky",
  top: 0,
  backgroundColor: "#111111",
};

const modalAvatarStyle: React.CSSProperties = {
  width: "44px",
  height: "44px",
  borderRadius: "50%",
  backgroundColor: "#E91E8C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.125rem",
  fontWeight: 600,
  color: "#ffffff",
  flexShrink: 0,
};

const modalNameStyle: React.CSSProperties = {
  fontSize: "1rem",
  fontWeight: 600,
  color: "#ffffff",
};

const modalEmailStyle: React.CSSProperties = {
  fontSize: "0.875rem",
  color: "#666666",
};

const closeButtonStyle: React.CSSProperties = {
  marginLeft: "auto",
  background: "none",
  border: "none",
  color: "#666666",
  fontSize: "1rem",
  cursor: "pointer",
  padding: "4px 8px",
  borderRadius: "6px",
  flexShrink: 0,
};

const modalBodyStyle: React.CSSProperties = {
  padding: "1.25rem 1.5rem",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const modalFieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const modalLabelStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  fontWeight: 500,
  color: "#555555",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
};

const modalValueStyle: React.CSSProperties = {
  fontSize: "0.9375rem",
  color: "#dddddd",
  wordBreak: "break-word",
  overflowWrap: "break-word",
};

export default CustomerList;
