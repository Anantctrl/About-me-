// All profile, repository, commit, language, and achievement data is
// sourced strictly from https://github.com/Anantctrl (verified Dec 2026).

window.SITE_DATA = {
  profile: {
    displayName: "Anant Gupta",
    alias: "ransome_coder",
    username: "Anantctrl",
    url: "https://github.com/Anantctrl",
    email: "anantgggmm@gmail.com",
    location: "PCMC, Pune, India",
    education: {
      degree: "B.Tech — 3rd Year",
      college: "Bharati Vidyapeeth College of Engineering",
      cgpa: "8.01",
    },
    spokenLanguages: ["English", "Hindi"],
    skills: [
      "Agentic AI",
      "Generative AI",
      "Deep Learning",
      "Machine Learning",
      "NLP",
      "LangChain",
      "System Design",
      "Python",
      "Java",
      "TypeScript",
      "Asyncio",
      "WebRTC",
      "Docker",
    ],
    avatar: "https://avatars.githubusercontent.com/u/182420927?v=4",
    hanko: "創",
    hankoTitle: "Anant Gupta (@Anantctrl) · build & create",
    publicRepos: 9,
    followers: 2,
    following: 2,
    stars: 3,
    contributionsLastYear: 96,
    joined: "Sep 22, 2024",
    orgContext: "@CursorTouch",
    achievements: [
      { name: "Pull Shark", note: "Merged pull requests on GitHub" },
      { name: "YOLO", note: "Merged a pull request without review" },
      { name: "Quickdraw", note: "Closed an issue or PR within 5 minutes" },
    ],
  },

  tapes: [
    {
      id: "home",
      letter: "A",
      name: "Home",
      jp: "ようこそ",
      shell: "#2b2a25",
      band: "#c4552d",
      tilt: "-2.5deg",
      freq: 220, // subtle warm A3 drone when sound is enabled
    },
    {
      id: "projects",
      letter: "B",
      name: "Projects",
      jp: "作品",
      shell: "#e9e1cc",
      band: "#a1cde3",
      tilt: "1.8deg",
      freq: 261.63, // C4
    },
    {
      id: "activity",
      letter: "C",
      name: "Activity",
      jp: "記録",
      shell: "#2b2a25",
      band: "#e8c25a",
      tilt: "-1.2deg",
      freq: 293.66, // D4
    },
    {
      id: "other",
      letter: "D",
      name: "Other",
      jp: "いろいろ",
      shell: "#c4552d",
      band: "#8fb08a",
      tilt: "2.4deg",
      freq: 329.63, // E4
    },
  ],

  highlights: [
    {
      title: "B.Tech (3rd Year) · CGPA 8.01",
      meta: "Bharati Vidyapeeth College of Engineering · Pune",
    },
    {
      title: "Voice-Agent — Real-Time Voice AI",
      meta: "Python · 702→231 ms TTFA · 63× de-echo · 105 tests",
    },
    {
      title: "CMP — CopMap Platform",
      meta: "Java · TypeScript · Dual-DB · 33 commits · Nov 2026",
    },
    {
      title: "Docker_experiment — Task Manager API",
      meta: "TypeScript · NestJS · Prisma · 15 commits · Nov 2026",
    },
  ],

  links: [
    {
      label: "Email (anantgggmm@gmail.com)",
      url: "mailto:anantgggmm@gmail.com",
      external: false,
    },
    { label: "GitHub Profile", url: "https://github.com/Anantctrl" },
    {
      label: "Repositories (9)",
      url: "https://github.com/Anantctrl?tab=repositories",
    },
    { label: "CMP", url: "https://github.com/Anantctrl/CMP" },
    { label: "Voice-Agent", url: "https://github.com/Anantctrl/Voice-Agent" },
    {
      label: "Windows-MCP (fork)",
      url: "https://github.com/Anantctrl/Windows-MCP",
    },
  ],

  projects: [
    {
      code: "B1",
      tag: "Java · TypeScript",
      title: "CMP",
      subtitle:
        "CopMap — tactical police command, GPS telemetry & dual-DB operations platform",
      img: "img/proj_cmp.jpg",
      summary:
        "A mission-critical command, control, and coordination platform for law enforcement departments. Built with real-time GPS telemetry tracking and signal freshness evaluation, automated Bandobast, Patrolling, and Nakabandi perimeter management, strict 5-tier chain-of-command workflows, Redis-cached officer directory search, dual-database physical isolation (MySQL + PostgreSQL), and court-admissible tactical PDF dossier generation.",
      highlights: [
        "Dual-database isolation with JPA routing across MySQL and PostgreSQL",
        "JWT authentication, RBAC, and privilege escalation protection",
        "Real-time GPS telemetry with signal freshness evaluation & Redis caching",
        "Docker Compose stack with nginx SPA routing, dynamic MySQL port & Postman/Newman harness",
      ],
      facts: [
        { label: "Last Pushed", value: "Nov 17, 2026" },
        { label: "Commits", value: "33 commits" },
        { label: "Stack", value: "Java, TypeScript, Redis, Docker" },
        { label: "Databases", value: "MySQL + PostgreSQL" },
      ],
      languages: [
        { name: "Java", bytes: 631170, color: "#c4552d" },
        { name: "TypeScript", bytes: 267652, color: "#a1cde3" },
        { name: "JavaScript", bytes: 10540, color: "#e8c25a" },
        { name: "CSS", bytes: 4090, color: "#7aa36b" },
        { name: "Dockerfile", bytes: 1281, color: "#6c6a62" },
      ],
      links: [
        { label: "Repository", url: "https://github.com/Anantctrl/CMP" },
        {
          label: "Backend",
          url: "https://github.com/Anantctrl/CMP/tree/main/backend",
        },
        {
          label: "Frontend",
          url: "https://github.com/Anantctrl/CMP/tree/main/frontend",
        },
      ],
    },
    {
      code: "B2",
      tag: "Python · Asyncio · ONNX · WebRTC",
      title: "Voice-Agent",
      subtitle:
        "Full-duplex voice AI pipeline — 702→231 ms warm TTFA, WebRTC AEC3, 63× faster de-echo & 105 tests",
      img: "img/proj_voice.jpg",
      summary:
        "A full-duplex, streaming real-time voice AI engine (16 kHz mono PCM16, 32 ms / 512-sample frames) integrating Deepgram nova-3 STT, Silero VAD v5 (ONNX Runtime), Groq streaming LLM, and Cartesia (sonic-latest) / ElevenLabs TTS behind a generation-token (gen_id) cancellation engine that eliminates stale audio ('ghost voice') on barge-in. Built on a non-blocking PortAudio + asyncio architecture with structured turn tracing, rolling p50/p95 metrics, self-healing WebSocket reconnects, and skip-ahead lag bounding (≤ 0.5 s).",
      highlights: [
        "Generation-token (gen_id) cancellation + Cartesia context_id multiplexing: measured 702 ms cold → 231 ms warm TTFA (~67% faster)",
        "Multi-threaded PortAudio I/O isolated from asyncio via thread-safe queues, 2-byte PCM16 spillover alignment & optional WebRTC AEC3 (0.815 ms/frame — 2.5% of 32 ms budget)",
        "Echo-resistant barge-in gate: onset blanking, adaptive RMS, Deepgram interim delta-novelty, TranscriptValidator & LRU word-boundary de-echo (3.33 ms → 0.053 ms/call, 63× faster)",
        "Bounded producer/consumer LLM → 2-tier clause chunker → TTS pipeline; verified by 105 passing pytest tests, ruff, and mypy",
      ],
      facts: [
        { label: "Warm TTFA", value: "702 ms → 231 ms (~67%)" },
        { label: "De-Echo Speedup", value: "63× (3.33 → 0.053 ms)" },
        { label: "AEC3 CPU Cost", value: "0.815 ms / 32 ms frame" },
        { label: "Quality Checks", value: "105 pytest · ruff · mypy" },
      ],
      languages: [{ name: "Python", bytes: 209569, color: "#7aa36b" }],
      links: [
        { label: "Repository", url: "https://github.com/Anantctrl/Voice-Agent" },
        {
          label: "Source Tree",
          url: "https://github.com/Anantctrl/Voice-Agent/tree/main/src",
        },
      ],
    },
    {
      code: "B3",
      tag: "TypeScript · NestJS",
      title: "Docker_experiment",
      subtitle:
        "Task Manager REST API with NestJS, Prisma, PostgreSQL & Docker Compose",
      img: "img/proj_docker.jpg",
      summary:
        "An open-source REST API for task and project management built to learn and audit Docker workflows end-to-end. Features JWT access and refresh tokens with session revocation, role-based access control, Swagger/OpenAPI documentation at /api/v1/docs, Jest + Supertest integration testing, GitHub Actions CI, and a baseline Docker image audit merged via PR #1.",
      highlights: [
        "JWT access & refresh token rotation with P2002 idempotency handling",
        "Projects, tasks, comments, notifications & DB connectivity health checks",
        "Containerized with Dockerfile, compose.yaml & baseline image audit docs",
        "Sequential integration test suite with Jest, Supertest & GitHub Actions",
      ],
      facts: [
        { label: "Last Pushed", value: "Nov 3, 2026" },
        { label: "Commits", value: "15 commits (incl. PR #1)" },
        { label: "Stack", value: "NestJS, Prisma, PostgreSQL" },
        { label: "Docs", value: "Swagger at /api/v1/docs" },
      ],
      languages: [
        { name: "TypeScript", bytes: 106998, color: "#a1cde3" },
        { name: "JavaScript", bytes: 1749, color: "#e8c25a" },
        { name: "Dockerfile", bytes: 441, color: "#6c6a62" },
      ],
      links: [
        {
          label: "Repository",
          url: "https://github.com/Anantctrl/Docker_experiment",
        },
        {
          label: "compose.yaml",
          url: "https://github.com/Anantctrl/Docker_experiment/blob/main/compose.yaml",
        },
      ],
    },
    {
      code: "B4",
      tag: "Python · 3D & DAA",
      title: "rubic-cube",
      subtitle:
        "2×2×2 Rubik's Cube optimal solver with live 3D simulation & DAA dashboard",
      img: "img/proj_cube.jpg",
      summary:
        "An optimal solver and interactive 3D visualizer for the 2×2×2 Pocket Cube. Cross-checks two independent optimal algorithms—a full-graph BFS lookup table over all 3,674,160 canonical states (diameter 11) and IDA* with an admissible heuristic—paired with a Flask API, Streamlit DAA study dashboard, and turn-by-turn cubing.js 3D animation.",
      highlights: [
        "Supports 9 DAA algorithms: BFS, DFS, DLS, IDDFS, Bidirectional, Greedy, A*, Backtracking, Branch & Bound",
        "Real 3D <twisty-player> simulation with step controls and 0.5× / 1× / 2× speed",
        "Auto-restarting runner (run_app.py) serving Flask (:5000) & Streamlit (:8501)",
        "Verified by 109 pytest tests across solver/tests and daa/tests",
      ],
      facts: [
        { label: "Last Pushed", value: "Sep 27, 2026" },
        { label: "Forks", value: "1 fork" },
        { label: "State Space", value: "3,674,160 canonical states" },
        { label: "Tests", value: "109 pytest tests" },
      ],
      languages: [
        { name: "Python", bytes: 207058, color: "#7aa36b" },
        { name: "HTML", bytes: 29299, color: "#c4552d" },
        { name: "JavaScript", bytes: 14621, color: "#e8c25a" },
        { name: "CSS", bytes: 5676, color: "#a1cde3" },
      ],
      links: [
        { label: "Repository", url: "https://github.com/Anantctrl/rubic-cube" },
        {
          label: "Solver",
          url: "https://github.com/Anantctrl/rubic-cube/tree/main/solver",
        },
      ],
    },
  ],

  bsides: [
    {
      num: "05",
      title: "reACT-Tools-Agent",
      desc: "Framework-free Python ReAct agent (Reason → Act → Observe) with Groq API, custom tool & action registries, structured parsing, loop detection, retry handling & offline unit tests",
      meta: "Python · Groq",
      url: "https://github.com/Anantctrl/reACT-Tools-Agent",
    },
    {
      num: "06",
      title: "Meta-AI Agent",
      desc: "Hierarchical multi-agent orchestrator delegating to a ReAct Agent, Chain-of-Thought Agent & dynamic Tool Agent (creates, updates, debugs & deletes tools) with Groq & Ollama",
      meta: "Multi-Agent",
      url: "",
    },
    {
      num: "07",
      title: "Gaming-Website",
      desc: "Animated web project with custom background and hidden background switcher",
      meta: "CSS · HTML · JS",
      url: "https://github.com/Anantctrl/Gaming-Website",
    },
    {
      num: "08",
      title: "lexinemo",
      desc: "Collaborative starter repository with simple lingo files",
      meta: "Repo",
      url: "https://github.com/Anantctrl/lexinemo",
    },
    {
      num: "09",
      title: "Reverse-Engineering",
      desc: "Fork · Reverse engineer anything with agents, from app behavior down to native binaries",
      meta: "Fork",
      url: "https://github.com/Anantctrl/Reverse-Engineering",
    },
    {
      num: "10",
      title: "Windows-MCP",
      desc: "Fork of CursorTouch/Windows-MCP · MCP server for computer use in Windows",
      meta: "Fork · Python",
      url: "https://github.com/Anantctrl/Windows-MCP",
    },
  ],

  activity: [
    {
      num: "01",
      title:
        "CMP — fix: honor supervisor registration checkbox, eliminate dead code, and update security tests",
      meta: "17 Nov 2026 · Anant",
      badge: "Java",
      url: "https://github.com/Anantctrl/CMP/commits/main",
    },
    {
      num: "02",
      title:
        "CMP — fix(docker): enable port 3000 CORS, configure nginx SPA routing, and support dynamic MySQL port",
      meta: "17 Nov 2026 · Anant",
      badge: "Docker",
      url: "https://github.com/Anantctrl/CMP/commits/main",
    },
    {
      num: "03",
      title:
        "Docker_experiment — Merge pull request #1 from Anantctrl/docs/docker-baseline-audit",
      meta: "03 Nov 2026 · ransome_coder",
      badge: "PR #1",
      url: "https://github.com/Anantctrl/Docker_experiment/commits/main",
    },
    {
      num: "04",
      title:
        "Docker_experiment — Fix refresh token test and session persistence",
      meta: "30 Oct 2026 · Anant",
      badge: "TS",
      url: "https://github.com/Anantctrl/Docker_experiment/commits/main",
    },
    {
      num: "05",
      title:
        "Voice-Agent — Full-duplex Deepgram nova-3 + Silero VAD v5 + Groq + Cartesia pipeline (702→231 ms TTFA, 63× de-echo, 105 pytest)",
      meta: "26 Oct 2026 · Anantctrl",
      badge: "Python",
      url: "https://github.com/Anantctrl/Voice-Agent",
    },
    {
      num: "06",
      title: "Reverse-Engineering — Forked agentic reverse-engineering toolkit",
      meta: "18 Oct 2026 · rea.tools",
      badge: "Fork",
      url: "https://github.com/Anantctrl/Reverse-Engineering",
    },
    {
      num: "07",
      title:
        "rubic-cube — 2×2×2 Pocket Cube optimal solver & 3D cubing.js simulation",
      meta: "27 Sep 2026 · 1 fork",
      badge: "Python",
      url: "https://github.com/Anantctrl/rubic-cube",
    },
    {
      num: "08",
      title:
        "reACT-Tools-Agent — Resilient JSON parser, loop detection & human-in-the-loop ask_user",
      meta: "12 Aug 2026 · Anantctrl",
      badge: "Python",
      url: "https://github.com/Anantctrl/reACT-Tools-Agent",
    },
    {
      num: "09",
      title:
        "Gaming-Website — Custom background animations with hidden background toggle",
      meta: "15 Jun 2025 · ransome_coder",
      badge: "CSS",
      url: "https://github.com/Anantctrl/Gaming-Website",
    },
  ],

  other: {
    languages: [
      {
        name: "Java",
        detail: "CMP backend (631 KB)",
        color: "#c4552d",
        bytes: 631170,
      },
      {
        name: "Python",
        detail: "Voice-Agent, rubic-cube, reACT-Tools-Agent",
        color: "#7aa36b",
        bytes: 470796,
      },
      {
        name: "TypeScript",
        detail: "CMP frontend, Docker_experiment",
        color: "#a1cde3",
        bytes: 374650,
      },
      {
        name: "HTML · CSS · JS",
        detail: "rubic-cube viz, Gaming-Website, CMP",
        color: "#e8c25a",
        bytes: 79413,
      },
      {
        name: "Dockerfile",
        detail: "CMP, Docker_experiment",
        color: "#6c6a62",
        bytes: 1722,
      },
    ],
  },
};
