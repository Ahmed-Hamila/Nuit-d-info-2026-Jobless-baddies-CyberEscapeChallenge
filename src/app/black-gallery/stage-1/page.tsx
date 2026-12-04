"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  HelpCircle,
  KeyRound,
  Unlock,
} from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { ClearanceShell } from "@/features/black-gallery/components/ClearanceShell";
import { TypewriterText } from "@/features/black-gallery/components/TypewriterText";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";
import { verifyStage1Password } from "@/features/black-gallery/crypto";
import { useClandestineAudio } from "@/features/black-gallery/useClandestineAudio";

const CIPHERTEXT = "ddn hlz so vantdenj atkj czl egkav";

const STAGE_1_HINTS: readonly string[] = [
  "The two ciphers are the Caesar cipher and the Vigenère cipher.",
  "The Caesar shift is a number from the document. The Vigenère key is a word from the document. Both are highlighted by the archivist.",
  "The shift is 5 and the key is FRENCH. Undo the Caesar shift first, then the Vigenère.",
];

const REJECTION_MESSAGES: readonly string[] = [
  "Passphrase rejected. A double seal cannot be forced—unravel the outer layer before the inner.",
  "Invalid clearance phrase. Re-examine the archivist's marginalia and verify the order of operations.",
  "Decryption mismatch. Remember: the last seal applied must be the first seal broken.",
];

