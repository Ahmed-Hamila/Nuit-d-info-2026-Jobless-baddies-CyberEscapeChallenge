"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  EyeOff,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import styles from "../BlackGallery.module.css";
import { ClearanceStage, useBlackGallery } from "../BlackGalleryContext";

interface ClearanceShellProps {
  requiredStage?: ClearanceStage;
  activeTab?: "briefing" | "stage-1" | "stage-2" | "stage-3" | "welcome";
  children: React.ReactNode;
  footerSlot?: React.ReactNode;
  topCommentMarkup?: string;
}

const STAGES_META: Array<{
  stage: ClearanceStage;
  id: "stage-1" | "stage-2" | "stage-3";
  href: string;
  code: string;
  label: string;
  discipline: string;
}> = [
  {
    stage: 1,
    id: "stage-1",
    href: "/black-gallery/stage-1",
    code: "I",
    label: "The First Impression",
    discipline: "Cryptography",
  },
  {
    stage: 2,
    id: "stage-2",
    href: "/black-gallery/stage-2",
    code: "II",
    label: "Nothing Is Hidden",
    discipline: "Web Security",
  },
  {
    stage: 3,
    id: "stage-3",
    href: "/black-gallery/stage-3",
    code: "III",
    label: "The Stolen Collection",
    discipline: "Digital Forensics",
  },
];

