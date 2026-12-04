"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  RotateCcw,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { ClearanceShell } from "@/features/black-gallery/components/ClearanceShell";
import { TypewriterText } from "@/features/black-gallery/components/TypewriterText";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";

export default function WelcomeToTheCollectionPage() {
  const router = useRouter();
  const { resetProgress } = useBlackGallery();

  const handleReplay = () => {
    resetProgress();
    router.push("/black-gallery");
  };

  return (
    <ClearanceShell requiredStage={4} activeTab="welcome">
      <div className="max-w-3xl mx-auto py-4 sm:py-8 space-y-8">
        <section
          className={`${styles.dossierCard} p-8 sm:p-12 text-center space-y-7 border-[#ebc864]/50 shadow-[0_0_60px_rgba(212,175,55,0.16)]`}
        >
          <div className="w-16 h-16 mx-auto rounded-full border-2 border-[#4ec994]/70 bg-[#4ec994]/12 flex items-center justify-center shadow-[0_0_32px_rgba(78,201,148,0.28)]">
            <Award className="w-8 h-8 text-[#4ec994]" />
          </div>

          <div className="space-y-2">
            <div
              className={`${styles.monoText} inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#4ec994]/45 bg-[#4ec994]/10 text-xs font-bold tracking-[0.24em] text-[#7be8b9]`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ACCESS GRANTED</span>
            </div>

            <h1
              className={`${styles.serifTitle} text-3xl sm:text-5xl text-[#f7f3e8] pt-2`}
            >
              Welcome to the collection.
            </h1>
          </div>

          {/* Official Acceptance Message from Section 5 of Design Document */}
          <div className="max-w-xl mx-auto space-y-4 text-base sm:text-lg text-[#d9d4c7] font-serif leading-relaxed border-y border-white/10 py-6">
            <TypewriterText
              text="Your resourcefulness has not gone unnoticed."
              speedMs={18}
              className="text-[#f4ebd4]"
            />
            <p>
              We have little interest in what you already know. We are interested in
              what you can discover.
            </p>
            <p>You have demonstrated the qualities we seek.</p>
            <p className="text-[#ebc864] font-semibold pt-1">
              Welcome to the collection.
            </p>
          </div>

          {/* Completed Disciplines Summary */}
          <div className="grid sm:grid-cols-3 gap-3 text-left">
            {[
              {
                stage: "Stage I",
                title: "The First Impression",
                discipline: "Cryptography",
              },
              {
                stage: "Stage II",
                title: "Nothing Is Hidden",
                discipline: "Web Security",
              },
              {
                stage: "Stage III",
                title: "The Stolen Collection",
                discipline: "Digital Forensics",
              },
            ].map((item) => (
              <div
                key={item.stage}
                className="p-3.5 rounded-lg bg-white/[0.03] border border-[#4ec994]/30 space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={`${styles.monoText} text-[#ebc864]`}>
                    {item.stage}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4ec994]" />
                </div>
                <div className="text-sm font-medium text-[#f2efe9]">{item.title}</div>
                <div className={`${styles.monoText} text-[10px] text-[#8f96a3] uppercase`}>
                  {item.discipline}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation & Replay Actions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/black-gallery/stage-3"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#d4af37]/45 bg-[#d4af37]/12 hover:bg-[#d4af37]/22 text-xs font-medium text-[#ebc864] transition-colors"
            >
              <ScanSearch className="w-3.5 h-3.5" />
              <span>Browse Private Collection</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.04] hover:border-white/30 text-xs font-medium text-[#d7dbe3] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Musée des Possibles</span>
            </Link>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-transparent hover:border-[#f46d6d]/50 hover:text-[#ffb4b4] text-xs text-[#9aa0ad] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress for Next Player</span>
            </button>
          </div>
        </section>

        <div className="flex items-center justify-center gap-2 text-xs text-[#7c8391]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Operative Clearance Level III Verified · Dossier Sealed</span>
        </div>
      </div>
    </ClearanceShell>
  );
}
