import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import { StructuredData } from "@/components/seo/structured-data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ELION Studio — Agência de Automação & IA com Alma Humana",
  description:
    "Criação de websites premium em Next.js 16, agentes de Inteligência Artificial para atendimento 24/7 no WhatsApp e automação n8n para empresas com história.",
  openGraph: {
    title: "ELION Studio — IA com Alma Humana",
    description: "Websites e automações construídos para marcas que recusam o genérico.",
    url: "https://website-five-eta-uhuvfiu3gp.vercel.app",
    siteName: "ELION Studio",
    locale: "pt_PT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${playfair.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col bg-ink text-cream">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
