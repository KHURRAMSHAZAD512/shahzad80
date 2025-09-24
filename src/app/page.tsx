export default function HomePage() {
  return (
    <section style={{ textAlign: "center", padding: "60px 20px" }}>
      <img
        src="/khurram.jpg"
        alt="Startup Banner"
        style={{
          width: "15%",
          maxHeight: "480px",
          objectFit: "cover",
          borderRadius: "15px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
        }}
      />
      <h1 style={{ fontSize: "48px", margin: "30px 0 15px", color: "#0984e3" }}>
        🚀 Welcome to TechNova
      </h1>
      <p
        style={{
          fontSize: "20px",
          maxWidth: "800px",
          margin: "0 auto",
          color: "#636e72",
        }}
      >
        We are a technology startup committed to delivering innovative
        solutions, smart products, and powerful tools that shape the future.
      </p>
    </section>
  );
}
