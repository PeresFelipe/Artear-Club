import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/tokens.css";
import "./globals.css";
import { AvisoDemonstracao } from "@/components/aviso-demonstracao";
import { DemonstracaoProvider } from "@/demo/contexto";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Artear Club — conexão que vira arte",
  description:
    "Encontros criativos, oficinas e experiências para criar, sentir e fazer conexões reais com as próprias mãos.",
  applicationName: "Artear Club",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fff0f7",
};

type LayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <body>
        <AvisoDemonstracao />
        <DemonstracaoProvider>{children}</DemonstracaoProvider>
      </body>
    </html>
  );
}
