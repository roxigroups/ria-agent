const VISITOR_STORAGE_KEY = "ria-voice-visitor";

export function loadSavedVisitor() {
  try {
    return JSON.parse(localStorage.getItem(VISITOR_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

export function saveVisitor(visitor) {
  try {
    localStorage.setItem(VISITOR_STORAGE_KEY, JSON.stringify(visitor));
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function validateCallVisitor(name, phone, dialCode = "+91") {
  const trimmedName = (name || "").trim().slice(0, 60);
  if (trimmedName.length < 2) {
    return { error: "Please enter your name." };
  }

  const digits = (phone || "").replace(/\D/g, "");
  if (!digits) {
    return { error: "Please enter your mobile number." };
  }

  const cleanDial = dialCode && dialCode.startsWith("+") ? dialCode : "+91";

  if (cleanDial === "+91") {
    const national =
      digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(national)) {
      return { error: "Please enter a valid 10-digit mobile number." };
    }
    return {
      visitor: {
        name: trimmedName,
        phone: `+91${national}`,
        nationalPhone: national,
        dialCode: "+91",
      },
    };
  }

  if (digits.length < 6 || digits.length > 15) {
    return { error: "Please enter a valid phone number (6–15 digits)." };
  }

  return {
    visitor: {
      name: trimmedName,
      phone: `${cleanDial}${digits}`,
      nationalPhone: digits,
      dialCode: cleanDial,
    },
  };
}

export function formatCallDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function createTrackAudioMeter(track) {
  if (!track) return null;
  return createMicAudioMeter(new MediaStream([track]));
}

export function createMicAudioMeter(stream) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx || !stream) return null;

  const ctx = new AudioCtx();
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 128;
  analyser.smoothingTimeConstant = 0.72;
  source.connect(analyser);

  const bins = new Uint8Array(analyser.frequencyBinCount);

  return {
    getLevel() {
      analyser.getByteFrequencyData(bins);
      let sum = 0;
      for (let i = 0; i < bins.length; i++) {
        sum += bins[i];
      }
      return Math.min(1, sum / (bins.length * 140));
    },
    getBins() {
      analyser.getByteFrequencyData(bins);
      return bins;
    },
    destroy() {
      try {
        source.disconnect();
        analyser.disconnect();
        ctx.close();
      } catch {
        // Ignore cleanup errors
      }
    },
  };
}
