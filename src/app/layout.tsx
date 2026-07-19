import type { Metadata } from "next";
import { Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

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
  title: "Elion Studio — Design & Tecnologia com Identidade",
  description:
    "Não fazemos sites. Criamos identidades digitais. Software que respira a história da sua empresa — design, automação e IA com alma humana.",
  openGraph: {
    title: "Elion Studio — Design & Tecnologia com Identidade",
    description: "Software feito com alma. Para empresas com história.",
    url: "https://website-five-eta-uhuvfiu3gp.vercel.app",
    siteName: "Elion Studio",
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
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
