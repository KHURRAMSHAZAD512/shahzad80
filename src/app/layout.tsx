import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "TechNova Startup",
  description: "Innovating the Future with Technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Inter, sans-serif",
          background: "#f4f7fa",
          color: "#2d3436",
        }}
      >
        {/* Navbar */}
        <header
          style={{
            background: "linear-gradient(90deg,#0984e3,#6c5ce7)",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
          }}
        >
          <nav
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "40px",
              fontWeight: "600",
              fontSize: "18px",
              color: "white",
            }}
          >
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/products">Products</Link>
            <Link href="/team">Team</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer
          style={{
            background: "#2d3436",
            color: "white",
            padding: "25px",
            textAlign: "center",
            marginTop: "60px",
          }}
        >
          🚀 TechNova Startup © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
