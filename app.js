(() => {
  const DATA = window.SITE_DATA;
  const appEl = document.getElementById("app");
  const rackEl = document.getElementById("rack");
  const sideContainer = document.getElementById("sideContainer");
  const counterEl = document.getElementById("deckCounter");
  const deckCassette = document.getElementById("deckCassette");
  const deckShell = document.getElementById("deckShell");
  const deckBand = document.getElementById("deckBand");
  const deckBandSquare = document.getElementById("deckBandSquare");
  const deckTapeTitle = document.getElementById("deckTapeTitle");
  const deckTapeJp = document.getElementById("deckTapeJp");
  const btnPrev = document.getElementById("btnPrev");
  const btnPlay = document.getElementById("btnPlay");
  const btnStop = document.getElementById("btnStop");
  const btnNext = document.getElementById("btnNext");
  const soundToggle = document.getElementById("soundToggle");
  const dialog = document.getElementById("projectDialog");
  const dialogCode = document.getElementById("dialogCode");
  const dialogBody = document.getElementById("dialogBody");
  const dialogClose = document.getElementById("dialogClose");

  let activeId = "home";
  let isPlaying = true;
  let isFast = false;
  let isSwapping = false;
  let counterVal = 1;
  let lastFrame = performance.now();

  /* ===========================
     WEB AUDIO: LO-FI CASSETTE ENGINE (audio.js)
     =========================== */
  const audio = window.TapeAudio;
  let soundEnabled = false;

  function playClick() {
    if (audio) audio.playClick();
  }

  function updateSoundTooltip() {
    if (!audio) return;
    soundToggle.title = soundEnabled
      ? `Now playing: ${audio.getTrackName(activeId)}`
      : `Turn on music (${audio.getTrackName(activeId)})`;
  }

  function updateSoundUI(status, detail) {
    if (status === "loading" && soundEnabled && isPlaying) {
      soundToggle.textContent = "Loading…";
      soundToggle.setAttribute("aria-pressed", "true");
    } else if (status === "error") {
      soundEnabled = false;
      soundToggle.textContent = "Sound off";
      soundToggle.setAttribute("aria-pressed", "false");
      soundToggle.title = detail ? `Retry audio (${detail})` : "Retry audio";
      return;
    } else {
      soundToggle.textContent = soundEnabled ? "Sound on" : "Sound off";
      soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    }
    updateSoundTooltip();
  }

  if (audio && typeof audio.onStatus === "function") {
    audio.onStatus(updateSoundUI);
  }

  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled && !isPlaying) {
      // Clicking Sound on while stopped automatically resumes playback so user hears music immediately
      isPlaying = true;
      appEl.classList.add("is-playing");
      btnPlay.classList.add("down");
      btnPlay.setAttribute("aria-pressed", "true");
      btnStop.classList.remove("down");
      btnStop.setAttribute("aria-pressed", "false");
      const ghostText = rackEl.querySelector(".tape.in-deck .ghost-text");
      if (ghostText) ghostText.textContent = "Now playing";
    }
    updateSoundUI(soundEnabled ? "loading" : "off");
    if (audio) {
      audio.configure(activeId, isPlaying, soundEnabled);
      if (soundEnabled) playClick();
    }
  });

  /* ===========================
     HELPERS & ESCAPING
     =========================== */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTape(id) {
    return DATA.tapes.find((t) => t.id === id) || DATA.tapes[0];
  }

  function syncDeckVisuals(tape) {
    deckShell.setAttribute("fill", tape.shell);
    deckBand.setAttribute("fill", tape.band);
    deckBandSquare.setAttribute("fill", tape.band);
    deckTapeTitle.textContent = `${tape.letter} ${tape.name}`;
    deckTapeJp.textContent = tape.jp;
    document.title =
      tape.id === "home"
        ? `${DATA.profile.displayName} · ${DATA.profile.username}`
        : `${tape.name} · ${DATA.profile.displayName}`;
  }

  function syncPlaybackState() {
    appEl.classList.toggle("is-playing", isPlaying || isFast);
    appEl.classList.toggle("is-fast", isFast);
    btnPlay.classList.toggle("down", isPlaying);
    btnPlay.setAttribute("aria-pressed", String(isPlaying));
    btnStop.classList.toggle("down", !isPlaying);
    btnStop.setAttribute("aria-pressed", String(!isPlaying));

    const ghostText = rackEl.querySelector(".tape.in-deck .ghost-text");
    if (ghostText) {
      ghostText.textContent = isPlaying || isFast ? "Now playing" : "Paused";
    }
    if (audio) audio.configure(activeId, isPlaying, soundEnabled);
    updateSoundTooltip();
  }

  /* ===========================
     RACK RENDERING
     =========================== */
  function renderRack() {
    rackEl.innerHTML = DATA.tapes
      .map((t) => {
        const isInDeck = t.id === activeId;
        const statusLabel = isPlaying || isFast ? "Now playing" : "Paused";
        return `
          <button
            type="button"
            class="tape${isInDeck ? " in-deck" : ""}"
            data-tape-id="${esc(t.id)}"
            style="--shell: ${esc(t.shell)}; --band: ${esc(t.band)}; --tilt: ${esc(t.tilt)};"
            aria-current="${isInDeck ? "page" : "false"}"
          >
            <span class="tape-body">
              <span class="tape-label">
                <span class="tape-band">${esc(t.letter)} <span class="tape-label-text">${esc(t.name)}</span></span>
                <span class="tape-reels" aria-hidden="true"><i></i><i></i></span>
              </span>
              <span class="tape-ghost" aria-hidden="true">
                <span class="ghost-reels"><i></i><i></i></span>
                <span class="ghost-text">${statusLabel}</span>
              </span>
            </span>
            <span class="tape-jp">${esc(t.jp)}</span>
          </button>
        `;
      })
      .join("");

    rackEl.querySelectorAll(".tape").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tapeId;
        if (target === activeId) {
          togglePlay(!isPlaying);
        } else {
          selectTape(target);
        }
      });
    });
  }

  /* ===========================
     SIDE CONTENT TEMPLATES
     =========================== */
  function renderHome() {
    const p = DATA.profile;
    const otherTapes = DATA.tapes.filter((t) => t.id !== "home");
    return `
      <header class="side-head" data-in>
        <h1 class="big big-name">${esc(p.displayName)}<span class="hanko" title="${esc(p.hankoTitle)}" aria-hidden="true">${esc(p.hanko)}</span><span class="sr-only"> (${esc(p.username)})</span></h1>
      </header>

      <div class="side">
        <div class="intro" data-in>
          <div class="intro-meta">
            <span class="handle">@${esc(p.username)}</span>
            <span>${esc(p.alias)} · ${esc(p.location)}</span>
          </div>
          <p><strong>${esc(p.education.degree)}</strong> at ${esc(p.education.college)} (<strong>CGPA ${esc(p.education.cgpa)}</strong>). Building Agentic AI, real-time voice pipelines, and full-stack software.</p>
          <p>Key projects include a full-duplex <strong>Voice-Agent</strong> with a containerized Google Antigravity bridge (702→231 ms warm TTFA, 3-tier router, AckMessageQueue, 63× faster de-echo), a framework-free <strong>reACT-Tools-Agent</strong> (Reason → Act → Observe, Groq API, loop detection &amp; offline tests), a hierarchical <strong>Meta-AI Agent</strong>, and a dual-DB Spring Boot + React command platform (<strong>CMP</strong>).</p>
          <p>${p.publicRepos} public GitHub repos · ${p.contributionsLastYear} contributions last year · Languages: ${p.spokenLanguages.join(" & ")}.</p>
          <ul class="skills" aria-label="Technical skills">
            ${p.skills.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </div>

        <div class="note-wrap" data-in>
          <p class="note">
            Most good commits arrive late at night
            <svg class="scribble" viewBox="0 0 280 18" aria-hidden="true" preserveAspectRatio="none">
              <path d="M2 10 Q 74 4, 148 9 T 278 7" fill="none" stroke="#7aa36b" stroke-width="2.6" stroke-linecap="round" />
              <path d="M8 14 Q 88 9, 166 13 T 274 11" fill="none" stroke="#7aa36b" stroke-width="1.8" stroke-linecap="round" opacity="0.82" />
            </svg>
          </p>
        </div>

        <figure data-in style="margin:0;">
          <img
            src="img/home_station.jpg"
            alt="Hand-drawn Japanese commuter train station at dusk"
            class="art"
            loading="eager"
          />
        </figure>

        <div class="two" data-in>
          <section>
            <h2 class="h">Education</h2>
            <ul class="plain">
              ${DATA.highlights
                .map(
                  (h) => `
                <li>
                  <strong>${esc(h.title)}</strong>
                  <span class="meta">${esc(h.meta)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </section>

          <section>
            <h2 class="h">Say hello</h2>
            <ul class="plain links">
              ${DATA.links
                .map((l) => {
                  const attrs =
                    l.external === false
                      ? ""
                      : ' target="_blank" rel="noopener noreferrer"';
                  return `
                <li>
                  <a href="${esc(l.url)}"${attrs}>${esc(l.label)}</a>
                </li>`;
                })
                .join("")}
            </ul>
          </section>
        </div>

        <section data-in>
          <h2 class="h">On the other tapes</h2>
          <ul class="tracks">
            ${otherTapes
              .map(
                (t) => `
              <li>
                <button type="button" class="track-row" data-jump-tape="${esc(t.id)}">
                  <span class="num">${esc(t.letter)}</span>
                  <span class="track-main"><span class="track-title">${esc(t.name)}</span></span>
                  <span class="track-end jp">${esc(t.jp)}</span>
                </button>
              </li>`
              )
              .join("")}
          </ul>
        </section>
      </div>
    `;
  }

  function renderProjects() {
    return `
      <header class="side-head" data-in>
        <h1 class="big">Projects</h1>
      </header>

      <div class="side">
        <div class="grid">
          ${DATA.projects
            .map(
              (p, i) => `
            <button type="button" class="card" data-project-index="${i}" data-in>
              <div class="card-art-wrap">
                <img src="${esc(p.img)}" alt="${esc(p.title)} illustration" class="art" decoding="async" />
              </div>
              <div class="card-meta">
                <span class="code">${esc(p.code)}</span>
                <span>${esc(p.tag)}</span>
              </div>
              <h2 class="card-title">${esc(p.title)}</h2>
              <p class="card-desc">${esc(p.subtitle)}</p>
            </button>`
            )
            .join("")}
        </div>

        <section data-in>
          <h2 class="h">B-sides &amp; more</h2>
          <ul class="tracks">
            ${DATA.bsides
              .map((b) =>
                b.url
                  ? `
              <li>
                <a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer" class="track-row">
                  <span class="num">${esc(b.num)}</span>
                  <span class="track-main">
                    <span class="track-title">${esc(b.title)}</span>
                    <span class="track-sub">${esc(b.desc)}</span>
                  </span>
                  <span class="track-end">${esc(b.meta)} ↗</span>
                </a>
              </li>`
                  : `
              <li>
                <div class="track-row track-static">
                  <span class="num">${esc(b.num)}</span>
                  <span class="track-main">
                    <span class="track-title">${esc(b.title)}</span>
                    <span class="track-sub">${esc(b.desc)}</span>
                  </span>
                  <span class="track-end">${esc(b.meta)}</span>
                </div>
              </li>`
              )
              .join("")}
          </ul>
        </section>
      </div>
    `;
  }

  function renderActivity() {
    return `
      <header class="side-head" data-in>
        <h1 class="big">Activity</h1>
      </header>

      <div class="side">
        <img
          src="img/pubs_kissa.jpg"
          alt="Hand-drawn kissaten cafe table with coffee and cassette tapes"
          class="art pubs-art"
          data-in
        />

        <div class="jcard" data-in>
          <div class="jcard-head">
            <span>Side C</span>
            <span class="jp">記録</span>
          </div>
          <ul class="tracks pub-list">
            ${DATA.activity
              .map((a) =>
                a.url
                  ? `
              <li>
                <a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" class="track-row">
                  <span class="num">${esc(a.num)}</span>
                  <span class="track-main">
                    <span class="track-title">${esc(a.title)}</span>
                    <span class="track-sub">${esc(a.meta)}</span>
                  </span>
                  <span class="track-end">${esc(a.badge)}</span>
                </a>
              </li>`
                  : `
              <li>
                <div class="track-row track-static">
                  <span class="num">${esc(a.num)}</span>
                  <span class="track-main">
                    <span class="track-title">${esc(a.title)}</span>
                    <span class="track-sub">${esc(a.meta)}</span>
                  </span>
                  <span class="track-end">${esc(a.badge)}</span>
                </div>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function renderOther() {
    const p = DATA.profile;
    const totalBytes = DATA.other.languages.reduce((acc, l) => acc + l.bytes, 0);
    return `
      <header class="side-head" data-in>
        <h1 class="big">Other stuff</h1>
      </header>

      <div class="side">
        <img
          src="img/other_rooftop.jpg"
          alt="Hand-drawn Japanese rooftop with water tower, laundry, and cassette player"
          class="art"
          data-in
        />

        <div class="three" data-in>
          <section>
            <h2 class="h">Profile &amp; contact</h2>
            <ul class="plain">
              <li>
                <strong><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.displayName)}</a></strong>
                <span class="meta">@${esc(p.username)} · ${esc(p.alias)}</span>
              </li>
              <li>
                <strong>${esc(p.education.degree)} · CGPA ${esc(p.education.cgpa)}</strong>
                <span class="meta">${esc(p.education.college)}</span>
              </li>
              <li>
                <strong>${esc(p.location)}</strong>
                <span class="meta">Languages: ${p.spokenLanguages.join(" · ")}</span>
              </li>
              <li>
                <strong><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></strong>
                <span class="meta">${p.publicRepos} public repos · ${p.contributionsLastYear} contributions last year</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 class="h">Achievements</h2>
            <ul class="plain">
              ${p.achievements
                .map(
                  (a) => `
                <li>
                  <strong>${esc(a.name)}</strong>
                  <span class="meta">${esc(a.note)}</span>
                </li>`
                )
                .join("")}
              <li>
                <strong>${esc(p.orgContext)}</strong>
                <span class="meta">Contribution org via Windows-MCP</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 class="h">Languages</h2>
            <div class="lang-bar" aria-label="Language distribution across non-fork repositories">
              ${DATA.other.languages
                .map(
                  (l) =>
                    `<div title="${esc(l.name)}: ${Math.round((l.bytes / totalBytes) * 100)}%" style="width:${(l.bytes / totalBytes) * 100}%; background:${esc(l.color)};"></div>`
                )
                .join("")}
            </div>
            <ul class="plain" style="margin-top:16px;">
              ${DATA.other.languages
                .map(
                  (l) => `
                <li>
                  <strong><span class="lang-dot" style="background:${esc(l.color)}; margin-right:8px;"></span>${esc(l.name)}</strong>
                  <span class="meta">${esc(l.detail)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </section>
        </div>
      </div>
    `;
  }

  function renderSide(id) {
    if (id === "projects") sideContainer.innerHTML = renderProjects();
    else if (id === "activity") sideContainer.innerHTML = renderActivity();
    else if (id === "other") sideContainer.innerHTML = renderOther();
    else sideContainer.innerHTML = renderHome();

    // Wire cross-tape jumps
    sideContainer.querySelectorAll("[data-jump-tape]").forEach((el) => {
      el.addEventListener("click", () => selectTape(el.dataset.jumpTape));
    });

    // Wire project cards -> dialog modal
    sideContainer.querySelectorAll("[data-project-index]").forEach((el) => {
      el.addEventListener("click", () => openProject(Number(el.dataset.projectIndex)));
    });

    // Staggered entrance animation
    const items = sideContainer.querySelectorAll("[data-in]");
    items.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.add("is-in");
      }, 45 * idx + 20);
    });
  }

  /* ===========================
     PROJECT MODAL
     =========================== */
  function openProject(idx) {
    const p = DATA.projects[idx];
    if (!p) return;
    playClick();

    const total = p.languages.reduce((acc, l) => acc + l.bytes, 0) || 1;
    dialogCode.textContent = `${p.code} · ${p.tag}`;
    dialogBody.innerHTML = `
      <img src="${esc(p.img)}" alt="${esc(p.title)} illustration" class="art sheet-art" />
      <h2 class="big small-big" id="dialogTitle">${esc(p.title)}</h2>
      <p class="sheet-sub">${esc(p.subtitle)}</p>
      <p class="sheet-text">${esc(p.summary)}</p>
      <ul class="sheet-highlights">
        ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>
      <dl class="sheet-facts">
        ${p.facts
          .map(
            (f) => `
          <div>
            <dt>${esc(f.label)}</dt>
            <dd>${esc(f.value)}</dd>
          </div>`
          )
          .join("")}
      </dl>
      <div>
        <div class="lang-bar">
          ${p.languages
            .map(
              (l) =>
                `<div title="${esc(l.name)}: ${Math.round((l.bytes / total) * 100)}%" style="width:${(l.bytes / total) * 100}%; background:${esc(l.color)};"></div>`
            )
            .join("")}
        </div>
        <div class="lang-legend">
          ${p.languages
            .map(
              (l) =>
                `<span><i class="lang-dot" style="background:${esc(l.color)};"></i>${esc(l.name)} ${Math.max(1, Math.round((l.bytes / total) * 100))}%</span>`
            )
            .join("")}
        </div>
      </div>
      <div class="sheet-links">
        ${p.links
          .map(
            (l) =>
              `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`
          )
          .join("")}
      </div>
    `;
    dialog.showModal();
  }

  dialogClose.addEventListener("click", () => {
    playClick();
    dialog.close();
  });

  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (clickedOutside) {
      playClick();
      dialog.close();
    }
  });

  /* ===========================
     TAPE SWAP ANIMATION
     =========================== */
  function animateCassette(fromY, toY, duration, easing) {
    return new Promise((resolve) => {
      if (typeof deckCassette.animate !== "function") {
        deckCassette.setAttribute("transform", `translate(0, ${toY})`);
        resolve();
        return;
      }
      const anim = deckCassette.animate(
        [
          { transform: `translate(0px, ${fromY}px)` },
          { transform: `translate(0px, ${toY}px)` },
        ],
        {
          duration,
          easing,
          fill: "forwards",
        }
      );
      anim.onfinish = () => {
        deckCassette.style.transform = `translate(0px, ${toY}px)`;
        resolve();
      };
    });
  }

  async function selectTape(nextId, options = { updateHash: true }) {
    const target = getTape(nextId);
    if (isSwapping || target.id === activeId) return;

    isSwapping = true;
    isFast = true;
    playClick();
    syncPlaybackState();

    // Eject current tape upward quickly
    await animateCassette(0, -170, 170, "cubic-bezier(0.55, 0.055, 0.675, 0.19)");

    activeId = target.id;
    syncDeckVisuals(target);
    if (audio) audio.configure(activeId, isPlaying, soundEnabled);
    updateSoundTooltip();
    renderRack();
    renderSide(activeId);

    if (options.updateHash) {
      history.replaceState(null, "", `#${activeId}`);
    }

    // On narrow screens, gently bring the new heading into view if far below
    if (window.innerWidth <= 1080) {
      setTimeout(() => {
        const h1 = sideContainer.querySelector("h1");
        if (h1 && h1.getBoundingClientRect().top > window.innerHeight * 0.6) {
          h1.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 220);
    } else if (window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    // Drop new tape in with crisp spring overshoot
    await animateCassette(-170, 0, 320, "cubic-bezier(0.18, 1.3, 0.36, 1)");

    isFast = false;
    isPlaying = true;
    isSwapping = false;
    syncPlaybackState();
  }

  function stepTape(delta) {
    const idx = DATA.tapes.findIndex((t) => t.id === activeId);
    const nextIdx = (idx + delta + DATA.tapes.length) % DATA.tapes.length;
    selectTape(DATA.tapes[nextIdx].id);
  }

  function togglePlay(playState) {
    isPlaying = playState;
    playClick();
    syncPlaybackState();
  }

  btnPlay.addEventListener("click", () => togglePlay(true));
  btnStop.addEventListener("click", () => togglePlay(false));
  btnPrev.addEventListener("click", () => stepTape(-1));
  btnNext.addEventListener("click", () => stepTape(1));

  document.querySelectorAll("[data-tape-link]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      selectTape(el.dataset.tapeLink);
    });
  });

  // Keyboard Left/Right navigation between tapes
  window.addEventListener("keydown", (e) => {
    if (dialog.open) return;
    const tag = document.activeElement?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepTape(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepTape(-1);
    }
  });

  // Hash routing sync
  window.addEventListener("hashchange", () => {
    const raw = location.hash.replace(/^#/, "").trim().toLowerCase();
    if (DATA.tapes.some((t) => t.id === raw) && raw !== activeId) {
      selectTape(raw, { updateHash: false });
    }
  });

  /* ===========================
     ANALOG TAPE COUNTER LOOP
     =========================== */
  function tick(now) {
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    if (isFast) {
      counterVal = (counterVal + dt * 42) % 1000;
    } else if (isPlaying) {
      counterVal = (counterVal + dt * 2.5) % 1000;
    }
    const formatted = String(Math.floor(counterVal)).padStart(3, "0");
    if (counterEl.textContent !== formatted) {
      counterEl.textContent = formatted;
    }
    requestAnimationFrame(tick);
  }

  /* ===========================
     INITIAL BOOT
     =========================== */
  const initialHash = location.hash.replace(/^#/, "").trim().toLowerCase();
  if (DATA.tapes.some((t) => t.id === initialHash)) {
    activeId = initialHash;
  }
  syncDeckVisuals(getTape(activeId));
  renderRack();
  renderSide(activeId);
  syncPlaybackState();
  requestAnimationFrame(tick);

  // Quietly preload compact illustrations and then sequentially preload the
  // compressed MP3 tracks (active tape first) so playback is instant with zero lag.
  const preloadMedia = () => {
    const imgs = [
      ...DATA.projects.map((p) => p.img),
      "img/home_station.jpg",
      "img/pubs_kissa.jpg",
      "img/other_rooftop.jpg",
    ];
    imgs.forEach((src) => {
      const i = new Image();
      i.decoding = "async";
      i.src = src;
    });
    if (audio && typeof audio.preloadAll === "function") {
      setTimeout(() => audio.preloadAll(activeId), 350);
    }
  };
  if ("requestIdleCallback" in window) {
    requestIdleCallback(preloadMedia, { timeout: 1200 });
  } else {
    setTimeout(preloadMedia, 450);
  }
})();
