import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Controle Empresarial com IA — Proposta Comercial",
  description: "Proposta de coprodução para sistema de controle empresarial com inteligência artificial. Dojo Educacional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
