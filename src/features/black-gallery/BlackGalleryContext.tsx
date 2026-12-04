"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { STAGE_2_SEAL_HASHES } from "./crypto";

export type ClearanceStage = 1 | 2 | 3 | 4;

export interface BlackGalleryState {
  unlockedStage: ClearanceStage;
  brokenSeals: string[];
  stage1HintLevel: 0 | 1 | 2 | 3;
  stage2HintLevel: 0 | 1 | 2 | 3;
  muted: boolean;
  reducedMotion: boolean;
}

const STORAGE_KEY = "black-gallery-progress-v1";

const DEFAULT_STATE: BlackGalleryState = {
  unlockedStage: 1,
  brokenSeals: [],
  stage1HintLevel: 0,
  stage2HintLevel: 0,
  muted: false,
  reducedMotion: false,
};

interface BlackGalleryContextValue {
  state: BlackGalleryState;
  hydrated: boolean;
  unlockStage: (stage: ClearanceStage) => void;
  recordBrokenSeal: (sealHash: string) => {
    alreadyBroken: boolean;
    newCount: number;
    allComplete: boolean;
  };
  revealNextStage1Hint: () => void;
  revealNextStage2Hint: () => void;
  toggleMute: () => void;
  toggleReducedMotion: () => void;
  resetProgress: () => void;
}

const BlackGalleryContext = createContext<BlackGalleryContextValue | null>(null);

function sanitizeStoredState(raw: unknown): BlackGalleryState {
  if (!raw || typeof raw !== "object") return DEFAULT_STATE;
  const obj = raw as Partial<BlackGalleryState>;

  const unlockedStage: ClearanceStage =
    obj.unlockedStage === 2 || obj.unlockedStage === 3 || obj.unlockedStage === 4
      ? obj.unlockedStage
      : 1;

  const validSet = new Set(STAGE_2_SEAL_HASHES);
  const brokenSeals = Array.isArray(obj.brokenSeals)
    ? Array.from(
        new Set(
          obj.brokenSeals.filter(
            (s): s is string => typeof s === "string" && validSet.has(s)
          )
        )
      )
    : [];

  const stage1HintLevel =
    obj.stage1HintLevel === 1 || obj.stage1HintLevel === 2 || obj.stage1HintLevel === 3
      ? obj.stage1HintLevel
      : 0;

  const stage2HintLevel =
    obj.stage2HintLevel === 1 || obj.stage2HintLevel === 2 || obj.stage2HintLevel === 3
      ? obj.stage2HintLevel
      : 0;

  return {
    unlockedStage: brokenSeals.length === 6 && unlockedStage < 3 ? 3 : unlockedStage,
    brokenSeals,
    stage1HintLevel,
    stage2HintLevel,
    muted: Boolean(obj.muted),
    reducedMotion: Boolean(obj.reducedMotion),
  };
}

export function BlackGalleryProvider({ children }: { children: React.ReactNode }) {
  const existing = useContext(BlackGalleryContext);
  const [state, setState] = useState<BlackGalleryState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setState(sanitizeStoredState(JSON.parse(saved)));
      } else if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        setState((prev) => ({ ...prev, reducedMotion: true }));
      }
    } catch {
      // Ignore storage access errors in restricted modes
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const unlockStage = useCallback((stage: ClearanceStage) => {
    setState((prev) => ({
      ...prev,
      unlockedStage: stage > prev.unlockedStage ? stage : prev.unlockedStage,
    }));
  }, []);

  const recordBrokenSeal = useCallback((sealHash: string) => {
    let outcome = { alreadyBroken: false, newCount: 0, allComplete: false };
    setState((prev) => {
      if (prev.brokenSeals.includes(sealHash)) {
        outcome = {
          alreadyBroken: true,
          newCount: prev.brokenSeals.length,
          allComplete: prev.brokenSeals.length >= STAGE_2_SEAL_HASHES.length,
        };
        return prev;
      }
      const nextSeals = [...prev.brokenSeals, sealHash];
      const allComplete = nextSeals.length >= STAGE_2_SEAL_HASHES.length;
      outcome = {
        alreadyBroken: false,
        newCount: nextSeals.length,
        allComplete,
      };
      return {
        ...prev,
        brokenSeals: nextSeals,
        unlockedStage:
          allComplete && prev.unlockedStage < 3 ? 3 : prev.unlockedStage,
      };
    });
    return outcome;
  }, []);

  const revealNextStage1Hint = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stage1HintLevel: Math.min(3, prev.stage1HintLevel + 1) as 0 | 1 | 2 | 3,
    }));
  }, []);

  const revealNextStage2Hint = useCallback(() => {
    setState((prev) => ({
      ...prev,
      stage2HintLevel: Math.min(3, prev.stage2HintLevel + 1) as 0 | 1 | 2 | 3,
    }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((prev) => ({ ...prev, muted: !prev.muted }));
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setState((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      muted: prev.muted,
      reducedMotion: prev.reducedMotion,
    }));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<BlackGalleryContextValue>(
    () => ({
      state,
      hydrated,
      unlockStage,
      recordBrokenSeal,
      revealNextStage1Hint,
      revealNextStage2Hint,
      toggleMute,
      toggleReducedMotion,
      resetProgress,
    }),
    [
      state,
      hydrated,
      unlockStage,
      recordBrokenSeal,
      revealNextStage1Hint,
      revealNextStage2Hint,
      toggleMute,
      toggleReducedMotion,
      resetProgress,
    ]
  );

  if (existing) {
    return <>{children}</>;
  }

  return (
    <BlackGalleryContext.Provider value={value}>
      {children}
    </BlackGalleryContext.Provider>
  );
}

export function useBlackGallery(): BlackGalleryContextValue {
  const ctx = useContext(BlackGalleryContext);
  if (!ctx) {
    throw new Error("useBlackGallery must be used inside BlackGalleryProvider");
  }
  return ctx;
}
