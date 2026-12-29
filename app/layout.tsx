import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auth System",
  description: "Sistema de login e registo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className="bg-gray-50">{children}</body>
    </html>
  );
}
