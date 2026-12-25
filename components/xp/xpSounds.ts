let muted = false;

function playAudioFile(src: string, volume = 0.55) {
  if (muted || typeof window === 'undefined') return;
  try {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay restrictions
  }
}

export function isSoundMuted(): boolean {
  return muted;
}

export function toggleSoundMute(): boolean {
  muted = !muted;
  return muted;
}

export function playStartupSound() {
  playAudioFile('/sounds/startup.mp3', 0.65);
}

export function playShutdownSound() {
  playAudioFile('/sounds/shutdown.mp3', 0.6);
}

export function playClickSound() {
  playAudioFile('/sounds/ding.mp3', 0.2);
}

export function playWindowOpenSound() {
  playAudioFile('/sounds/ding.mp3', 0.35);
}

export function playNotifySound() {
  playAudioFile('/sounds/ding.mp3', 0.45);
}

export function playErrorSound() {
  playAudioFile('/sounds/error.mp3', 0.5);
}
