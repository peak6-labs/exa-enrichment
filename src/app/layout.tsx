import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exa Person Enrichment",
  description: "Enrich person profiles using Exa's People Search API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
