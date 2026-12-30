import type { Metadata } from "next";
import "./globals.css";
import { SITE_DESCRICAO, SITE_TITULO, SITE_URL } from "@/lib/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/contexts/AuthContext";
import AvisoPrivacidade from "@/components/AvisoPrivacidade";
import ContadorVisitas from "@/components/ContadorVisitas";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITULO,
  description: SITE_DESCRICAO,
  openGraph: {
    title: SITE_TITULO,
    description: SITE_DESCRICAO,
    siteName: "LinkLab",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
        <AvisoPrivacidade />
        <ContadorVisitas />
      </body>
    </html>
  );
}
