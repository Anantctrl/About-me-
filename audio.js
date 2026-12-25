// Cassette deck audio engine: plays real MP3 tracks for Tapes A-D with smooth
// crossfading, seamless looping, and Web Audio synthesized mechanical clicks.
// Audio files are loaded on demand (preload="none") so they never slow down page navigation.

window.TapeAudio = (() => {
  const TRACKS = {
    home: {
      name: "Crossroads — Purrple Cat",
      src: "sound/tape-home.mp3?v=3",
      volume: 0.72,
    },
    projects: {
      name: "Study and Relax — Kevin MacLeod",
      src: "sound/tape-projects.mp3?v=2",
      volume: 0.72,
    },
    activity: {
      name: "Lofi Cocktail Bar — Alex Morgan",
      src: "sound/tape-activity.mp3?v=2",
      volume: 0.72,
    },
    other: {
      name: "City Life — Artificial.Music",
      src: "sound/tape-other.mp3?v=2",
      volume: 0.72,
    },
  };

  let ctx = null;
  let enabled = false;
  let playing = true;
  let currentTapeId = "home";

  const elements = {};
  const fadeTimers = {};

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  }

  function getAudioEl(id) {
    if (elements[id]) return elements[id];
    const track = TRACKS[id];
    if (!track) return null;
    const el = new Audio();
    el.src = track.src;
    el.loop = true;
    el.preload = "none";
    el.volume = 0;
    elements[id] = el;
    return el;
  }

  function fadeVolume(id, target, durationMs = 420) {
    const el = elements[id];
    if (!el) return;
    if (fadeTimers[id]) {
      clearInterval(fadeTimers[id]);
      delete fadeTimers[id];
    }

    const start = el.volume;
    const delta = target - start;
    if (Math.abs(delta) < 0.005) {
      el.volume = Math.max(0, Math.min(1, target));
      if (target === 0 && !el.paused) el.pause();
      return;
    }

    const steps = Math.max(1, Math.round(durationMs / 25));
    let count = 0;
    fadeTimers[id] = setInterval(() => {
      count += 1;
      const t = Math.min(1, count / steps);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      el.volume = Math.max(0, Math.min(1, start + delta * eased));
      if (count >= steps) {
        clearInterval(fadeTimers[id]);
        delete fadeTimers[id];
        if (target === 0 && !el.paused) el.pause();
      }
    }, 25);
  }

  function syncAudio() {
    if (!enabled) {
      // Only pause elements that have already been created
      Object.keys(elements).forEach((id) => fadeVolume(id, 0, 260));
      return;
    }

    Object.keys(TRACKS).forEach((id) => {
      const shouldPlay = enabled && playing && id === currentTapeId;
      if (shouldPlay) {
        const el = getAudioEl(id);
        if (!el) return;
        const p = el.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            fadeVolume(id, TRACKS[id].volume, 420);
          }).catch(() => {});
        } else {
          fadeVolume(id, TRACKS[id].volume, 420);
        }
      } else if (elements[id]) {
        fadeVolume(id, 0, 280);
      }
    });
  }

  return {
    getTrackName(id) {
      return (TRACKS[id] || TRACKS.home).name;
    },

    setEnabled(val) {
      enabled = Boolean(val);
      if (enabled) {
        const ac = ensureContext();
        if (ac && ac.state === "suspended") ac.resume();
      }
      syncAudio();
    },

    setPlaying(val) {
      playing = Boolean(val);
      syncAudio();
    },

    setTape(id) {
      if (!TRACKS[id]) return;
      currentTapeId = id;
      syncAudio();
    },

    playClick() {
      if (!enabled) return;
      const ac = ensureContext();
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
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
