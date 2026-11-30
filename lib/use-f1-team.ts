"use client";

import { useSyncExternalStore } from "react";
import { playF1Pass } from "@/lib/f1-sound";
import { findF1Team, type F1TeamId } from "@/lib/f1-teams";

const STORAGE_KEY = "f1-team";
const listeners = new Set<() => void>();
let fallback: F1TeamId = "red-bull";

// Drives the per-team CSS tokens; the inline <head> script sets it pre-paint.
function notify(id: F1TeamId) {
  document.documentElement.dataset.f1Team = id;
  listeners.forEach((listener) => listener());
}

// Registered once so other tabs' selections apply even with no consumer
// mounted. Sync snaps; only a local selection cross-fades.
function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) notify(getSnapshot());
}

if (typeof window !== "undefined") window.addEventListener("storage", onStorage);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): F1TeamId {
  try {
    return findF1Team(localStorage.getItem(STORAGE_KEY)).id;
  } catch {
    return fallback;
  }
}

function getServerSnapshot(): F1TeamId {
  return "red-bull";
}

export function selectF1Team(id: string) {
  const team = findF1Team(id).id;
  if (team === getSnapshot()) return;
  fallback = team;
  try {
    localStorage.setItem(STORAGE_KEY, team);
  } catch {
    // Selection still works when browser storage is unavailable.
  }
  const useMotion = document.documentElement.dataset.theme === "f1"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (useMotion) playF1Pass();

  const applySelection = () => {
    if (team !== getSnapshot()) return;
    notify(team);
    if (!useMotion) return;

    window.scrollTo({ top: 0, behavior: "instant" });
    const hero = document.getElementById("portfolio-hero");
    for (const animation of hero?.getAnimations({ subtree: true }) ?? []) {
      // Reuse each entrance's original keyframes, easing and delay.
      if (animation instanceof CSSAnimation && animation.effect?.getTiming().iterations === 1) {
        animation.currentTime = 0;
      }
    }
  };
  // One composited cross-fade of the whole page, so every token changes together.
  if ("startViewTransition" in document && useMotion) {
    document.startViewTransition(applySelection);
  } else {
    applySelection();
  }
}

export function useF1Team() {
  return findF1Team(useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot));
}
