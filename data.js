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
      title: "reACT-Tools-Agent — Modular AI Agent",
      meta: "Python · Groq · Reason→Act→Observe · Offline tests",
    },
    {
      title: "CMP — CopMap Platform",
      meta: "Java · TypeScript · Dual-DB · 33 commits · Nov 2026",
    },
  ],

  links: [
    {
      label: "Email (anantgggmm@gmail.com)",
      url: "mailto:anantgggmm@gmail.com",
      external: false,
    },
    { label: "GitHub Profile", url: "https://github.com/Anantctrl" },
    { label: "Voice-Agent", url: "https://github.com/Anantctrl/Voice-Agent" },
    {
      label: "reACT-Tools-Agent",
      url: "https://github.com/Anantctrl/reACT-Tools-Agent",
    },
    { label: "CMP", url: "https://github.com/Anantctrl/CMP" },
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
      tag: "Python · Groq · Agentic AI",
      title: "reACT-Tools-Agent",
      subtitle:
        "Framework-free ReAct AI agent (Reason → Act → Observe) with custom tool & action registries and loop detection",
      img: "img/proj_react.jpg",
      summary:
        "A lightweight, modular AI agent built from scratch in Python following the Reason → Act → Observe loop without relying on an agent framework or SDK. Integrates Groq's chat API through a custom agent loop, separate tool and action registries (calculator, echo, reflect, save_memory, human-in-the-loop ask_user), structured JSON decision parsing that never raises, error recovery, retry handling, loop detection, and configurable LLM/tool call limits.",
      highlights: [
        "Decoupled architecture: the agent only decides; ToolExecutor & ActionExecutor handle execution and errors as data",
        "Non-raising JSON parser tolerating fenced blocks, preamble text & trailing commas with bounded retry feedback",
        "Progressive loop detection that nudges the model to stop before hard-stopping repeated calls",
        "LLM-agnostic core verified by offline unit tests using a ScriptedLLM (zero API calls required)",
      ],
      facts: [
        { label: "Last Pushed", value: "Aug 12, 2026" },
        { label: "Primary Code", value: "Python (54 KB)" },
        { label: "Pattern", value: "Reason → Act → Observe" },
        { label: "Testing", value: "Offline ScriptedLLM tests" },
      ],
      languages: [{ name: "Python", bytes: 54169, color: "#7aa36b" }],
      links: [
        {
          label: "Repository",
          url: "https://github.com/Anantctrl/reACT-Tools-Agent",
        },
        {
          label: "Source Tree",
          url: "https://github.com/Anantctrl/reACT-Tools-Agent/tree/main/src",
        },
      ],
    },
    {
      code: "B4",
      tag: "Python · Multi-Agent · Groq · Ollama",
      title: "Meta-AI Agent",
      subtitle:
        "Hierarchical multi-agent orchestrator with ReAct, Chain-of-Thought & dynamic tool-building agents",
      img: "img/proj_meta.jpg",
      summary:
        "A multi-agent AI system designed to break complex queries into subtasks and delegate them to specialized agents. A central Meta Agent orchestrates execution across a ReAct Agent (tool-based operations), a Chain-of-Thought Agent (reasoning tasks), and a dedicated Tool Agent capable of dynamically creating, updating, debugging, or deleting tools when existing capabilities fall short or fail.",
      highlights: [
        "Hierarchical orchestration delegating subtasks across ReAct, Chain-of-Thought, and Tool agents",
        "Dynamic Tool Agent creates, updates, debugs, or removes tools at runtime when existing tools fail",
        "Supports user-defined agents, iterative execution, and configurable per-agent tool access",
        "Built with Python, LLMs, Groq, Ollama, ReAct prompting, CoT reasoning & meta-prompting",
      ],
      facts: [
        { label: "Architecture", value: "Multi-Agent Orchestrator" },
        { label: "Providers", value: "Groq · Ollama · LLMs" },
        { label: "Core Agents", value: "Meta · ReAct · CoT · Tool" },
        { label: "Source", value: "Resume / local project" },
      ],
      languages: [{ name: "Python", bytes: 1, color: "#7aa36b" }],
      links: [],
    },
  ],

  bsides: [
    {
      num: "05",
      title: "lexinemo",
      desc: "Collaborative starter repository with simple lingo files",
      meta: "Repo",
      url: "https://github.com/Anantctrl/lexinemo",
    },
    {
      num: "06",
      title: "Reverse-Engineering",
      desc: "Fork · Reverse engineer anything with agents, from app behavior down to native binaries",
      meta: "Fork",
      url: "https://github.com/Anantctrl/Reverse-Engineering",
    },
    {
      num: "07",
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
        "Voice-Agent — Full-duplex Deepgram nova-3 + Silero VAD v5 + Groq + Cartesia pipeline (702→231 ms TTFA, 63× de-echo, 105 pytest)",
      meta: "26 Oct 2026 · Anantctrl",
      badge: "Python",
      url: "https://github.com/Anantctrl/Voice-Agent",
    },
    {
      num: "04",
      title: "Reverse-Engineering — Forked agentic reverse-engineering toolkit",
      meta: "18 Oct 2026 · rea.tools",
      badge: "Fork",
      url: "https://github.com/Anantctrl/Reverse-Engineering",
    },
    {
      num: "05",
      title:
        "reACT-Tools-Agent — Framework-free ReAct loop, resilient JSON parser, loop detection & human-in-the-loop ask_user",
      meta: "12 Aug 2026 · Anantctrl",
      badge: "Python",
      url: "https://github.com/Anantctrl/reACT-Tools-Agent",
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
        name: "TypeScript",
        detail: "CMP frontend (268 KB)",
        color: "#a1cde3",
        bytes: 267652,
      },
      {
        name: "Python",
        detail: "Voice-Agent, reACT-Tools-Agent, Meta-AI Agent",
        color: "#7aa36b",
        bytes: 263738,
      },
      {
        name: "JS · CSS · HTML",
        detail: "CMP frontend & tooling",
        color: "#e8c25a",
        bytes: 14999,
      },
      {
        name: "Dockerfile",
        detail: "CMP container stack",
        color: "#6c6a62",
        bytes: 1281,
      },
    ],
  },
};
