import React from "react";
import { BlackGalleryProvider } from "@/features/black-gallery/BlackGalleryContext";

export default function BlackGallerySectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <BlackGalleryProvider>{children}</BlackGalleryProvider>;
}
