// Shared by the initial F1 intro and user-triggered replays.
let audio: HTMLAudioElement | null = null;

/** Creates the shared element so the mp3 is cached before the first switch. */
export function primeF1Pass() {
  if (audio) return audio;
  audio = new Audio("/sounds/f1-pass.mp3");
  audio.preload = "auto";
  audio.volume = 0.35;
  return audio;
}

export function playF1Pass() {
  const clip = primeF1Pass();
  clip.currentTime = 0;
  clip.play().catch(() => {});
}