export default function Stage1FirstImpressionPage() {
  const router = useRouter();
  const { state, unlockStage, revealNextStage1Hint } = useBlackGallery();
  const { playKeyClick, playGlitchReject, playAccessGranted } = useClandestineAudio(
    state.muted
  );

  const [passwordInput, setPasswordInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleCopyCiphertext = async () => {
    playKeyClick();
    try {
      await navigator.clipboard.writeText(CIPHERTEXT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleRevealHint = () => {
    playKeyClick();
    revealNextStage1Hint();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim() || submitting) return;

    setSubmitting(true);
    const isCorrect = await verifyStage1Password(passwordInput);
    setSubmitting(false);

    if (isCorrect) {
      playAccessGranted();
      unlockStage(2);
      setStatusMsg({
        type: "success",
        text: "Clearance I verified. Prospective-members portal unlocked—redirecting to Stage II...",
      });
      window.setTimeout(() => {
        router.push("/black-gallery/stage-2");
      }, 950);
    } else {
      playGlitchReject();
      const msg = REJECTION_MESSAGES[attemptCount % REJECTION_MESSAGES.length];
      setAttemptCount((prev) => prev + 1);
      setStatusMsg({ type: "error", text: msg });
      if (!state.reducedMotion) {
        setGlitching(false);
        window.requestAnimationFrame(() => setGlitching(true));
        window.setTimeout(() => setGlitching(false), 460);
      }
    }
  };

  return (
    <ClearanceShell requiredStage={1} activeTab="stage-1">
      <div className="space-y-8">
        {/* Stage Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div
              className={`${styles.monoText} text-xs uppercase tracking-[0.2em] text-[#ebc864]`}
            >
              Stage I of III · Discipline: Cryptography
            </div>
            <h1
              className={`${styles.serifTitle} text-3xl sm:text-4xl text-[#f7f3e8] mt-1`}
            >
              The First Impression
            </h1>
          </div>
          {state.unlockedStage >= 2 && (
            <button
              type="button"
              onClick={() => router.push("/black-gallery/stage-2")}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#4ec994]/50 bg-[#4ec994]/10 text-[#8ce6be] text-xs font-medium hover:bg-[#4ec994]/20 transition-colors cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Stage Cleared — Proceed to Stage II</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Historical Document with Archivist Margin Notes */}
          <section className={`lg:col-span-7 ${styles.parchmentDossier} p-6 sm:p-8 space-y-6`}>
            <div className="flex items-start justify-between gap-4 border-b border-[#d4af37]/25 pb-4">
              <div>
                <div
                  className={`${styles.monoText} text-[11px] uppercase tracking-widest text-[#d4af37]/80 flex items-center gap-1.5`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Attached Archival Manuscript · Folio 14-B</span>
                </div>
                <h2
                  className={`${styles.serifTitle} text-xl sm:text-2xl text-[#f5ecd7] mt-1`}
                >
                  On the Art of War and Military Supremacy
                </h2>
              </div>
              <span
                className={`${styles.monoText} text-[10px] px-2.5 py-1 rounded border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#ebc864] shrink-0`}
              >
                ANNOTATED DRAFT
              </span>
            </div>

            <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#d7d0c1]">
              {/* Passage 1 */}
              <p className="font-serif">
                History rarely rewards sheer numbers unguided by discipline. When studying
                the early imperial legions of Rome along the Rhine frontier, chroniclers
                observed that cohesive manipular formations routinely broke tribal
                coalitions despite facing a{" "}
                <span className={styles.marginClue}>
                  five-to-one numerical advantage
                </span>{" "}
                in open engagement. Rotating relief lines ensured fresh shields met
                exhausted chargers at every interval of the press.
              </p>

              {/* Archivist Margin Note 1 */}
              <aside aria-label="Archivist margin note 1" className={styles.archivistNote}>
                <span className="uppercase tracking-wider text-[10px] text-[#ebc864]/80 block mb-0.5">
                  [Archivist&apos;s Margin Note — I]
                </span>
                &ldquo;Key figure. Note it.&rdquo;
              </aside>

              {/* Passage 2 */}
              <p className="font-serif">
                Centuries later, that Classical doctrine of rapid concentration re-emerged
                across Europe. Under Napoleon,{" "}
                <span className={styles.marginClue}>French</span> corps marched dispersed
                along parallel routes and converged only at the decisive hour. From Ulm to
                Austerlitz, the <span className={styles.marginClue}>French</span>{" "}
                artillery batteries and <span className={styles.marginClue}>French</span>{" "}
                voltigeur screens dictated tempo before rival headquarters could assemble
                their dispatches. Even treatises written in Vienna conceded that{" "}
                <span className={styles.marginClue}>FRENCH</span> operational signaling—and
                the speed of <span className={styles.marginClue}>French</span> couriers
                carrying enciphered orders from Paris—altered continental statecraft as
                profoundly as cannonry itself.
              </p>

              {/* Archivist Margin Note 2 */}
              <aside aria-label="Archivist margin note 2" className={styles.archivistNote}>
                <span className="uppercase tracking-wider text-[10px] text-[#ebc864]/80 block mb-0.5">
                  [Archivist&apos;s Margin Note — II]
                </span>
                &ldquo;One word keeps coming back.&rdquo;
              </aside>

              {/* Passage 3 */}
              <p className="font-serif">
                Yet every general eventually learns that steel merely executes what
                intelligence has already prepared. Campaigns won on parchment—through
                intercepted dispatches, broken seals, and turned ciphers—decide empires
                long before the vanguard crosses a river.
              </p>

              {/* Closing Archivist Note */}
              <div className="pt-4 border-t border-[#d4af37]/20 text-xs italic text-[#9e9686]">
                <strong className="not-italic text-[#c9b37e]">
                  Archivist&apos;s Closing Note:
                </strong>{" "}
                This folio is a rough transcription draft compiled from estate papers and
                may contain minor chronological inconsistencies; only the two marked
                annotations bear upon the portal seal.
              </div>
            </div>
          </section>

          {/* Right Column: Portal Gate, Ciphertext, Password Submission & Hints */}
          <section className="lg:col-span-5 space-y-5">
            <div
              className={`${styles.dossierCard} p-6 space-y-5 ${
                glitching ? styles.glitchActive : ""
              }`}
            >
              <div className="flex items-center gap-2 text-[#ebc864]">
                <KeyRound className="w-4 h-4" />
                <span
                  className={`${styles.monoText} text-xs uppercase tracking-[0.16em]`}
                >
                  Prospective-Members Portal
                </span>
              </div>

              {/* Portal Notice */}
              <blockquote className="p-4 rounded-lg bg-white/[0.03] border-l-2 border-[#d4af37] text-sm text-[#dbd6ca] italic leading-relaxed">
                <TypewriterText
                  text={
                    '"Our password was sealed twice, with two classical ciphers, one after the other. A seal is always broken in the reverse order it was applied. The archivist\'s notes in the margin of the attached document will help."'
                  }
                  speedMs={12}
                />
              </blockquote>

              {/* Ciphertext Display */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`${styles.monoText} text-[11px] uppercase tracking-wider text-[#9aa0ad]`}
                  >
                    Intercepted Portal Seal
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCiphertext}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#ebc864] hover:underline cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4ec994]" />
                        <span className="text-[#4ec994]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy ciphertext</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className={`${styles.monoText} p-3.5 rounded-lg bg-[#06080c] border border-[#d4af37]/35 text-[#f7e29c] text-sm sm:text-base tracking-wider select-all break-words`}
                >
                  {CIPHERTEXT}
                </div>
              </div>

              {/* Password Form */}
              <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                <label
                  htmlFor="stage1-password"
                  className={`${styles.monoText} block text-[11px] uppercase tracking-wider text-[#b6bcc8]`}
                >
                  Recovered Passphrase
                </label>
                <input
                  id="stage1-password"
                  type="text"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter decrypted passphrase..."
                  autoComplete="off"
                  spellCheck={false}
                  className={`${styles.monoText} w-full px-3.5 py-2.5 rounded-lg bg-[#07090e] border border-white/15 focus:border-[#ebc864] focus:outline-none text-sm text-[#f5f2eb] placeholder:text-white/25`}
                />

                <button
                  type="submit"
                  disabled={submitting || !passwordInput.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#ebc864] disabled:opacity-45 disabled:cursor-not-allowed text-[#090b10] font-semibold text-sm transition-all cursor-pointer"
                >
                  <span>Unseal Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {statusMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                    statusMsg.type === "success"
                      ? "border-[#4ec994]/50 bg-[#4ec994]/10 text-[#b6f7da]"
                      : "border-[#e05252]/50 bg-[#e05252]/10 text-[#ffbdbd]"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}
            </div>

            {/* Anti-Frustration Progressive Hint Ladder */}
            <div className={`${styles.dossierCard} p-5 space-y-4`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#ebc864]" />
                  <span className="text-xs font-semibold tracking-wide text-[#f2efe9]">
                    Archivist Assistance ({state.stage1HintLevel} / 3)
                  </span>
                </div>

                {state.stage1HintLevel < 3 ? (
                  <button
                    type="button"
                    onClick={handleRevealHint}
                    className={`${styles.monoText} px-3 py-1.5 rounded-md border border-[#d4af37]/40 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-[11px] text-[#ebc864] transition-colors cursor-pointer`}
                  >
                    Reveal Hint {state.stage1HintLevel + 1}
                  </button>
                ) : (
                  <span className={`${styles.monoText} text-[11px] text-white/40`}>
                    All hints revealed
                  </span>
                )}
              </div>

              {state.stage1HintLevel === 0 ? (
                <p className="text-xs text-[#8f96a3]">
                  Hints are available without penalty if you need a nudge on the cipher
                  mechanisms.
                </p>
              ) : (
                <ol className="space-y-2.5">
                  {STAGE_1_HINTS.slice(0, state.stage1HintLevel).map((hint, index) => (
                    <li
                      key={index}
                      className="p-3 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-[#dbd6ca] leading-relaxed"
                    >
                      <span
                        className={`${styles.monoText} text-[10px] uppercase text-[#ebc864] block mb-1`}
                      >
                        Level {index + 1}
                      </span>
                      {hint}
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