export function ClearanceShell({
  requiredStage = 1,
  activeTab,
  children,
  footerSlot,
  topCommentMarkup,
}: ClearanceShellProps) {
  const router = useRouter();
  const {
    state,
    hydrated,
    toggleMute,
    toggleReducedMotion,
    resetProgress,
  } = useBlackGallery();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (state.unlockedStage < requiredStage) {
      const fallbackRoute =
        state.unlockedStage === 1
          ? "/black-gallery/stage-1"
          : state.unlockedStage === 2
          ? "/black-gallery/stage-2"
          : "/black-gallery/stage-3";
      router.replace(fallbackRoute);
    }
  }, [hydrated, requiredStage, router, state.unlockedStage]);

  const handleReset = () => {
    resetProgress();
    setConfirmReset(false);
    router.push("/black-gallery");
  };

  return (
    <div className={styles.shell}>
      {topCommentMarkup && (
        <div
          aria-hidden="true"
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: topCommentMarkup }}
        />
      )}
      <div className={styles.scanlineOverlay} aria-hidden="true" />

      <header className={styles.hudHeader}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Return to Main Museum */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#9aa0ad] hover:text-[#ebc864] transition-colors px-2.5 py-1.5 rounded-md border border-white/10 hover:border-[#d4af37]/40 bg-white/[0.02]"
              title="Return to Musée des Possibles"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Musée des Possibles</span>
            </Link>

            <Link href="/black-gallery" className="flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-lg border border-[#d4af37]/50 bg-[#d4af37]/10 flex items-center justify-center text-[#ebc864] font-serif font-bold text-sm shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                BG
              </span>
              <div>
                <div className="text-sm font-semibold tracking-wide text-[#f2efe9] group-hover:text-[#ebc864] transition-colors">
                  THE BLACK GALLERY
                </div>
                <div className={`${styles.monoText} text-[10px] uppercase tracking-[0.18em] text-[#d4af37]/80`}>
                  Recruitment Protocol
                </div>
              </div>
            </Link>
          </div>

          {/* Clearance Level Progress Bar */}
          <nav
            aria-label="Recruitment clearance stages"
            className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {STAGES_META.map((item) => {
              const isUnlocked = state.unlockedStage >= item.stage;
              const isCompleted = state.unlockedStage > item.stage;
              const isActive = activeTab === item.id;

              const badgeClasses = isActive
                ? "border-[#ebc864] bg-[#d4af37]/18 text-[#fff6db] shadow-[0_0_18px_rgba(212,175,55,0.2)]"
                : isUnlocked
                ? "border-[#d4af37]/30 bg-white/[0.03] text-[#d8d4c8] hover:border-[#d4af37]/60 hover:bg-[#d4af37]/10"
                : "border-white/10 bg-black/30 text-white/35 cursor-not-allowed";

              const inner = (
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all whitespace-nowrap ${badgeClasses}`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4ec994] shrink-0" />
                  ) : isUnlocked ? (
                    <span className={`${styles.monoText} text-[11px] font-bold text-[#ebc864]`}>
                      {item.code}
                    </span>
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-white/30 shrink-0" />
                  )}
                  <span className="font-medium">{item.label}</span>
                  <span className="hidden xl:inline text-[10px] uppercase tracking-wider opacity-60">
                    · {item.discipline}
                  </span>
                </span>
              );

              return isUnlocked ? (
                <Link key={item.id} href={item.href}>
                  {inner}
                </Link>
              ) : (
                <span
                  key={item.id}
                  aria-disabled="true"
                  title="Complete prior clearance stage to unlock"
                >
                  {inner}
                </span>
              );
            })}

            {state.unlockedStage >= 4 && (
              <Link
                href="/black-gallery/welcome"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs transition-all whitespace-nowrap ${
                  activeTab === "welcome"
                    ? "border-[#4ec994] bg-[#4ec994]/15 text-[#d7ffee]"
                    : "border-[#4ec994]/40 bg-[#4ec994]/10 text-[#8ce6be] hover:border-[#4ec994]"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="font-medium">Inducted</span>
              </Link>
            )}
          </nav>

          {/* Controls: Audio, Reduced Motion, Reset Progress */}
          <div className="order-2 lg:order-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              className="p-2 rounded-lg border border-white/10 bg-white/[0.03] text-[#c9cdd6] hover:text-[#ebc864] hover:border-[#d4af37]/40 transition-colors cursor-pointer"
              aria-label={state.muted ? "Unmute audio cues" : "Mute audio cues"}
              title={state.muted ? "Unmute audio cues" : "Mute audio cues"}
            >
              {state.muted ? (
                <VolumeX className="w-4 h-4 text-white/45" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#ebc864]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                state.reducedMotion
                  ? "border-[#d4af37]/60 bg-[#d4af37]/15 text-[#ebc864]"
                  : "border-white/10 bg-white/[0.03] text-[#c9cdd6] hover:text-[#ebc864] hover:border-[#d4af37]/40"
              }`}
              aria-pressed={state.reducedMotion}
              aria-label="Toggle reduced motion and instant text"
              title="Toggle reduced motion"
            >
              <EyeOff className="w-4 h-4" />
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-xs text-[#9aa0ad] hover:text-[#f46d6d] hover:border-[#f46d6d]/40 transition-colors cursor-pointer"
                title="Reset recruitment progress"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1 bg-[#241014] border border-[#e05252]/60 rounded-lg px-2 py-1">
                <span className="text-[11px] text-[#ffb4b4] mr-1">Reset all?</span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-2 py-0.5 rounded bg-[#e05252] text-white text-[11px] font-semibold hover:bg-[#c93e3e] cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-1.5 py-0.5 rounded text-[11px] text-white/70 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {!hydrated && requiredStage >= 4 ? (
          <div className="flex items-center justify-center py-24 text-sm text-[#9aa0ad]">
            <span className={styles.monoText}>VERIFYING CLEARANCE SESSION...</span>
          </div>
        ) : hydrated && state.unlockedStage < requiredStage ? (
          <div className="max-w-md mx-auto my-20 p-6 rounded-xl border border-[#e05252]/40 bg-[#180d10] text-center space-y-3">
            <ShieldAlert className="w-8 h-8 text-[#e05252] mx-auto" />
            <div className={`${styles.serifTitle} text-lg text-white`}>
              Insufficient Clearance
            </div>
            <p className="text-xs text-white/70">
              Redirecting you to your current active evaluation stage...
            </p>
          </div>
        ) : (
          children
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] bg-black/40 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#787f8d]">
          <div className={styles.monoText}>
            THE BLACK GALLERY // PRIVATE ARCHIVE INFRASTRUCTURE · NUIT DE L&apos;INFO 2026
          </div>
          {footerSlot ? (
            <div>{footerSlot}</div>
          ) : (
            <div className={styles.monoText}>
              CLEARANCE LEVEL {Math.min(state.unlockedStage, 3)} / 3
              {state.unlockedStage >= 4 ? " · ACCEPTED" : ""}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
