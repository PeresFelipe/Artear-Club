import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AvisoDemonstracao } from "@/components/aviso-demonstracao";
import { DemonstracaoProvider } from "@/demo/contexto";

export const metadata: Metadata = {
  title: "Artear Club — experiências para criar e sentir",
  description:
    "Encontros criativos, oficinas e experiências para fazer algo bonito com as próprias mãos.",
  applicationName: "Artear Club",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f1e9",
};

type LayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="pt-BR">
      <body><AvisoDemonstracao /><DemonstracaoProvider>{children}</DemonstracaoProvider></body>
    </html>
  );
}
