"use client";

import React from "react";
import Link from "next/link";
import { KeyRound } from "lucide-react";
import styles from "../BlackGallery.module.css";

interface BlackGalleryTriggerButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

/**
 * Drop-in subtle invitation button to embed inside the main
 * Musée des Possibles (`apps/web`) navbar, footer, or 3D HUD dock.
 */
export function BlackGalleryTriggerButton({
  href = "/black-gallery",
  label = "Private Collection",
  className = "",
}: BlackGalleryTriggerButtonProps) {
  return (
    <Link
      href={href}
      className={`${styles.invitationButton} ${className}`.trim()}
      title="An unmarked invitation from The Black Gallery"
    >
      <KeyRound className="w-3.5 h-3.5 text-[#ebc864]" />
      <span>{label}</span>
    </Link>
  );
}
