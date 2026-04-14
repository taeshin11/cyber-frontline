import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cyber Frontline — Geopolitical Cyber Attack Dashboard",
  description: "Track state-sponsored cyber attacks linked to armed conflicts worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col bg-zinc-900 text-zinc-100">{children}</body>
    </html>
  );
}
