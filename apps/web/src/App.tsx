import { useState } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";

type ActiveTab = "form" | "list";

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("form");

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <div style={logoStyle}>
          <div style={logoMarkStyle}>
            <span style={logoMarkTextStyle}>JD</span>
          </div>
          <div>
            <div style={logoTitleStyle}>John Doe</div>
            <div style={logoSubtitleStyle}>Sistema de Cadastro</div>
          </div>
        </div>

        <nav style={navStyle}>
          <button
            onClick={() => setActiveTab("form")}
            style={activeTab === "form" ? activeTabStyle : tabStyle}
          >
            Novo cadastro
          </button>
          <button
            onClick={() => setActiveTab("list")}
            style={activeTab === "list" ? activeTabStyle : tabStyle}
          >
            Clientes
          </button>
        </nav>
      </header>

      <main style={mainStyle}>
        {activeTab === "form" && <CustomerForm />}
        {activeTab === "list" && <CustomerList />}
      </main>

      <footer style={footerStyle}>
        <span style={footerTextStyle}>
          Powered by{" "}
          <strong style={{ color: "#ffffff" }}>Tarcisio Guimarães</strong> with{" "}
          <strong style={{ color: "#E91E8C" }}>Etag</strong>
        </span>
      </footer>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  minHeight: "100vh",
  backgroundColor: "#0a0a0a",
  display: "flex",
  flexDirection: "column",
};

const headerStyle: React.CSSProperties = {
  backgroundColor: "#111111",
  borderBottom: "1px solid #222222",
  padding: "1rem 2rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const logoStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const logoMarkStyle: React.CSSProperties = {
  width: "36px",
  height: "36px",
  borderRadius: "8px",
  backgroundColor: "#E91E8C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const logoMarkTextStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 700,
  color: "#ffffff",
  letterSpacing: "0.05em",
};

const logoTitleStyle: React.CSSProperties = {
  fontSize: "0.9375rem",
  fontWeight: 600,
  color: "#ffffff",
  lineHeight: 1.2,
};

const logoSubtitleStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  color: "#666666",
  lineHeight: 1.2,
};

const navStyle: React.CSSProperties = {
  display: "flex",
  gap: "4px",
  backgroundColor: "#1a1a1a",
  padding: "4px",
  borderRadius: "8px",
  border: "1px solid #222222",
};

const tabStyle: React.CSSProperties = {
  padding: "0.375rem 1rem",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "transparent",
  color: "#666666",
  fontSize: "0.875rem",
  cursor: "pointer",
  fontWeight: 400,
  transition: "all 0.15s",
};

const activeTabStyle: React.CSSProperties = {
  ...tabStyle,
  backgroundColor: "#E91E8C",
  color: "#ffffff",
  fontWeight: 500,
};

const mainStyle: React.CSSProperties = {
  padding: "2.5rem 2rem",
  flex: 1,
};

const footerStyle: React.CSSProperties = {
  padding: "1rem 2rem",
  borderTop: "1px solid #1a1a1a",
  backgroundColor: "#111111",
  textAlign: "center",
};

const footerTextStyle: React.CSSProperties = {
  fontSize: "0.8125rem",
  color: "#444444",
};

export default App;
