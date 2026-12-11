import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fortlink Fibra",
  description:
    "Internet em fibra óptica em Itanhaém - SP. Planos de 300 Mega a 1000 Mega + TV, instalação gratuita e suporte humanizado.",
  keywords: [
    "Fortlink",
    "internet fibra óptica",
    "provedor de internet",
    "Itanhaém",
    "internet Itanhaém",
  ],
  openGraph: {
    title: "Fortlink Fibra",
    description:
      "Internet em fibra óptica em Itanhaém - SP, com estabilidade real e suporte humanizado.",
    siteName: "Fortlink Fibra",
    locale: "pt_BR",
    type: "website",
  },

  applicationName: "Fortlink",

  manifest: "/manifest.webmanifest",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Fortlink",
  },

  icons: {
    icon: [
      { url: "/icone-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icone-192.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}

