// Bulletproof cassette deck audio engine:
// - Uses a real DOM <audio> element (preload="none", playsinline, loop)
// - Stores playback positions per tape so switching away and back resumes cleanly
// - Uses a monotonic request token so rapid clicks/switches never race
// - Reports buffering/playing/error state back to the UI (no silent swallowing)
// - Plays subtle Web Audio mechanical clicks on deck transport actions

window.TapeAudio = (() => {
  const TRACKS = {
    home: {
      name: "Crossroads — Purrple Cat",
      src: "sound/tape-home.mp3?v=3",
      volume: 0.75,
    },
    projects: {
      name: "Study and Relax — Kevin MacLeod",
      src: "sound/tape-projects.mp3?v=2",
      volume: 0.75,
    },
    activity: {
      name: "Lofi Cocktail Bar — Alex Morgan",
      src: "sound/tape-activity.mp3?v=2",
      volume: 0.75,
    },
    other: {
      name: "City Life — Artificial.Music",
      src: "sound/tape-other.mp3?v=2",
      volume: 0.75,
    },
  };

  let ctx = null;
  let enabled = false;
  let playing = true;
  let currentTapeId = "home";
  let opToken = 0;
  let fadeTimer = null;
  let statusCallback = null;
  const savedTimes = {};

  // Single real DOM <audio> element for rock-solid cross-browser reliability
  const player = document.createElement("audio");
  player.id = "tapeAudio";
  player.loop = true;
  player.preload = "none";
  player.playsInline = true;
  player.volume = 0.75;
  player.hidden = true;
  document.body.appendChild(player);

  let loadedTapeId = null;

  function emitStatus(status, detail) {
    if (typeof statusCallback === "function") {
      statusCallback(status, detail);
    }
  }

  player.addEventListener("playing", () => {
    if (enabled && playing) emitStatus("playing");
  });

  player.addEventListener("waiting", () => {
    if (enabled && playing) emitStatus("loading");
  });

  player.addEventListener("error", () => {
    if (enabled && playing) {
      const code = player.error ? player.error.code : "unknown";
      console.warn("[TapeAudio] playback error:", code, player.src);
      emitStatus("error", `Audio error (${code})`);
    }
  });

  function clearFade() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function fadeTo(targetVol, durationMs, onDone) {
    clearFade();
    const startVol = player.volume;
    const delta = targetVol - startVol;
    if (Math.abs(delta) < 0.01 || durationMs <= 0) {
      player.volume = Math.max(0, Math.min(1, targetVol));
      if (onDone) onDone();
      return;
    }
    const steps = Math.max(1, Math.round(durationMs / 25));
    let i = 0;
    fadeTimer = setInterval(() => {
      i += 1;
      const t = Math.min(1, i / steps);
      player.volume = Math.max(0, Math.min(1, startVol + delta * t));
      if (i >= steps) {
        clearFade();
        if (onDone) onDone();
      }
    }, 25);
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  }

  function applyState() {
    const token = ++opToken;
    const track = TRACKS[currentTapeId] || TRACKS.home;

    // Remember current position before switching or pausing
    if (loadedTapeId && Number.isFinite(player.currentTime) && player.currentTime > 0) {
      savedTimes[loadedTapeId] = player.currentTime;
    }

    if (!enabled || !playing) {
      fadeTo(0, 180, () => {
        if (token !== opToken) return;
        player.pause();
        player.volume = track.volume;
      });
      emitStatus("off");
      return;
    }

    // Load new track if needed
    const needsSwitch = loadedTapeId !== currentTapeId;
    if (needsSwitch) {
      clearFade();
      player.pause();
      loadedTapeId = currentTapeId;
      player.src = track.src;
      player.load();
      const resumeAt = savedTimes[currentTapeId] || 0;
      if (resumeAt > 0.5) {
        const restore = () => {
          if (token !== opToken) return;
          try {
            player.currentTime = Math.min(resumeAt, Math.max(0, (player.duration || resumeAt) - 1));
          } catch (_) {}
        };
        if (player.readyState >= 1) restore();
        else player.addEventListener("loadedmetadata", restore, { once: true });
      }
    }

    // Set audible volume immediately (never leave stuck at 0!)
    player.volume = track.volume;
    emitStatus(player.readyState >= 3 ? "playing" : "loading");

    const playPromise = player.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (token !== opToken) return;
          player.volume = track.volume;
          emitStatus("playing");
        })
        .catch((err) => {
          if (token !== opToken) return;
          // Ignore harmless AbortError caused by rapid switching
          if (err && err.name === "AbortError") return;
          console.warn("[TapeAudio] play() rejected:", err);
          enabled = false;
          emitStatus("error", err && err.name ? err.name : "Playback blocked");
        });
    }
  }

  return {
    getTrackName(id) {
      return (TRACKS[id] || TRACKS.home).name;
    },

    onStatus(fn) {
      statusCallback = fn;
    },

    configure(tapeId, isPlaying, isEnabled) {
      if (TRACKS[tapeId]) currentTapeId = tapeId;
      playing = Boolean(isPlaying);
      enabled = Boolean(isEnabled);
      if (enabled) {
        const ac = ensureContext();
        if (ac && ac.state === "suspended") ac.resume().catch(() => {});
      }
      applyState();
    },

    setEnabled(val) {
      this.configure(currentTapeId, playing, val);
    },

    setPlaying(val) {
      this.configure(currentTapeId, val, enabled);
    },

    setTape(id) {
      this.configure(id, playing, enabled);
    },

    playClick() {
      if (!enabled) return;
      const ac = ensureContext();
      if (!ac) return;
      if (ac.state === "suspended") ac.resume().catch(() => {});
      const now = ac.currentTime;

      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.07);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.085);

      const len = Math.floor(ac.sampleRate * 0.028);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1800;
      bp.Q.value = 1.6;
      const ng = ac.createGain();
      ng.gain.value = 0.16;
      src.connect(bp);
      bp.connect(ng);
      ng.connect(ac.destination);
      src.start(now);
    },
  };
})();
