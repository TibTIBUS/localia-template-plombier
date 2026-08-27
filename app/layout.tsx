import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Plombier Pro — Démo commerciale",
  description:
    "Démonstration d’un site professionnel pour plombier, pensé pour être trouvé sur Google localement et générer des appels et demandes de devis.",
  keywords: [
    "site internet plombier",
    "plombier local",
    "référencement Google plombier",
    "dépannage plomberie",
  ],
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
