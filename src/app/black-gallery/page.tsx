"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileKey2,
  Lock,
  ScanSearch,
  Shield,
} from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { ClearanceShell } from "@/features/black-gallery/components/ClearanceShell";
import { TypewriterText } from "@/features/black-gallery/components/TypewriterText";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";

export default function BlackGalleryBriefingPage() {
  const { state } = useBlackGallery();

  const currentHref =
    state.unlockedStage >= 4
      ? "/black-gallery/welcome"
      : state.unlockedStage === 3
      ? "/black-gallery/stage-3"
      : state.unlockedStage === 2
      ? "/black-gallery/stage-2"
      : "/black-gallery/stage-1";

  const ctaLabel =
    state.unlockedStage >= 4
      ? "View Acceptance Dossier"
      : state.unlockedStage > 1
      ? `Resume Stage ${state.unlockedStage} Evaluation`
      : "Begin Stage I — The First Impression";

  const cards = [
    {
      stage: 1,
      title: "Stage I · The First Impression",
      discipline: "Cryptography",
      summary:
        "Break the double-sealed portal passphrase using the archivist's margin annotations in a historical treatise.",
      href: "/black-gallery/stage-1",
      icon: FileKey2,
    },
    {
      stage: 2,
      title: "Stage II · Nothing Is Hidden",
      discipline: "Web Security",
      summary:
        "Inspect what lies beneath the visible surface of the collector network to uncover six vault seals and retrieve the Gallery's memo.",
      href: "/black-gallery/stage-2",
      icon: Shield,
    },
    {
      stage: 3,
      title: "Stage III · The Stolen Collection",
      discipline: "Digital Forensics",
      summary:
        "Audit sixteen private collection case files and EXIF records to isolate the origin IP behind the Gallery's most valuable active operation.",
      href: "/black-gallery/stage-3",
      icon: ScanSearch,
    },
  ] as const;

  return (
    <ClearanceShell activeTab="briefing">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Hero Dossier */}
        <section className={`${styles.dossierCard} p-6 sm:p-10 space-y-6`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 text-[#ebc864] text-xs">
            <Compass className="w-3.5 h-3.5" />
            <span className={styles.monoText}>UNLISTED RECRUITMENT CHANNEL</span>
          </div>

          <div className="space-y-3">
            <h1
              className={`${styles.serifTitle} text-3xl sm:text-5xl font-semibold text-[#f7f3e8] leading-tight`}
            >
              Curiosity Cannot Be Forged.
            </h1>
            <TypewriterText
              text="Technical knowledge can be taught. Investigative instinct is much harder to teach. You found the unmarked door inside the museum—now prove you know how to look."
              className="text-base sm:text-lg text-[#c7cbd4] leading-relaxed"
              speedMs={14}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-2 text-sm text-[#a6acb8] border-t border-white/10">
            <p className="leading-relaxed">
              <strong className="text-[#f2efe9]">The Black Gallery</strong> does not
              conduct interviews or collect résumés. Instead, our outer infrastructure
              is deliberately left ajar for those observant enough to read between lines,
              layers, and records.
            </p>
            <p className="leading-relaxed">
              Three consecutive evaluations stand between an unverified visitor and our
              inner circle. Complete each stage in order to identify the{" "}
              <span className="text-[#ebc864]">
                origin IP address of our most productive operation
              </span>
              .
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={currentHref}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#d4af37] hover:bg-[#ebc864] text-[#090b10] font-semibold text-sm transition-all shadow-[0_0_28px_rgba(212,175,55,0.3)]"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <span className={`${styles.monoText} text-xs text-[#8f96a3]`}>
              Progress saved locally · Estimated time: 15–25 min
            </span>
          </div>
        </section>

        {/* Three Stages Overview */}
        <section className="grid md:grid-cols-3 gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            const unlocked = state.unlockedStage >= card.stage;
            const completed = state.unlockedStage > card.stage;

            const cardBody = (
              <div
                className={`${styles.dossierCard} h-full p-5 flex flex-col justify-between gap-4 transition-all ${
                  unlocked
                    ? "hover:border-[#ebc864]/60 hover:-translate-y-0.5"
                    : "opacity-55"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="p-2 rounded-lg bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#ebc864]">
                      <Icon className="w-4 h-4" />
                    </span>
                    {completed ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4ec994]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Cleared
                      </span>
                    ) : unlocked ? (
                      <span
                        className={`${styles.monoText} text-[11px] text-[#ebc864] uppercase`}
                      >
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-white/40">
                        <Lock className="w-3 h-3" />
                        Locked
                      </span>
                    )}
                  </div>

                  <div>
                    <div
                      className={`${styles.monoText} text-[11px] uppercase tracking-wider text-[#d4af37]/85`}
                    >
                      {card.discipline}
                    </div>
                    <h2 className={`${styles.serifTitle} text-lg text-[#f5f1e6] mt-0.5`}>
                      {card.title}
                    </h2>
                  </div>

                  <p className="text-xs text-[#9fa6b2] leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <div
                  className={`${styles.monoText} text-[11px] pt-3 border-t border-white/[0.07] flex items-center justify-between ${
                    unlocked ? "text-[#ebc864]" : "text-white/30"
                  }`}
                >
                  <span>{unlocked ? "Enter dossier" : "Awaiting prior clearance"}</span>
                  {unlocked && <ArrowRight className="w-3.5 h-3.5" />}
                </div>
              </div>
            );

            return unlocked ? (
              <Link key={card.stage} href={card.href} className="block h-full">
                {cardBody}
              </Link>
            ) : (
              <div key={card.stage} className="h-full">
                {cardBody}
              </div>
            );
          })}
        </section>
      </div>
    </ClearanceShell>
  );
}
