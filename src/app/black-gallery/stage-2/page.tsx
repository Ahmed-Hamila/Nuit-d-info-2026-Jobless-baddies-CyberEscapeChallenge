"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  HelpCircle,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Unlock,
} from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { ClearanceShell } from "@/features/black-gallery/components/ClearanceShell";
import { TypewriterText } from "@/features/black-gallery/components/TypewriterText";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";
import { verifyStage2Seal } from "@/features/black-gallery/crypto";
import { useClandestineAudio } from "@/features/black-gallery/useClandestineAudio";

const STAGE_2_HINTS: readonly string[] = [
  "Not everything on a page is meant to be seen.",
  "Interface elements have names too.",
  "The look of a page is defined somewhere other than its text.",
];

const PATRON_FRAME_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 96" fill="none">
      <rect x="4" y="4" width="72" height="88" rx="4" stroke="#d4af37" stroke-width="2.5" fill="#0c0f16"/>
      <rect x="12" y="12" width="56" height="72" rx="2" stroke="#8c7024" stroke-width="1.2" fill="#131824"/>
      <circle cx="40" cy="44" r="14" stroke="#ebc864" stroke-opacity="0.45" stroke-width="1.2"/>
      <path d="M22 72 L36 54 L47 65 L54 57 L60 72 Z" fill="#d4af37" fill-opacity="0.22"/>
    </svg>`
  );

const PATRON_FRAMES: ReadonlyArray<{
  roman: string;
  caption: string;
  alt: string;
  title: string;
}> = [
  {
    roman: "I",
    caption: "Venetian Circle",
    alt: "Patron Frame I — Venetian School Reserve",
    title: "Patron Frame I — Venetian School Reserve",
  },
  {
    roman: "II",
    caption: "Flemish Guild",
    alt: "Patron Frame II — Flemish Guild Reserve",
    title: "Patron Frame II — Flemish Guild Reserve",
  },
  {
    roman: "III",
    caption: "Roman Chiaroscuro",
    // Seal 5: hidden among five lookalike frame icons via alt/title
    alt: "Patron Frame III — Access seal: C4R4V4GG10",
    title: "Access seal: C4R4V4GG10",
  },
  {
    roman: "IV",
    caption: "Delft Salon",
    alt: "Patron Frame IV — Dutch Golden Age Reserve",
    title: "Patron Frame IV — Dutch Golden Age Reserve",
  },
  {
    roman: "V",
    caption: "Florentine Trust",
    alt: "Patron Frame V — Florentine Circle Reserve",
    title: "Patron Frame V — Florentine Circle Reserve",
  },
];

export default function Stage2NothingIsHiddenPage() {
  const router = useRouter();
  const { state, recordBrokenSeal, revealNextStage2Hint } = useBlackGallery();
  const {
    playKeyClick,
    playGlitchReject,
    playSealBroken,
    playVaultOpen,
  } = useClandestineAudio(state.muted);

  const [sealInput, setSealInput] = useState("");
  const [glitching, setGlitching] = useState(false);
  const [beaconPulse, setBeaconPulse] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: "success" | "warn" | "error";
    text: string;
  } | null>(null);

  const brokenCount = state.brokenSeals.length;
  const vaultOpened = brokenCount >= 6;

  const triggerGlitch = () => {
    if (state.reducedMotion) return;
    setGlitching(false);
    window.requestAnimationFrame(() => setGlitching(true));
    window.setTimeout(() => setGlitching(false), 460);
  };

  const handleSealSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sealInput.trim()) return;

    const { valid, sealHash } = await verifyStage2Seal(sealInput);
    if (!valid) {
      playGlitchReject();
      triggerGlitch();
      setFeedback({
        tone: "error",
        text: "Unrecognized seal signature. The vault mechanism remains unmoved.",
      });
      return;
    }

    const outcome = recordBrokenSeal(sealHash);
    if (outcome.alreadyBroken) {
      playKeyClick();
      setFeedback({
        tone: "warn",
        text: "This seal is already broken. Seek the remaining seals hidden across the page.",
      });
      setSealInput("");
      return;
    }

    setSealInput("");
    if (outcome.allComplete) {
      playVaultOpen();
      setFeedback({
        tone: "success",
        text: "All 6 of 6 seals broken. The Collector Vault is open.",
      });
    } else {
      playSealBroken(outcome.newCount);
      setFeedback({
        tone: "success",
        text: `Seal accepted (${outcome.newCount} of 6 seals broken).`,
      });
    }
  };

  return (
    <ClearanceShell
      requiredStage={2}
      activeTab="stage-2"
      // Seal 1: small print in the page footer
      footerSlot={
        <span className={`${styles.monoText} text-[10px] text-[#666c78]`}>
          Collector Network Node v4.2 · Access seal: C4RTH4G3
        </span>
      }
    >
      {/* Seal 2: HTML comment near the top of the page (visible in View Source & Inspect Element) */}
      <div
        aria-hidden="true"
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{
          __html:
            "<!-- [BLACK_GALLERY_COLLECTOR_NODE] Legacy debug comment left in markup — Access seal: M0N4L1S4 -->",
        }}
      />

      {/* Seal 3: data-access-key attribute on an invisible element */}
      <div
        hidden
        aria-hidden="true"
        data-collector-node="dormant-archive-relay"
        data-access-key="R3MBR4NDT"
      />

      <div className="space-y-8">
        {/* Top Stage Banner + Icon-only button carrying Seal 4 in aria-label */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div
              className={`${styles.monoText} text-xs uppercase tracking-[0.2em] text-[#ebc864]`}
            >
              Stage II of III · Discipline: Web Security
            </div>
            <h1
              className={`${styles.serifTitle} text-3xl sm:text-4xl text-[#f7f3e8] mt-1`}
            >
              Nothing Is Hidden
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Seal 4: aria-label of an icon-only UI button */}
            <button
              type="button"
              aria-label="Access seal: V3RM33R"
              onClick={() => {
                playKeyClick();
                setBeaconPulse((prev) => !prev);
              }}
              className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                beaconPulse
                  ? "border-[#ebc864] bg-[#d4af37]/20 text-[#ebc864]"
                  : "border-white/15 bg-white/[0.03] text-[#9aa0ad] hover:border-[#d4af37]/50 hover:text-[#ebc864]"
              }`}
            >
              <Radio className="w-4 h-4" />
            </button>

            <span className={`${styles.monoText} text-xs text-[#9aa0ad]`}>
              {brokenCount} of 6 seals broken
            </span>
          </div>
        </div>

        {/* Collector Network Introduction & Five Patron Frames */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <section className={`lg:col-span-7 ${styles.dossierCard} p-6 sm:p-8 space-y-6`}>
            <div className="space-y-3">
              <div
                className={`${styles.monoText} text-[11px] uppercase tracking-[0.18em] text-[#d4af37]`}
              >
                Exclusive Collector Network
              </div>
              <h2 className={`${styles.serifTitle} text-2xl text-[#f5f1e6]`}>
                Beyond the Visible Frame
              </h2>
              <p className="text-sm text-[#b9bfcc] leading-relaxed">
                Amateurs admire only what hangs under gallery spotlights. Connoisseurs
                examine the backing board, the stretcher marks, the catalog stamp, and the
                framing architecture itself. A webpage is no different: far more is
                delivered to your browser than what meets the eye at first glance.
              </p>
              <p className="text-sm text-[#9fa6b3] leading-relaxed">
                Six access seals—each formatted as an uppercase alphanumeric cipher token
                such as <code className="text-[#ebc864]">A1B2C3D4</code>—have been woven
                directly into this page. Break all six in any order to unseal the
                Directorate&apos;s operational memo.
              </p>
            </div>

            {/* Five Similar Patron Frame Icons (Seal 5 is on Frame III's alt/title) */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`${styles.monoText} text-[11px] uppercase tracking-wider text-[#9aa0ad]`}
                >
                  Founding Patron Circles
                </span>
                <span className={`${styles.monoText} text-[10px] text-white/35`}>
                  ARCHIVE REGISTRY I–V
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {PATRON_FRAMES.map((frame) => (
                  <figure
                    key={frame.roman}
                    className="p-3 rounded-lg border border-white/10 bg-black/35 hover:border-[#d4af37]/45 transition-colors flex flex-col items-center text-center gap-2"
                  >
                    <img
                      src={PATRON_FRAME_SVG}
                      alt={frame.alt}
                      title={frame.title}
                      width={56}
                      height={68}
                      className="w-14 h-auto select-none"
                    />
                    <figcaption className="space-y-0.5">
                      <div
                        className={`${styles.monoText} text-[10px] text-[#ebc864] font-semibold`}
                      >
                        Circle {frame.roman}
                      </div>
                      <div className="text-[11px] text-[#8f96a3]">{frame.caption}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Reward Screen: The Gallery's Memo (Unlocked once all 6 seals are broken) */}
            {vaultOpened && (
              <div className="mt-6 p-6 rounded-xl border border-[#ebc864]/60 bg-gradient-to-b from-[#1a160c] to-[#0f1117] shadow-[0_0_40px_rgba(212,175,55,0.18)] space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#d4af37]/25 pb-3">
                  <div className="flex items-center gap-2 text-[#ebc864]">
                    <FileText className="w-4 h-4" />
                    <span
                      className={`${styles.monoText} text-xs uppercase tracking-[0.18em]`}
                    >
                      Vault Unlocked · Internal Directorate Memo
                    </span>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#ebc864]" />
                </div>

                <div className="space-y-4 font-serif text-base sm:text-lg text-[#f7efd9] italic leading-relaxed pl-4 border-l-2 border-[#ebc864]">
                  <TypewriterText
                    text={
                      '"The authorities have taken some of our pieces back. We do not mourn what we no longer hold."'
                    }
                    speedMs={14}
                  />
                  <p>
                    &ldquo;We never count the courier. Only the hand that first took the
                    piece.&rdquo;
                  </p>
                  <p>
                    &ldquo;Our greatest operation is the one that has moved the most
                    value.&rdquo;
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                  <span className="text-xs text-[#b8bfcc]">
                    Keep every line of this memo in mind before auditing the collection.
                  </span>
                  <button
                    type="button"
                    onClick={() => router.push("/black-gallery/stage-3")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#ebc864] text-[#090b10] font-semibold text-sm transition-all cursor-pointer shadow-[0_0_24px_rgba(212,175,55,0.3)]"
                  >
                    <span>Enter Stage III — The Stolen Collection</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right Column: Six-Seal Vault Door + Input + General Hint Button */}
          <section className="lg:col-span-5 space-y-5">
            <div
              className={`${styles.dossierCard} p-6 space-y-6 ${
                glitching ? styles.glitchActive : ""
              }`}
            >
              {/* Decorative Vault Crest carrying Seal 6 in CSS ::before */}
              <div className="flex flex-col items-center text-center gap-2 pt-1">
                <div
                  className={`${styles.vaultCrestOrnament} w-16 h-16 rounded-full border-2 border-[#d4af37]/60 bg-[#d4af37]/10 shadow-[0_0_28px_rgba(212,175,55,0.22)]`}
                >
                  {vaultOpened ? (
                    <Unlock className="w-7 h-7 text-[#4ec994]" />
                  ) : (
                    <ShieldCheck className="w-7 h-7 text-[#ebc864]" />
                  )}
                </div>

                <div>
                  <div
                    className={`${styles.monoText} text-[11px] uppercase tracking-[0.2em] text-[#ebc864]`}
                  >
                    Directorate Archive Vault
                  </div>
                  <p className="text-xs text-[#9aa0ad] mt-0.5">
                    {brokenCount} of 6 seals broken
                  </p>
                </div>
              </div>

              {/* Six Visual Seal Slots */}
              <div
                aria-label="Vault seals status"
                className="grid grid-cols-3 gap-3"
              >
                {Array.from({ length: 6 }).map((_, idx) => {
                  const isBroken = idx < brokenCount;
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                        isBroken
                          ? "border-[#4ec994]/55 bg-[#4ec994]/12 text-[#b9f6dc] shadow-[0_0_16px_rgba(78,201,148,0.16)]"
                          : "border-white/10 bg-[#07090e] text-white/35"
                      }`}
                    >
                      {isBroken ? (
                        <CheckCircle2 className="w-5 h-5 text-[#4ec994]" />
                      ) : (
                        <Lock className="w-5 h-5 text-white/25" />
                      )}
                      <span className={`${styles.monoText} text-[10px] uppercase`}>
                        Seal 0{idx + 1}
                      </span>
                      <span className="text-[10px] opacity-75">
                        {isBroken ? "Broken" : "Sealed"}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Seal Input Form */}
              {!vaultOpened ? (
                <form onSubmit={handleSealSubmit} className="space-y-3">
                  <label
                    htmlFor="stage2-seal-input"
                    className={`${styles.monoText} block text-[11px] uppercase tracking-wider text-[#b6bcc8]`}
                  >
                    Submit Access Seal Key
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="stage2-seal-input"
                      type="text"
                      value={sealInput}
                      onChange={(e) => setSealInput(e.target.value)}
                      placeholder="e.g. A1B2C3D4"
                      autoComplete="off"
                      spellCheck={false}
                      className={`${styles.monoText} flex-1 px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-white/15 focus:border-[#ebc864] focus:outline-none text-sm text-[#f5f2eb] uppercase placeholder:normal-case placeholder:text-white/25`}
                    />
                    <button
                      type="submit"
                      disabled={!sealInput.trim()}
                      className="px-4 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#ebc864] disabled:opacity-45 disabled:cursor-not-allowed text-[#090b10] font-semibold text-sm transition-colors cursor-pointer shrink-0"
                    >
                      Break Seal
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-3.5 rounded-lg border border-[#4ec994]/45 bg-[#4ec994]/10 text-center text-xs text-[#b9f6dc]">
                  All six vault seals have been disengaged. Read the memo to proceed.
                </div>
              )}

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3 rounded-lg border text-xs leading-relaxed ${
                    feedback.tone === "success"
                      ? "border-[#4ec994]/50 bg-[#4ec994]/10 text-[#b6f7da]"
                      : feedback.tone === "warn"
                      ? "border-[#ebc864]/50 bg-[#ebc864]/10 text-[#f8e3a1]"
                      : "border-[#e05252]/50 bg-[#e05252]/10 text-[#ffbdbd]"
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </div>

            {/* General Nudges Hint Card */}
            <div className={`${styles.dossierCard} p-5 space-y-4`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#ebc864]" />
                  <span className="text-xs font-semibold tracking-wide text-[#f2efe9]">
                    Investigation Nudges ({state.stage2HintLevel} / 3)
                  </span>
                </div>

                {state.stage2HintLevel < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      playKeyClick();
                      revealNextStage2Hint();
                    }}
                    className={`${styles.monoText} px-3 py-1.5 rounded-md border border-[#d4af37]/40 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[11px] text-[#ebc864] transition-colors cursor-pointer`}
                  >
                    Hint
                  </button>
                ) : (
                  <span className={`${styles.monoText} text-[11px] text-white/40`}>
                    All nudges shown
                  </span>
                )}
              </div>

              {state.stage2HintLevel === 0 ? (
                <p className="text-xs text-[#8f96a3]">
                  All six seals can be found using your browser&apos;s built-in inspection
                  tools alone.
                </p>
              ) : (
                <ol className="space-y-2.5">
                  {STAGE_2_HINTS.slice(0, state.stage2HintLevel).map((nudge, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-[#dbd6ca] italic"
                    >
                      &ldquo;{nudge}&rdquo;
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        </div>
      </div>
    </ClearanceShell>
  );
}
