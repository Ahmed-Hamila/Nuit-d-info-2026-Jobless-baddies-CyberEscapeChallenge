"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Code2,
  FileText,
  FolderOpen,
  Network,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import styles from "@/features/black-gallery/BlackGallery.module.css";
import { ArtworkIllustration } from "@/features/black-gallery/components/ArtworkIllustration";
import { ClearanceShell } from "@/features/black-gallery/components/ClearanceShell";
import { useBlackGallery } from "@/features/black-gallery/BlackGalleryContext";
import {
  STOLEN_COLLECTION_CASES,
  StolenArtworkCase,
} from "@/features/black-gallery/collection-data";
import { verifyStage3Ip } from "@/features/black-gallery/crypto";
import { useClandestineAudio } from "@/features/black-gallery/useClandestineAudio";

const STAGE_3_REJECTIONS: readonly string[] = [
  "Origin mismatch. Re-read the Directorate's memo carefully—every word eliminates a false trail.",
  "Incorrect address. Audit custody status, distinguish courier relays from origin hands, and sum total active value.",
  "Verification failed. That node does not represent our highest-value active operation.",
];

function formatExifDump(item: StolenArtworkCase): string {
  const statusLine =
    item.status === "RECOVERED"
      ? `RECOVERED (${item.recoveredYear}) - Returned to rightful owner`
      : "ACTIVE - Held in Black Gallery custody";

  return [
    `[File]          FileName                  : ${item.catalogCode}.dng`,
    `[File]          ArchiveSHA256             : ${item.sha256Checksum}`,
    `[EXIF]          CameraModelName           : ${item.exifCameraModel}`,
    `[EXIF]          CreateDate                : ${item.acquisitionDate}`,
    `[XMP-bg]        CatalogIdentifier         : ${item.catalogCode}`,
    `[XMP-bg]        ArtworkTitle              : ${item.title}`,
    `[XMP-bg]        ArtistAttribution         : ${item.artist} (${item.yearCreated})`,
    `[XMP-bg]        PreTheftValuationUSD      : $${item.valuationMillions},000,000 ($${item.valuationMillions}M)`,
    `[XMP-bg]        CustodyStatus             : ${statusLine}`,
    `[XMP-bg]        UploadRoute               : ${item.relayIp} (relay) <- ${item.originIp} (origin)`,
    `[XMP-bg]        CourierRelayIP            : ${item.relayIp}`,
    `[XMP-bg]        OriginIP                  : ${item.originIp}`,
  ].join("\n");
}

