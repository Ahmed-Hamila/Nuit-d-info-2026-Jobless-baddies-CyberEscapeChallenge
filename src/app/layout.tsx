import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BlackGalleryProvider } from "@/features/black-gallery/BlackGalleryContext";

export const metadata: Metadata = {
  title: "The Black Gallery — Cyber Escape Challenge | Musée des Possibles",
  description:
    "Clandestine recruitment investigation integrated into Musée des Possibles (Nuit de l'Info 2026).",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07080c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BlackGalleryProvider>{children}</BlackGalleryProvider>
      </body>
    </html>
  );
}
