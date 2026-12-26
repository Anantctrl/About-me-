// Fast, reliable cassette deck audio engine:
// - 4 real DOM <audio> elements mounted in a hidden container (loop, playsinline)
// - Smart sequential background preloader: loads the active tape FIRST after paint,
//   then the other 3 compact (~1-1.7 MB) tracks one-by-one so images never lag
//   and clicking Sound on / switching tapes plays instantaneously
// - Monotonic token guard eliminates rapid-click / swap race conditions
// - Subtle Web Audio mechanical latch click on deck buttons

window.TapeAudio = (() => {
  const TRACKS = {
    home: {
      name: "Crossroads — Purrple Cat",
      src: "sound/tape-home.mp3?v=5",
      volume: 0.85,
    },
    projects: {
      name: "Study and Relax — Kevin MacLeod",
      src: "sound/tape-projects.mp3?v=5",
      volume: 0.9,
    },
    activity: {
      name: "Lofi Cocktail Bar — Alex Morgan",
      src: "sound/tape-activity.mp3?v=5",
      volume: 0.78,
    },
    other: {
      name: "City Life — Artificial.Music",
      src: "sound/tape-other.mp3?v=5",
      volume: 0.85,
    },
  };

  let ctx = null;
  let enabled = false;
  let playing = true;
  let currentTapeId = "home";
  let opToken = 0;
  let statusCallback = null;
  let preloadStarted = false;

  const pool = document.createElement("div");
  pool.id = "audioPool";
  pool.hidden = true;
  document.body.appendChild(pool);

  const elements = {};

  function getPlayer(id) {
    if (elements[id]) return elements[id];
    const track = TRACKS[id];
    if (!track) return null;
    const el = document.createElement("audio");
    el.id = `tapeAudio-${id}`;
    el.src = track.src;
    el.loop = true;
    el.preload = "none";
    el.playsInline = true;
    el.volume = track.volume;

    el.addEventListener("playing", () => {
      if (enabled && playing && id === currentTapeId) {
        emitStatus("playing");
      }
    });
    el.addEventListener("waiting", () => {
      if (enabled && playing && id === currentTapeId) {
        emitStatus("loading");
      }
    });
    el.addEventListener("error", () => {
      if (enabled && playing && id === currentTapeId) {
        const code = el.error ? el.error.code : "unknown";
        console.warn("[TapeAudio] playback error:", code, el.src);
        emitStatus("error", `Audio error (${code})`);
      }
    });

    pool.appendChild(el);
    elements[id] = el;
    return el;
  }

  function emitStatus(status, detail) {
    if (typeof statusCallback === "function") {
      statusCallback(status, detail);
    }
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  }

  // Sequentially preload tracks so the active tape finishes first and
  // zero parallel range requests fight each other or slow down images.
  function preloadSequentially(order) {
    if (order.length === 0) return;
    const id = order[0];
    const rest = order.slice(1);
    const el = getPlayer(id);
    if (!el) {
      preloadSequentially(rest);
      return;
    }
    if (el.readyState >= 3) {
      preloadSequentially(rest);
      return;
    }

    let advanced = false;
    const next = () => {
      if (advanced) return;
      advanced = true;
      preloadSequentially(rest);
    };

    el.addEventListener("canplaythrough", next, { once: true });
    el.addEventListener("error", next, { once: true });
    el.preload = "auto";
    el.load();
    // Move to the next track after 4.5s max even on slow networks
    setTimeout(next, 4500);
  }

  function applyState() {
    const token = ++opToken;

    // Pause all non-active tracks immediately
    Object.keys(elements).forEach((id) => {
      const el = elements[id];
      if (!enabled || !playing || id !== currentTapeId) {
        if (!el.paused) el.pause();
      }
    });

    if (!enabled || !playing) {
      emitStatus("off");
      return;
    }

    const track = TRACKS[currentTapeId] || TRACKS.home;
    const activeEl = getPlayer(currentTapeId);
    if (!activeEl) return;

    activeEl.preload = "auto";
    activeEl.volume = track.volume;
    emitStatus(activeEl.readyState >= 3 ? "playing" : "loading");

    const playPromise = activeEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          if (token !== opToken) return;
          activeEl.volume = track.volume;
          emitStatus("playing");
        })
        .catch((err) => {
          if (token !== opToken) return;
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

    preloadAll(priorityId) {
      if (preloadStarted) return;
      preloadStarted = true;
      const allIds = Object.keys(TRACKS);
      const order = [
        ...(TRACKS[priorityId] ? [priorityId] : []),
        ...allIds.filter((id) => id !== priorityId),
      ];
      preloadSequentially(order);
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
