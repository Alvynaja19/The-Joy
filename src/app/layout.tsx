import type { Metadata, Viewport } from "next";
import site from "../landing/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: site.pages?.[0]?.title ?? site.name,
  description: site.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased min-h-screen bg-[#FAF7FF] text-[#241734]">
        {children}
      </body>
    </html>
  );
}
