export default function ProductsPage() {
  return (
    <section style={{ padding: "50px", textAlign: "center" }}>
      <h1 style={{ fontSize: "36px", color: "#00cec9", marginBottom: "25px" }}>
        🛠 Our Products
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        <div style={{ padding: "20px", background: "white", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          <h3 style={{ color: "#0984e3" }}>Project Manager Pro</h3>
          <p>Manage your projects and teams efficiently with our SaaS tool.</p>
        </div>
        <div style={{ padding: "20px", background: "white", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          <h3 style={{ color: "#6c5ce7" }}>AI Chat Assistant</h3>
          <p>Automate customer service with an advanced AI chatbot.</p>
        </div>
        <div style={{ padding: "20px", background: "white", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          <h3 style={{ color: "#00cec9" }}>E-Commerce Engine</h3>
          <p>Launch your online store with robust and scalable features.</p>
        </div>
      </div>
    </section>
  );
}
