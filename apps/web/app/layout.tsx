import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Almoxarifado",
  description: "Controle de almoxarifado do Laboratório IDE.IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