export default function Stage3StolenCollectionPage() {
  const router = useRouter();
  const { state, unlockStage } = useBlackGallery();
  const { playKeyClick, playGlitchReject, playAccessGranted } = useClandestineAudio(
    state.muted
  );

  const [selectedCase, setSelectedCase] = useState<StolenArtworkCase | null>(null);
  const [showRawExif, setShowRawExif] = useState(false);
  const [showMemoDrawer, setShowMemoDrawer] = useState(false);

  const [ipInput, setIpInput] = useState("");
  const [glitching, setGlitching] = useState(false);
  const [attemptIdx, setAttemptIdx] = useState(0);
  const [feedback, setFeedback] = useState<{
    tone: "error" | "success";
    text: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCase(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openCaseFile = (artwork: StolenArtworkCase) => {
    playKeyClick();
    setSelectedCase(artwork);
    setShowRawExif(false);
  };

  const handleIpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput.trim()) return;

    const correct = await verifyStage3Ip(ipInput);
    if (correct) {
      playAccessGranted();
      unlockStage(4);
      setFeedback({
        tone: "success",
        text: "Origin verified. Clearance complete—transmitting final induction credentials...",
      });
      window.setTimeout(() => {
        router.push("/black-gallery/welcome");
      }, 950);
    } else {
      playGlitchReject();
      const msg = STAGE_3_REJECTIONS[attemptIdx % STAGE_3_REJECTIONS.length];
      setAttemptIdx((prev) => prev + 1);
      setFeedback({ tone: "error", text: msg });
      if (!state.reducedMotion) {
        setGlitching(false);
        window.requestAnimationFrame(() => setGlitching(true));
        window.setTimeout(() => setGlitching(false), 460);
      }
    }
  };

  return (
    <ClearanceShell requiredStage={3} activeTab="stage-3">
      <div className="space-y-8">
        {/* Stage Header & Vault Memo Reference Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div
              className={`${styles.monoText} text-xs uppercase tracking-[0.2em] text-[#ebc864]`}
            >
              Stage III of III · Discipline: Digital Forensics
            </div>
            <h1
              className={`${styles.serifTitle} text-3xl sm:text-4xl text-[#f7f3e8] mt-1`}
            >
              The Stolen Collection
            </h1>
            <p className="text-sm text-[#9fa6b3] mt-1.5 max-w-2xl">
              Inspect the sixteen archived acquisitions below. Open any piece to audit its
              case file and forensic metadata, then submit the{" "}
              <strong className="text-[#f2efe9]">origin IP address</strong> behind the
              Gallery&apos;s most productive operation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playKeyClick();
                setShowMemoDrawer((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#d4af37]/45 bg-[#d4af37]/10 hover:bg-[#d4af37]/20 text-xs font-medium text-[#ebc864] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{showMemoDrawer ? "Hide Stage II Memo" : "Review Stage II Memo"}</span>
            </button>

            {state.unlockedStage >= 4 && (
              <button
                type="button"
                onClick={() => router.push("/black-gallery/welcome")}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#4ec994]/50 bg-[#4ec994]/10 text-xs font-medium text-[#8ce6be] hover:bg-[#4ec994]/20 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>View Acceptance Screen</span>
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Stage 2 Memo Reference */}
        {showMemoDrawer && (
          <section className="p-5 rounded-xl border border-[#d4af37]/45 bg-[#14120d] space-y-2.5">
            <div
              className={`${styles.monoText} text-[11px] uppercase tracking-widest text-[#ebc864]`}
            >
              Directorate Vault Memo (Recovered in Stage II)
            </div>
            <div className="grid md:grid-cols-3 gap-4 font-serif italic text-sm text-[#ede5d0]">
              <blockquote className="p-3 rounded-lg bg-white/[0.03] border-l-2 border-[#d4af37]">
                &ldquo;The authorities have taken some of our pieces back. We do not mourn
                what we no longer hold.&rdquo;
              </blockquote>
              <blockquote className="p-3 rounded-lg bg-white/[0.03] border-l-2 border-[#d4af37]">
                &ldquo;We never count the courier. Only the hand that first took the
                piece.&rdquo;
              </blockquote>
              <blockquote className="p-3 rounded-lg bg-white/[0.03] border-l-2 border-[#d4af37]">
                &ldquo;Our greatest operation is the one that has moved the most
                value.&rdquo;
              </blockquote>
            </div>
          </section>
        )}

        {/* Final IP Submission Bar */}
        <section
          className={`${styles.dossierCard} p-5 sm:p-6 ${
            glitching ? styles.glitchActive : ""
          }`}
        >
          <form
            onSubmit={handleIpSubmit}
            className="flex flex-col md:flex-row md:items-end gap-4"
          >
            <div className="flex-1 space-y-1.5">
              <label
                htmlFor="stage3-ip-input"
                className={`${styles.monoText} flex items-center gap-2 text-xs uppercase tracking-wider text-[#ebc864]`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>Origin IP of Greatest Stolen Value</span>
              </label>
              <input
                id="stage3-ip-input"
                type="text"
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                placeholder="e.g. 203.0.113.0"
                autoComplete="off"
                spellCheck={false}
                className={`${styles.monoText} w-full px-4 py-2.5 rounded-lg bg-[#07090e] border border-white/15 focus:border-[#ebc864] focus:outline-none text-sm text-[#f5f2eb] placeholder:text-white/25`}
              />
            </div>

            <button
              type="submit"
              disabled={!ipInput.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-[#d4af37] hover:bg-[#ebc864] disabled:opacity-45 disabled:cursor-not-allowed text-[#090b10] font-semibold text-sm transition-all cursor-pointer shrink-0"
            >
              <span>Submit Final Finding</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 p-3 rounded-lg border text-xs leading-relaxed ${
                feedback.tone === "success"
                  ? "border-[#4ec994]/50 bg-[#4ec994]/10 text-[#b6f7da]"
                  : "border-[#e05252]/50 bg-[#e05252]/10 text-[#ffbdbd]"
              }`}
            >
              {feedback.text}
            </div>
          )}
        </section>

        {/* 16-Artwork Gallery Grid (reusing Musée des Possibles dark gallery aesthetic) */}
        <section aria-label="Stolen artworks archive">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STOLEN_COLLECTION_CASES.map((item) => {
              const isRecovered = item.status === "RECOVERED";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCaseFile(item)}
                  className={`${styles.dossierCard} group text-left overflow-hidden flex flex-col justify-between transition-all hover:border-[#ebc864]/65 hover:-translate-y-0.5 cursor-pointer ${
                    isRecovered ? styles.recoveredCard : ""
                  }`}
                >
                  {/* Framed Artwork Preview + Optional Police Seal Stamp */}
                  <div className="relative aspect-[16/11] w-full bg-[#07090e] border-b border-white/10 overflow-hidden">
                    <ArtworkIllustration
                      motif={item.motif}
                      accentHue={item.accentHue}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    <span
                      className={`${styles.monoText} absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 border border-white/15 text-[10px] text-[#d5d8e0]`}
                    >
                      {item.catalogCode}
                    </span>

                    <span
                      className={`${styles.monoText} absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-semibold ${
                        isRecovered
                          ? "bg-[#2a1114]/90 border border-[#e05252]/55 text-[#ff9e9e]"
                          : "bg-[#10261d]/90 border border-[#4ec994]/45 text-[#8ce6be]"
                      }`}
                    >
                      {isRecovered ? `RECOVERED ${item.recoveredYear}` : "ACTIVE"}
                    </span>

                    {isRecovered && (
                      <div className={styles.policeStamp}>
                        RECOVERED {item.recoveredYear} - returned to owner
                      </div>
                    )}
                  </div>

                  {/* Card Metadata Summary */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h2
                        className={`${styles.serifTitle} text-base text-[#f5f1e6] group-hover:text-[#ebc864] transition-colors line-clamp-1`}
                      >
                        {item.title}
                      </h2>
                      <p className="text-xs text-[#9aa0ad] line-clamp-1 mt-0.5">
                        {item.artist} · {item.yearCreated}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#888f9d] block">
                          Valuation
                        </span>
                        <span className={`${styles.monoText} font-semibold text-[#ebc864]`}>
                          ${item.valuationMillions}M
                        </span>
                      </div>

                      <span
                        className={`${styles.monoText} inline-flex items-center gap-1 text-[11px] text-[#c8cdd6] group-hover:text-[#ebc864]`}
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        <span>Case File</span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Forensic Case File Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className={`${styles.dossierCard} w-full max-w-2xl max-h-[90dvh] overflow-y-auto p-6 sm:p-7 space-y-5`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div
                  className={`${styles.monoText} text-[11px] uppercase tracking-widest text-[#ebc864]`}
                >
                  Case File · {selectedCase.catalogCode}
                </div>
                <h2
                  id="case-modal-title"
                  className={`${styles.serifTitle} text-2xl text-[#f7f3e8] mt-0.5`}
                >
                  {selectedCase.title}
                </h2>
                <p className="text-xs text-[#a3aab7] mt-0.5">
                  {selectedCase.artist} ({selectedCase.yearCreated}) · {selectedCase.medium}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case file"
                className="p-1.5 rounded-lg border border-white/10 text-[#9aa0ad] hover:text-white hover:border-white/30 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Artwork Banner */}
            <div className="relative h-44 rounded-lg overflow-hidden border border-white/10 bg-[#07090e]">
              <ArtworkIllustration
                motif={selectedCase.motif}
                accentHue={selectedCase.accentHue}
              />
              {selectedCase.status === "RECOVERED" && (
                <div className={styles.policeStamp}>
                  RECOVERED {selectedCase.recoveredYear} - returned to owner
                </div>
              )}
            </div>

            {/* Structured Forensic Fields */}
            <div className="grid sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#8f96a3] block">
                  Pre-Theft Valuation
                </span>
                <span className={`${styles.monoText} text-base font-bold text-[#ebc864]`}>
                  ${selectedCase.valuationMillions} Million
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-[#8f96a3] block">
                  Custody Status
                </span>
                {selectedCase.status === "RECOVERED" ? (
                  <span
                    className={`${styles.monoText} inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff8b8b]`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    RECOVERED ({selectedCase.recoveredYear})
                  </span>
                ) : (
                  <span
                    className={`${styles.monoText} text-sm font-semibold text-[#6ee2b0]`}
                  >
                    ACTIVE
                  </span>
                )}
              </div>

              <div className="sm:col-span-2 p-3.5 rounded-lg bg-[#07090e] border border-[#d4af37]/30 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-[#8f96a3] block">
                  Upload Route (Relay Hop → Origin)
                </span>
                <div
                  className={`${styles.monoText} text-xs sm:text-sm text-[#f3efe4] flex flex-wrap items-center gap-2`}
                >
                  <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[#b7becb]">
                    Relay: {selectedCase.relayIp}
                  </span>
                  <span className="text-[#ebc864]">←</span>
                  <span className="px-2 py-0.5 rounded bg-[#d4af37]/12 border border-[#d4af37]/35 text-[#f7e29c]">
                    Origin: {selectedCase.originIp}
                  </span>
                </div>
              </div>

              <div className="sm:col-span-2 text-[11px] text-[#8f96a3]">
                Former Provenance:{" "}
                <span className="text-[#cfd4de]">{selectedCase.formerCollection}</span>
              </div>
            </div>

            {/* View Raw Metadata Toggle (EXIF-style Dump) */}
            <div className="space-y-3 pt-1 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  playKeyClick();
                  setShowRawExif((prev) => !prev);
                }}
                className={`${styles.monoText} inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-white/[0.04] hover:border-[#ebc864]/50 text-xs text-[#ebc864] transition-colors cursor-pointer`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{showRawExif ? "Hide raw metadata" : "View raw metadata"}</span>
              </button>

              {showRawExif && (
                <pre
                  className={`${styles.monoText} p-4 rounded-lg bg-[#05070b] border border-white/10 text-[11px] leading-relaxed text-[#b9f6dc] overflow-x-auto`}
                >
                  {formatExifDump(selectedCase)}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </ClearanceShell>
  );
}
