import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Todo App",
  description: "Lista de tarefas com Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px",
          fontFamily: "Arial, sans-serif",
          lineHeight: 1.5
        }}>
          <header style={{ marginBottom: "20px" }}>
            <h1 style={{ textAlign: "center" }}>🚀 Meu Todo App</h1>
          </header>
          <main>{children}</main>
          <footer style={{ marginTop: "20px", textAlign: "center", fontSize: "14px", color: "#555" }}>
            Feito em Next.js 15
          </footer>
        </div>
      </body>
    </html>
  );
}
