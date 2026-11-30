
const STORAGE_KEY = "beyondos-sound-v1";

let audioContext = null;

let soundEnabled = false;

try {
  soundEnabled =
    localStorage.getItem(STORAGE_KEY) === "true";
} catch {
  soundEnabled = false;
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);

  try {
    localStorage.setItem(
      STORAGE_KEY,
      String(soundEnabled)
    );
  } catch {
    // Continue without persistent storage.
  }

  return soundEnabled;
}

function getAudioContext() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      window.webkitAudioContext;

    if (!AudioContextClass) return null;

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }

    return audioContext;
  } catch {
    return null;
  }
}

function playTone(
  frequency,
  duration = 0.08,
  type = "sine",
  volume = 0.035,
  delay = 0
) {
  if (!soundEnabled) return;

  const context = getAudioContext();

  if (!context) return;

  try {
    const oscillator =
      context.createOscillator();

    const gain = context.createGain();

    const startTime =
      context.currentTime + delay;

    oscillator.type = type;

    oscillator.frequency.setValueAtTime(
      frequency,
      startTime
    );

    gain.gain.setValueAtTime(
      0.001,
      startTime
    );

    gain.gain.linearRampToValueAtTime(
      volume,
      startTime + 0.005
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      startTime + duration
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start(startTime);

    oscillator.stop(
      startTime + duration + 0.01
    );

    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  } catch {
    // Audio errors must not interrupt the terminal.
  }
}

// KEYBOARD CLICK

export function playKeySound() {
  playTone(
    650 + Math.random() * 250,
    0.025,
    "triangle",
    0.018
  );
}

// COMMAND EXECUTION

export function playCommandSound() {
  playTone(440, 0.07, "sine", 0.035);
  playTone(660, 0.09, "sine", 0.035, 0.07);
}

// INVALID COMMAND

export function playErrorSound() {
  playTone(220, 0.12, "triangle", 0.04);
  playTone(150, 0.15, "triangle", 0.04, 0.12);
}

// ACHIEVEMENT UNLOCKED

export function playAchievementSound() {
  const notes = [
    523.25,
    659.25,
    783.99,
    1046.50
  ];

  notes.forEach((frequency, index) => {
    playTone(
      frequency,
      0.20,
      "sine",
      0.045,
      index * 0.12
    );
  });
}

// HACKING SIMULATION

export function playHackSound() {
  const notes = [
    180,
    260,
    340,
    420,
    580,
    820
  ];

  notes.forEach((frequency, index) => {
    playTone(
      frequency,
      0.10,
      "triangle",
      0.025,
      index * 0.13
    );
  });
}

// SYSTEM STARTUP

export function playBootSound() {
  playTone(220, 0.20, "sine", 0.04);
  playTone(440, 0.20, "sine", 0.04, 0.18);
  playTone(880, 0.35, "sine", 0.04, 0.36);
}

// ENABLE / DISABLE SOUND

export function toggleSound() {
  const enabled = setSoundEnabled(
    !soundEnabled
  );

  if (enabled) {
    playCommandSound();
  }

  return enabled;
}
