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
      title: "B.Tech — 3rd Year",
      meta: "Bharati Vidyapeeth College of Engineering · Pune",
    },
    {
      title: "CGPA: 8.01",
      meta: "English · Hindi",
    },
  ],

  links: [
    {
      label: "Email (anantgggmm@gmail.com)",
      url: "mailto:anantgggmm@gmail.com",
      external: false,
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/anant-gupta-148652308/",
    },
    { label: "GitHub", url: "https://github.com/Anantctrl" },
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
      tag: "Python · Asyncio · Docker · Antigravity",
      title: "Voice-Agent",
      subtitle:
        "Full-duplex voice AI + Google Antigravity bridge — 702→231 ms TTFA, AckMessageQueue, 3-tier router & Docker",
      img: "img/proj_voice.jpg",
      summary:
        "A full-duplex, streaming real-time voice AI engine (16 kHz mono PCM16, 32 ms frames) integrating Deepgram nova-3 STT, Silero VAD v5 (ONNX), Groq streaming LLM, and Cartesia (sonic-latest) / ElevenLabs TTS — now extended with a dedicated Google Antigravity bridge (local agy CLI, passive Stop hook, or separate Docker HTTP service), a hybrid 3-tier intent router, and an AckMessageQueue with leases, exponential backoff retries, and dead-lettering.",
      highlights: [
        "Google Antigravity bridge + Docker Compose (Dockerfile.voice-agent & Dockerfile.antigravity) with /health, /ask, /reset, optional X-Bridge-Token auth & auto Groq fallback",
        "Hybrid 3-tier router (0 ms regex fast paths → Groq strict json_schema → scored fallback) + AckMessageQueue (ACK/NACK, visibility leases, backoff retry, dead-letter & cached summaries)",
        "Generation-token (gen_id) cancellation + Cartesia context_id multiplexing (702→231 ms warm TTFA), WebRTC AEC3 (0.815 ms/frame) & LRU word-boundary de-echo (63× faster)",
        "486 KB Python codebase across 12 test modules (test_agent_bridge, test_message_queue, test_antigravity_service, test_hook_bridge, test_aec & more), ruff & mypy",
      ],
      facts: [
        { label: "Last Pushed", value: "Dec 28, 2026 (PR #5)" },
        { label: "Codebase", value: "Python (487 KB) + Docker" },
        { label: "Warm TTFA", value: "702 ms → 231 ms (~67%)" },
        { label: "De-Echo / AEC3", value: "63× faster · 0.815 ms/frame" },
      ],
      languages: [{ name: "Python", bytes: 486698, color: "#7aa36b" }],
      links: [
        { label: "Repository", url: "https://github.com/Anantctrl/Voice-Agent" },
        {
          label: "Source Tree",
          url: "https://github.com/Anantctrl/Voice-Agent/tree/main/src",
        },
        {
          label: "Tests",
          url: "https://github.com/Anantctrl/Voice-Agent/tree/main/tests",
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
      tag: "Python · FastAPI · Vue.js · Multi-Agent",
      title: "Meta-AI Agent",
      subtitle:
        "Hierarchical multi-agent orchestrator with ReAct, CoT, dynamic Tool Agent, episodic memory, NVIDIA NIM & Vue UI",
      img: "img/proj_meta.jpg",
      summary:
        "A full-stack multi-agent AI system extending Jeomon/Meta-Agent-with-More-Agents. A central Meta Agent breaks complex queries into subtasks and delegates them across a ReAct Agent, Chain-of-Thought Agent, and dynamic Tool Agent (generate, update, debug & install packages), backed by episodic memory, an intent router, FastAPI + WebSockets + SQLModel, and a 22-component Vue.js UI. Extended with a custom NVIDIA NIM inference client (ChatNvidia / deepseek-ai/deepseek-v4-pro) alongside Groq, Gemini, Mistral & Ollama.",
      highlights: [
        "4 specialized agents (Meta, ReAct, CoT & dynamic Tool Agent) with episodic memory (add/retrieve/update/replace) & intent routing",
        "Custom ChatNvidia (NVIDIA NIM) OpenAI-compatible client supporting deepseek-ai/deepseek-v4-pro alongside Groq, Gemini, Mistral & Ollama",
        "Full-stack FastAPI + WebSockets + SQLModel API (agent, conversation, integration, message, tool & user routes) + Vue.js UI (22 components)",
        "Cleanly based on Jeomon/Meta-Agent-with-More-Agents with updated Groq, app, experimental, tools & QueryPanel workflows",
      ],
      facts: [
        { label: "Last Pushed", value: "Dec 30, 2026" },
        { label: "Agents", value: "Meta · ReAct · CoT · Tool" },
        { label: "Providers", value: "NVIDIA NIM · Groq · Gemini · Mistral · Ollama" },
        { label: "Backend / UI", value: "FastAPI + SQLModel · Vue.js" },
      ],
      languages: [
        { name: "Python", bytes: 132608, color: "#7aa36b" },
        { name: "Vue", bytes: 57139, color: "#a1cde3" },
        { name: "JavaScript", bytes: 15770, color: "#e8c25a" },
      ],
      links: [
        {
          label: "Repository",
          url: "https://github.com/Anantctrl/Meta-AI-agent-",
        },
        {
          label: "Agents",
          url: "https://github.com/Anantctrl/Meta-AI-agent-/tree/main/src/agent",
        },
        {
          label: "Upstream",
          url: "https://github.com/Jeomon/Meta-Agent-with-More-Agents",
        },
      ],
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
        "Meta-AI Agent — Add NVIDIA NIM provider (ChatNvidia), update Groq/app/experimental/tools & QueryPanel",
      meta: "30 Dec 2026 · Anant",
      badge: "Python",
      url: "https://github.com/Anantctrl/Meta-AI-agent-",
    },
    {
      num: "02",
      title:
        "Voice-Agent — Merge PR #5: Containerize voice-agent & antigravity-service, update Antigravity README",
      meta: "28 Dec 2026 · ransome_coder",
      badge: "PR #5",
      url: "https://github.com/Anantctrl/Voice-Agent/commits/main",
    },
    {
      num: "03",
      title:
        "Voice-Agent — Refactor agent adapters, add AckMessageQueue, TTS retry & hook dedup (PR #4)",
      meta: "26 Dec 2026 · Anant",
      badge: "PR #4",
      url: "https://github.com/Anantctrl/Voice-Agent/commits/main",
    },
    {
      num: "04",
      title:
        "CMP — fix: honor supervisor registration checkbox, eliminate dead code & update security tests",
      meta: "17 Nov 2026 · Anant",
      badge: "Java",
      url: "https://github.com/Anantctrl/CMP/commits/main",
    },
    {
      num: "05",
      title:
        "reACT-Tools-Agent — Framework-free ReAct loop, resilient JSON parser, loop detection & ask_user",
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
        detail: "Voice-Agent (487 KB), Meta-AI Agent (130 KB), reACT-Tools-Agent (54 KB)",
        color: "#7aa36b",
        bytes: 673475,
      },
      {
        name: "JS · Vue · CSS · HTML",
        detail: "Meta-AI Agent Vue UI & CMP frontend",
        color: "#e8c25a",
        bytes: 87908,
      },
      {
        name: "Dockerfile",
        detail: "CMP & Voice-Agent container stacks",
        color: "#6c6a62",
        bytes: 1281,
      },
    ],
  },
};
