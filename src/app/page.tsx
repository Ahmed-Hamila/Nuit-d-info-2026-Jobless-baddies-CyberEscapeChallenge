"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Building2, Layers, Sparkles } from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { BlackGalleryTriggerButton } from "@/features/black-gallery/components/BlackGalleryTriggerButton";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";

const EPOCH_ROOMS = [
  {
    room: "Salle I",
    years: "2006 — 2016",
    title: "Révolution Mobile & Tactile",
  },
  {
    room: "Salle II",
    years: "2016 — 2026",
    title: "Cloud, Science & IA",
  },
  {
    room: "Salle III",
    years: "2026 — 2036",
    title: "Transition Énergie & Villes",
  },
  {
    room: "Salle IV",
    years: "2036 — 2046",
    title: "Régénération & Horizon 2046",
  },
] as const;

export default function MuseumIntegrationHostPage() {
  const { state } = useBlackGallery();

  return (
    <div className={styles.shell}>
      {/* Simulated Musée des Possibles Top Navbar with the subtle Black Gallery Button */}
      <header className="border-b border-white/10 bg-[#090c13]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/15 flex items-center justify-center text-[#f2efe9]">
              <Building2 className="w-4 h-4 text-[#ebc864]" />
            </span>
            <div>
              <div className="text-sm font-semibold tracking-wide text-[#f4f1ea]">
                Musée des Possibles{" "}
                <span className={`${styles.monoText} text-xs text-white/45`}>
                  2006 — 2046
                </span>
              </div>
              <div className="text-[11px] text-[#8f96a3]">
                Nuit de l&apos;Info 2026 · Integration Preview Host
              </div>
            </div>
          </div>

          {/* Embedded Black Gallery Recruitment Button (exact component to drop into main app) */}
          <div className="flex items-center gap-3">
            <BlackGalleryTriggerButton />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Museum Lobby Context + Subtle Invitation Spotlight */}
        <section className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div
              className={`${styles.monoText} inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 bg-white/[0.03] text-xs text-[#b5bcc9]`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#ebc864]" />
              <span>FUTURISTIC ONLINE ART GALLERY · ENTRY POINT PREVIEW</span>
            </div>

            <h1
              className={`${styles.serifTitle} text-3xl sm:text-5xl text-[#f7f3e8] leading-tight`}
            >
              An Unmarked Door Inside the Museum.
            </h1>

            <p className="text-base text-[#b1b8c5] leading-relaxed">
              In the main{" "}
              <strong className="text-[#f2efe9]">Musée des Possibles</strong>{" "}
              application, visitors explore four decades of technological and cultural
              milestones. Hidden in plain sight within the museum interface is a subtle
              recruitment invitation placed by{" "}
              <span className="text-[#ebc864]">The Black Gallery</span>.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <BlackGalleryTriggerButton label="Enter The Black Gallery" />

              <Link
                href="/black-gallery"
                className="inline-flex items-center gap-1.5 text-xs text-[#9aa0ad] hover:text-[#ebc864] transition-colors"
              >
                <span>
                  {state.unlockedStage > 1
                    ? `Current progress: Stage ${Math.min(state.unlockedStage, 3)} / 3`
                    : "Start fresh recruitment evaluation"}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Simulated 4 Epoch Rooms Preview */}
          <div className={`lg:col-span-5 ${styles.dossierCard} p-6 space-y-4`}>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span
                className={`${styles.monoText} text-xs uppercase tracking-wider text-[#d4af37]`}
              >
                Main Museum Wings
              </span>
              <span className={`${styles.monoText} text-[11px] text-white/40`}>
                4 EPOCHS
              </span>
            </div>

            <div className="space-y-2.5">
              {EPOCH_ROOMS.map((epoch) => (
                <div
                  key={epoch.room}
                  className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.08] flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-medium text-[#ece8de]">
                      {epoch.room} · {epoch.title}
                    </div>
                    <div className={`${styles.monoText} text-[11px] text-[#888f9e]`}>
                      {epoch.years}
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#ebc864]/50" />
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-[#9aa0ad]">
              <span>Clandestine Invitation Link:</span>
              <BlackGalleryTriggerButton label="Private Collection" />
            </div>
          </div>
        </section>

        {/* Monorepo Integration Guide Card for Teammates */}
        <section className={`${styles.dossierCard} p-6 sm:p-8 space-y-4`}>
          <div className="flex items-center gap-2 text-[#ebc864]">
            <Layers className="w-4 h-4" />
            <h2
              className={`${styles.monoText} text-xs uppercase tracking-[0.18em]`}
            >
              Drop-In Integration Guide (`apps/web`)
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-xs text-[#aeb5c2] leading-relaxed">
            <div className="p-4 rounded-lg bg-black/35 border border-white/10 space-y-1.5">
              <div className={`${styles.monoText} text-[#ebc864] font-semibold`}>
                1. Copy Feature & Routes
              </div>
              <p>
                Copy <code className="text-white">src/features/black-gallery</code> into{" "}
                <code className="text-white">apps/web/features/black-gallery</code> and{" "}
                <code className="text-white">src/app/black-gallery</code> into{" "}
                <code className="text-white">apps/web/app/black-gallery</code>.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-black/35 border border-white/10 space-y-1.5">
              <div className={`${styles.monoText} text-[#ebc864] font-semibold`}>
                2. Scoped Layout Provider
              </div>
              <p>
                Wrap <code className="text-white">app/black-gallery/layout.tsx</code>{" "}
                with <code className="text-white">&lt;BlackGalleryProvider&gt;</code> so
                main museum routes stay completely untouched.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-black/35 border border-white/10 space-y-1.5">
              <div className={`${styles.monoText} text-[#ebc864] font-semibold`}>
                3. Place the Trigger Button
              </div>
              <p>
                Render{" "}
                <code className="text-white">&lt;BlackGalleryTriggerButton /&gt;</code>{" "}
                anywhere in <code className="text-white">navbar.tsx</code> or{" "}
                <code className="text-white">Museum3D.tsx</code>.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
