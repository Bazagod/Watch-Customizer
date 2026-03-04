/**
 * @copyright © 2026 Bazagod. Tous droits réservés.
 * @author Bazagod
 * @project Chrono Studio
 */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Chrono Studio — Configurateur de Montres",
  description: "Configurez votre montre de luxe unique. Choisissez le bracelet, le cadran, le boîtier et la taille.",
  authors: [{ name: "Bazagod", url: "https://github.com/bazagod" }],
  creator: "Bazagod",
  publisher: "Bazagod",
  openGraph: {
    title: "Chrono Studio — Configurateur de Montres",
    description: "Créez votre montre unique avec notre configurateur de luxe.",
    siteName: "Chrono Studio by Bazagod",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <meta name="author" content="Bazagod" />
        <meta name="copyright" content="© 2026 Bazagod. Tous droits réservés." />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0a]`}>
        {children}
        {/* Watermark invisible - Signature Bazagod */}
        <div
          aria-hidden="true"
          style={{ position: "fixed", bottom: 0, left: 0, width: 0, height: 0, overflow: "hidden", opacity: 0, pointerEvents: "none" }}
          data-author="Bazagod"
          data-project="Chrono Studio"
          data-copyright="© 2026 Bazagod. Tous droits réservés."
        />
      </body>
    </html>
  );
}
