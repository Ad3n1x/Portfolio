import { useCallback, useEffect, useMemo, useState } from "react";
import AtmosphereField from "./components/AtmosphereField.jsx";
import MechatronicsCore from "./components/MechatronicsCore.jsx";
import ProjectBlueprint from "./components/ProjectBlueprint.jsx";
import MechatronicsBridge from "./components/MechatronicsBridge.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import { useSoundFX } from "./hooks/useSoundFX.js";
import { useSpotlightTilt } from "./hooks/useSpotlightTilt.js";

const GITHUB = "https://github.com/Ad3n1x";

const SPECTRA = [
  { id: "cyan", label: "ION CYAN" },
  { id: "violet", label: "SOLAR VIOLET" },
  { id: "emerald", label: "MECH EMERALD" }
];

const featuredOverrides = [
  {
    name: "ADVERSE",
    projectPage: "/projects/adverse/",
    type: "INTENT-TO-ACTION / EVIDENCE-GUIDED ASSISTANT",
    description:
      "An intent-to-action assistant designed to understand a complete objective, find relevant public sources, and guide the user through a cited, progress-aware path.",
    details:
      "ADVERSE is intended to take a complete objective—not just keywords—and turn it into a guided path. For an application task, that means identifying the institution and programme, finding official fees and application requirements, producing a cited procedure, opening the relevant destination, retaining a checklist and updating the next step as the user reports progress. The current mainline provides the intent, public-source discovery, destination-check and evidence-provenance foundation; persistent step-by-step fulfilment and progress-driven replanning remain release work. External submissions and payments stay under explicit user confirmation.",
    focus: [
      "Complete-objective understanding",
      "Official-source discovery",
      "Cited step-by-step guidance",
      "Persistent task progress",
      "User-confirmed external actions"
    ],
    stack: ["React", "TypeScript", "Vite", "Node.js"],
    live: "https://adverse-web.onrender.com",
    repo: "https://github.com/Ad3n1x/ADVERSE",
    code: "00",
    domain: "adverse-web.onrender.com"
  },
  {
    name: "QuickCart",
    projectPage: "/projects/quickcart/",
    type: "INDEPENDENT COMMERCE / BUSINESS OPERATING SYSTEM",
    description:
      "A global business and shopping platform connecting buyers with independent sellers, with a broader vision to bring storefronts, operations, finance, inventory, delivery, marketing and seller-approved intelligence together.",
    details:
      "QuickCart is intended to connect buyer shopping with the day-to-day work of an independent seller. The current repository documents storefronts, product catalogues, seller and customer order workflows, checkout/tracking and seller-triggered WhatsApp handoff, alongside an early Business OS foundation. Finance reconciliation, transaction-safe stock/procurement, delivery proof, checkout attribution, abandoned-checkout recovery, auditable AI actions and full tenant-isolation/E2E gates remain unfinished or unverified. QuickCart does not hold buyer funds or promise automated WhatsApp delivery. Real-world seller validation is still needed.",
    focus: [
      "Buyer and seller workflows",
      "Storefront and catalogue",
      "Finance and inventory operations",
      "Delivery and marketing",
      "Seller-approved recommendations"
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://quick-cart-ad3n1x.vercel.app/",
    repo: "https://github.com/Ad3n1x/QuickCart",
    code: "02",
    domain: "quick-cart-ad3n1x.vercel.app"
  },
  {
    name: "UNI-TRACK",
    projectPage: "/projects/unitrack/",
    type: "PRODUCTIVITY / WEB APP",
    description:
      "A user-controlled productivity and tracking platform for habits, goals, tasks, activities and personal metrics, with a focus on privacy, useful progress views and data control.",
    details:
      "UNI-TRACK helps users define trackers, record progress and review habits, goals, tasks and metrics in one workspace. Privacy claims must remain specific to the data actually encrypted. The current mainline stores compatible non-extractable private keys in browser IndexedDB, but a user-facing key recovery/export path is not yet verified; clearing browser storage or losing the device can make encrypted records inaccessible. Recovery work must be completed across the frontend and the separate lv3node backend before the product claims portable encrypted-data recovery.",
    focus: [
      "Habit and goal tracking",
      "Progress review",
      "User-owned records",
      "Privacy and key recovery",
      "Data portability"
    ],
    stack: ["React", "JavaScript", "Vite"],
    live: "https://unitrack-app.vercel.app/",
    repo: "https://github.com/Ad3n1x/UNI-TRACK",
    code: "01",
    domain: "unitrack-app.vercel.app"
  },
  {
    name: "Quiz App",
    projectPage: "/projects/quiz-app/",
    type: "INTERACTIVE QUIZZING / LEARNING APP",
    description:
      "An interactive quiz platform with daily current-news challenges, Math, Physics and Chemistry practice, custom quiz creation, score sharing, and a separate live multiplayer mode.",
    details:
      "QZ brings several quiz formats into one learning experience: a daily general-knowledge challenge, subject-based practice in Math, Physics and Chemistry, and tools for creating and sharing custom quizzes. A separate live multiplayer app lets players host or join quiz rooms. The project explores accessible learning interactions, lightweight browser experiences, and friendly competition.",
    focus: [
      "Daily quiz challenges",
      "STEM subject practice",
      "Custom quiz creation",
      "Live multiplayer quizzes"
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://quiz-app-henna-omega.vercel.app",
    repo: "https://github.com/Ad3n1x/Quiz-App",
    code: "03",
    domain: "quiz-app-henna-omega.vercel.app"
  },
  {
    name: "Cuewise",
    projectPage: "/projects/cuewise/",
    type: "AI-ASSISTED CONVERSATION / REPLY COACHING",
    description:
      "A conversation-understanding tool that separates literal wording from assumptions and offers thoughtful, editable reply suggestions.",
    details:
      "Cuewise lets users paste a conversation excerpt or upload a screenshot, extract text with browser-based OCR, choose a communication goal, and review cautious alternative interpretations alongside editable reply suggestions. It is designed as a reflection and writing aid, not a mind-reading tool: its analysis cannot prove another person's feelings or intent. AI-powered analysis is optional, while local rule-based analysis remains available.",
    focus: [
      "Conversation context analysis",
      "Screenshot text extraction",
      "Alternative interpretations",
      "Editable reply suggestions"
    ],
    stack: ["JavaScript", "Tesseract.js", "Gemini", "Groq", "Vercel"],
    live: "https://ai-conv-help.vercel.app/",
    repo: "https://github.com/Ad3n1x/AI-CONV-HELP",
    code: "04",
    domain: "ai-conv-help.vercel.app"
  }
];

const capabilities = [
  {
    n: "01",
    title: "Interface development",
    body: "Semantic HTML, responsive CSS, accessible patterns, and purposeful interactions.",
    status: "ACTIVE CORE",
    level: 4
  },
  {
    n: "02",
    title: "JavaScript foundations",
    body: "DOM interaction, application logic, events, arrays, functions, and debugging.",
    status: "ACTIVE CORE",
    level: 4
  },
  {
    n: "03",
    title: "React in practice",
    body: "Components, props, state, and building interfaces with Vite.",
    status: "SHIPPING",
    level: 3
  },
  {
    n: "04",
    title: "Full-stack exploration",
    body: "Learning Node.js, Express, APIs, MongoDB, and how frontend and backend fit together.",
    status: "EXPLORING",
    level: 3
  },
  {
    n: "05",
    title: "Python",
    body: "Current learning focus — building programming skills and problem-solving through practice.",
    status: "LEARNING NOW",
    level: 2
  },
  {
    n: "06",
    title: "TypeScript",
    body: "Planned next step — adding static typing to JavaScript projects.",
    status: "QUEUED NEXT",
    level: 1
  }
];

const ALL_CONTACT_INFO =
  "AD3N1X — CONTACT INFORMATION\nName: Adeniran Victor Adebowale\nPrimary email: adenix271@gmail.com\nAlternate email: adeniranabe@outlook.com\nPhone: 0703 923 7610 / 0901 695 3597\nWhatsApp: 0703 923 7610 (https://wa.me/2347039237610)\nGitHub: https://github.com/Ad3n1x\nLinkedIn: https://www.linkedin.com/in/adeniran-victor-ba28a7432/\nLocation: Osogbo, Nigeria";

const LANGUAGE_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#38bdf8",
  Python: "#5effba",
  HTML: "#ff7a59",
  CSS: "#a78bfa",
  Shell: "#94a3b8",
  default: "#38f2ff"
};

function extractDomain(url = "") {
  try {
    return new URL(url).hostname;
  } catch {
    return "live project";
  }
}

function formatRelativeDate(dateStr) {
  if (!dateStr) return "";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  if (Number.isNaN(diffMs) || diffMs < 0) return "RECENT";
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}M AGO`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}H AGO`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}D AGO`;
  const months = Math.floor(days / 30);
  return `${months}MO AGO`;
}

function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

function getProjectMark(name = "") {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (normalized === "unitrack") return "U/";
  if (normalized === "quickcart") return "Q+";
  if (normalized.includes("adverse")) return "AD";
  if (normalized.includes("cuewise")) return "CW";
  if (normalized.includes("piggyvest")) return "PV";
  if (normalized.includes("mixlr")) return "MX";
  if (normalized.includes("blog")) return "B/";
  if (normalized.includes("quiz")) return "QZ";
  const words = name.trim().split(/[\s_-]+/).filter(Boolean);
  return words.length > 1
    ? words.slice(0, 2).map((word) => word[0]).join("").toUpperCase()
    : (words[0] || "PR").slice(0, 2).toUpperCase();
}

function ProjectCard({ project, playSound }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const tilt = useSpotlightTilt(4.5);

  return (
    <article
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`project-card holo-tilt ${detailsOpen ? "is-expanded" : ""}`}
    >
      <div className="project-card-top">
        <span>CORE SYSTEM // {project.code}</span>
        <span className="project-signal">
          <i /> DEPLOYED
        </span>
      </div>

      <ProjectBlueprint name={project.name} code={project.code} />

      <div className="project-content">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>

        <div className="tag-list" aria-label="Technologies used">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <button
          className="case-study-toggle"
          type="button"
          aria-expanded={detailsOpen}
          onClick={() => {
            setDetailsOpen(!detailsOpen);
            playSound?.(detailsOpen ? "click" : "open");
          }}
        >
          <span>{detailsOpen ? "CLOSE CASE STUDY −" : "EXPLORE CASE STUDY +"}</span>
          <span className="toggle-meta">{detailsOpen ? "COLLAPSE" : "OVERVIEW"}</span>
        </button>

        {detailsOpen && (
          <div className="case-study-details">
            <p>{project.details}</p>
            <h4>PROJECT FOCUS</h4>
            <ul>
              {project.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="project-links">
          {project.projectPage && (
            <a href={`${import.meta.env.BASE_URL.replace(/\/$/, "")}${project.projectPage}`}>
              READ CASE STUDY <Arrow />
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              OPEN PROJECT <Arrow />
            </a>
          )}
          <a href={project.repo} target="_blank" rel="noreferrer">
            VIEW SOURCE <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

function LivePreviewCard({ project, index, playSound }) {
  const [previewState, setPreviewState] = useState("loading");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [refreshKey, setRefreshKey] = useState(0);
  const tilt = useSpotlightTilt(3);
  const previewKey = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const screenshotVariant = previewDevice === "mobile" ? "-mobile" : "";
  const screenshotUrl = `${import.meta.env.BASE_URL}previews/${previewKey}${screenshotVariant}.png?v=${refreshKey}`;
  const domain = project.domain || extractDomain(project.live);

  const refreshPreview = () => {
    setPreviewState("loading");
    setRefreshKey((value) => value + 1);
    playSound?.("click");
  };

  const selectPreviewDevice = (device) => {
    setPreviewDevice(device);
    setPreviewState("loading");
    setRefreshKey(0);
    playSound?.("click");
  };

  return (
    <article
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className="live-preview-card holo-tilt"
    >
      <div className="holo-window-chrome">
        <span className="window-dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="window-domain">{domain}</span>
        <span className="window-mode">{previewDevice === "mobile" ? "390×844" : "1440×900"}</span>
      </div>

      <a
        className={`live-preview-image ${previewDevice === "mobile" ? "is-mobile" : ""}`}
        href={project.live}
        target="_blank"
        rel="noreferrer"
        aria-label={"Open " + project.name + " live website"}
      >
        {previewState !== "error" && (
          <img
            src={screenshotUrl}
            alt={project.name + " " + previewDevice + " website preview"}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => setPreviewState("ready")}
            onError={() => setPreviewState("error")}
          />
        )}
        {previewState === "loading" && (
          <span className="preview-state" role="status" aria-live="polite">
            LOADING PROJECT CAPTURE<span className="preview-dots">…</span>
          </span>
        )}
        {previewState === "error" && (
          <span className="preview-fallback">
            <b>{getProjectMark(project.name)}</b>
            <small>Preview unavailable — open the live project instead</small>
          </span>
        )}
        {previewState === "ready" && (
          <span className="preview-ready">
            CAPTURE READY <i />
          </span>
        )}
        <span className="preview-open">OPEN LIVE ↗</span>
      </a>

      <div className="live-preview-info">
        <div className="live-preview-title-row">
          <span className="preview-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{project.name}</h3>
        </div>

        <div className="preview-device-switch" role="group" aria-label={project.name + " screenshot size"}>
          <button
            type="button"
            aria-label="Desktop preview"
            aria-pressed={previewDevice === "desktop"}
            onClick={() => selectPreviewDevice("desktop")}
          >
            DESKTOP
          </button>
          <button
            type="button"
            aria-label="Mobile preview"
            aria-pressed={previewDevice === "mobile"}
            onClick={() => selectPreviewDevice("mobile")}
          >
            MOBILE
          </button>
        </div>

        <p>{project.description}</p>

        <div className="live-preview-bottom">
          <span>{project.stack?.slice(0, 3).join(" · ") || "WEB PROJECT"}</span>
          <span className="live-preview-links">
            {project.projectPage && (
              <a href={`${import.meta.env.BASE_URL.replace(/\/$/, "")}${project.projectPage}`}>CASE STUDY ↗</a>
            )}
            <a href={project.repo} target="_blank" rel="noreferrer">SOURCE ↗</a>
            <button className="preview-refresh" type="button" onClick={refreshPreview}>
              RELOAD CAPTURE ↻
            </button>
          </span>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [repositories, setRepositories] = useState([]);
  const [repoState, setRepoState] = useState("loading");
  const [repoRetry, setRepoRetry] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [repoQuery, setRepoQuery] = useState("");
  const [liveProjectQuery, setLiveProjectQuery] = useState("");
  const [liveProjectFilter, setLiveProjectFilter] = useState("all");
  const [showIntroLoader, setShowIntroLoader] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [spectrum, setSpectrum] = useState("cyan");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hudScanlines, setHudScanlines] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [localTime, setLocalTime] = useState("WAT · UTC+1");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  const playSound = useSoundFX(soundEnabled);
  const contactTilt = useSpotlightTilt(3);

  // Load saved spectrum preference after hydration (SSR-safe)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ad3n1x-spectrum");
      if (saved && SPECTRA.some((s) => s.id === saved)) {
        setSpectrum(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Update live West Africa Time (Osogbo / Nigeria — Africa/Lagos) + UTC clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const wat = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(now);
        setLocalTime(`${wat} WAT`);
      } catch {
        setLocalTime("WAT · UTC+1");
      }
    };
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Crisp, fast aperture boot (0ms on reduced motion, 520ms standard)
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setShowIntroLoader(false), reducedMotion ? 0 : 520);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll telemetry progress bar & active section observer
  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docH) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = ["work", "approach", "stack", "repositories", "contact"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    let observer;
    if ("IntersectionObserver" in window && elements.length) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          });
        },
        { rootMargin: "-35% 0px -50% 0px" }
      );
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  // Global keyboard shortcut: Cmd+K / Ctrl+K opens Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fetch live public GitHub repositories with localStorage cache
  useEffect(() => {
    const controller = new AbortController();
    let hasCachedRepositories = false;
    try {
      const cached = JSON.parse(window.localStorage.getItem("ad3n1x-public-repositories") || "null");
      if (Array.isArray(cached) && cached.length) {
        const publicCached = cached.filter(
          (repo) => repo && repo.private !== true && !repo.fork && !/west\s*citi/i.test(repo.name || "")
        );
        hasCachedRepositories = publicCached.length > 0;
        if (publicCached.length) setRepositories(publicCached);
        setRepoState("ready");
      }
    } catch {
      // Storage can be unavailable in private browsing; the live request still runs.
    }

    if (typeof fetch !== "function") {
      setRepoState("offline");
      return;
    }

    fetch("https://api.github.com/users/Ad3n1x/repos?per_page=100&sort=updated", {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" }
    })
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 403 ? "GitHub rate limit reached" : "GitHub unavailable");
        return res.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Unexpected GitHub response");
        const sorted = data
          .filter((repo) => repo.private !== true && !repo.fork && !/west\s*citi/i.test(repo.name))
          .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
        setRepositories(sorted);
        setRepoState("ready");
        try {
          window.localStorage.setItem("ad3n1x-public-repositories", JSON.stringify(sorted));
        } catch {
          // Keep the live list usable when storage is full or disabled.
        }
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        if (!hasCachedRepositories) {
          setRepositories([]);
          setRepoState("offline");
        }
      });
    return () => controller.abort();
  }, [repoRetry]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? "" : current));
    }, 2400);
  }, []);

  const copyContact = useCallback(
    async (value, key = value, feedbackLabel = "COPIED TO CLIPBOARD") => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.prompt("Copy this contact information:", value);
      }
      setCopiedKey(key);
      showToast(feedbackLabel);
      playSound("confirm");
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? "" : curr));
      }, 2000);
    },
    [playSound, showToast]
  );

  const downloadVCard = useCallback(() => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Adeniran Victor Adebowale (AD3N1X)",
      "NICKNAME:AD3N1X",
      "TITLE:Software Developer",
      "EMAIL;TYPE=INTERNET,WORK:adenix271@gmail.com",
      "EMAIL;TYPE=INTERNET,HOME:adeniranabe@outlook.com",
      "TEL;TYPE=CELL:+2347039237610",
      "TEL;TYPE=VOICE:+2349016953597",
      "URL:https://portfolio-sandy-seven-w0bgdmliak.vercel.app/",
      "URL:https://github.com/Ad3n1x",
      "X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/adeniran-victor-ba28a7432/",
      "ADR;TYPE=LOCALITY:;;Osogbo;Nigeria;;;",
      "NOTE:AD3N1X — Software Engineering Diploma student at SQI College of ICT, aspiring Mechatronics Engineering student.",
      "END:VCARD"
    ].join("\r\n");
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "AD3N1X-Adeniran-Victor-Adebowale.vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("CONTACT CARD (.VCF) DOWNLOADED");
    playSound("confirm");
  }, [playSound, showToast]);

  const selectSpectrum = (id) => {
    setSpectrum(id);
    try {
      window.localStorage.setItem("ad3n1x-spectrum", id);
    } catch {
      // Ignore storage restrictions
    }
    playSound("click");
    const found = SPECTRA.find((s) => s.id === id);
    if (found) showToast(`SPECTRUM // ${found.label}`);
  };

  const cycleSpectrum = useCallback(() => {
    const idx = SPECTRA.findIndex((s) => s.id === spectrum);
    const next = SPECTRA[(idx + 1) % SPECTRA.length];
    selectSpectrum(next.id);
  }, [spectrum]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      showToast(next ? "TELEMETRY AUDIO FX ENABLED" : "TELEMETRY AUDIO FX MUTED");
      return next;
    });
  }, [showToast]);

  const closeCommand = useCallback(() => setCommandOpen(false), []);

  const handleFocusProject = useCallback(
    (projectName) => {
      setLiveProjectQuery(projectName);
      setLiveProjectFilter("all");
      document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      showToast(`FOCUSED PROJECT // ${projectName.toUpperCase()}`);
    },
    [showToast]
  );

  const pinnedRepoNames = new Set(
    featuredOverrides.map((project) => project.repo.split("/").pop().toLowerCase())
  );

  const autoFeatured = repositories
    .filter((repo) => !repo.fork && !repo.archived && !/west\s*citi|portfolio/i.test(repo.name))
    .filter((repo) => !pinnedRepoNames.has(repo.name.toLowerCase()))
    .filter((repo) => typeof repo.homepage === "string" && /^https?:\/\//i.test(repo.homepage.trim()))
    .filter((repo) => Boolean(repo.description && repo.description.trim()))
    .map((repo, index) => {
      const cloneBrand = /piggyvest/i.test(repo.name) ? "PiggyVest" : /mixlr/i.test(repo.name) ? "Mixlr" : null;
      const isClone = Boolean(cloneBrand);
      return {
        name: cloneBrand
          ? `${cloneBrand} Clone`
          : repo.name.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
        type: isClone ? "FRONT-END CLONE / PRACTICE PROJECT" : `${repo.language || "WEB"} / COMMUNITY PROJECT`,
        description: `${repo.description.trim()}${
          isClone
            ? ` Independent recreation for learning and portfolio demonstration; not the official ${cloneBrand} product.`
            : ""
        }`,
        details: `${repo.description.trim()} This project was discovered automatically from the public AD3N1X GitHub repositories. ${
          isClone
            ? `It is an independent clone created for practice and is not affiliated with or endorsed by ${cloneBrand}. `
            : ""
        }Visit the live project to explore it, or inspect the source to see how it was built.`,
        focus: isClone
          ? ["Website recreation", "Frontend practice", "Independent, unofficial project"]
          : [
              "Automatically discovered from GitHub",
              repo.language ? `${repo.language} development` : "Web development",
              "Independent project"
            ],
        stack: repo.language ? [repo.language] : ["Web project"],
        live: repo.homepage.trim(),
        repo: repo.html_url,
        code: String(featuredOverrides.length + index + 1).padStart(2, "0"),
        domain: extractDomain(repo.homepage.trim()),
        autoDiscovered: true,
        updatedAt: repo.updated_at
      };
    });

  const projectsToFeature = [
    ...featuredOverrides,
    ...autoFeatured.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
  ];

  const liveProjects = [
    ...new Map(
      projectsToFeature
        .filter((project) => project.live && !/west\s*citi|portfolio/i.test(project.name))
        .map((project) => [project.live.replace(/\/$/, ""), project])
    ).values()
  ];

  const filteredLiveProjects = liveProjects.filter((project) => {
    const query = liveProjectQuery.trim().toLowerCase();
    const searchable = [
      project.name,
      project.type,
      project.description,
      project.details,
      ...(project.stack || []),
      ...(project.focus || [])
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const type = (project.type || "").toLowerCase();
    const category = /learning|quiz|education|practice|clone/.test(type)
      ? "learning"
      : /product|commerce|business|productivity|assistant/.test(type)
      ? "products"
      : "experiments";
    return matchesQuery && (liveProjectFilter === "all" || category === liveProjectFilter);
  });

  const projectsToShow = showAll ? repositories : repositories.slice(0, 8);
  const isRepoListAvailable = repoState === "ready";

  const filteredRepositories = projectsToShow.filter((repo) => {
    const languageNames = repo.language ? [repo.language] : [];
    if (languageNames.length === 0) return false;
    const searchableText = `${repo.name} ${repo.description || ""} ${languageNames.join(" ")}`;
    return searchableText.toLowerCase().includes(repoQuery.trim().toLowerCase());
  });

  const languageBreakdown = useMemo(() => {
    const counts = {};
    let total = 0;
    repositories.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
        total += 1;
      }
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([lang, count]) => ({
        lang,
        count,
        pct: total ? Math.round((count / total) * 100) : 0,
        color: LANGUAGE_COLORS[lang] || LANGUAGE_COLORS.default
      }));
  }, [repositories]);

  const activeSpectrumLabel = (SPECTRA.find((s) => s.id === spectrum) || SPECTRA[0]).label;

  return (
    <div
      className={`site-shell ${hudScanlines ? "has-scanlines" : ""}`}
      data-spectrum={spectrum}
    >
      {showIntroLoader && (
        <div
          className="boot-loader"
          role="status"
          aria-label="Initializing spatial portfolio"
          onClick={() => setShowIntroLoader(false)}
        >
          <div className="boot-loader-grid" aria-hidden="true" />
          <div className="boot-loader-scanline" aria-hidden="true" />
          <div className="boot-loader-core">
            <span className="boot-loader-label">INITIALIZING SPATIAL INTERFACE</span>
            <div className="boot-loader-mark" aria-hidden="true">
              <span>AD</span><b>3</b><span>N1X</span><i>_</i>
            </div>
            <div className="boot-loader-track"><span /></div>
            <span className="boot-loader-status">THINK <b>→</b> BUILD <b>→</b> REFINE</span>
          </div>
          <span className="boot-loader-index">SYS.BOOT // CLICK TO SKIP</span>
        </div>
      )}

      <AtmosphereField spectrum={spectrum} />

      {/* Floating Scroll Progress Telemetry Bar */}
      <div className="scroll-telemetry-track" aria-hidden="true">
        <div className="scroll-telemetry-fill" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Live Futuristic Toast Notification */}
      {toastMessage && (
        <div className="hud-toast" role="status" aria-live="polite">
          <i /> {toastMessage}
        </div>
      )}

      <header className="header">
        <a className="brand" href="#home" aria-label="AD3N1X home">
          AD<span>3</span>N1X<span className="brand-cursor">_</span>
        </a>

        <nav
          id="main-navigation"
          className={`nav ${mobileMenuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <a
            className={activeSection === "work" ? "is-current" : ""}
            onClick={() => setMobileMenuOpen(false)}
            href="#work"
          >
            WORK <span>01</span>
          </a>
          <a
            className={activeSection === "approach" ? "is-current" : ""}
            onClick={() => setMobileMenuOpen(false)}
            href="#approach"
          >
            APPROACH <span>02</span>
          </a>
          <a
            className={activeSection === "stack" ? "is-current" : ""}
            onClick={() => setMobileMenuOpen(false)}
            href="#stack"
          >
            STACK <span>03</span>
          </a>
          <div className="nav-mobile-controls" aria-label="Interface atmosphere controls">
            <span className="nav-mobile-label">SPECTRUM // {activeSpectrumLabel}</span>
            <div className="nav-mobile-btns">
              {SPECTRA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`spectrum-dot dot-${item.id} ${spectrum === item.id ? "is-active" : ""}`}
                  aria-label={`Switch spectrum to ${item.label}`}
                  aria-pressed={spectrum === item.id}
                  onClick={() => selectSpectrum(item.id)}
                />
              ))}
              <button
                type="button"
                className={`hud-icon-btn ${soundEnabled ? "is-on" : ""}`}
                aria-pressed={soundEnabled}
                onClick={toggleSound}
              >
                {soundEnabled ? "SFX·ON" : "SFX·OFF"}
              </button>
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <div className="spectrum-switcher" role="group" aria-label="Visual color spectrum">
            {SPECTRA.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`spectrum-dot dot-${item.id} ${spectrum === item.id ? "is-active" : ""}`}
                aria-label={`Switch spectrum to ${item.label}`}
                aria-pressed={spectrum === item.id}
                title={item.label}
                onClick={() => selectSpectrum(item.id)}
              />
            ))}
          </div>

          <button
            type="button"
            className={`hud-icon-btn ${soundEnabled ? "is-on" : ""}`}
            aria-label={soundEnabled ? "Mute UI sound effects" : "Enable UI sound effects"}
            aria-pressed={soundEnabled}
            title="Toggle synthesized UI audio"
            onClick={toggleSound}
          >
            {soundEnabled ? "SFX·ON" : "SFX·OFF"}
          </button>

          <button
            type="button"
            className={`hud-icon-btn scanline-btn ${hudScanlines ? "is-on" : ""}`}
            aria-label="Toggle HUD scanlines overlay"
            aria-pressed={hudScanlines}
            title="Toggle optical HUD scanlines"
            onClick={() => {
              setHudScanlines((v) => !v);
              playSound("click");
            }}
          >
            HUD
          </button>

          <button
            type="button"
            className="cmd-trigger-btn"
            aria-label="Open command palette (Control or Command + K)"
            onClick={() => {
              setCommandOpen(true);
              playSound("open");
            }}
          >
            <span className="cmd-spark" aria-hidden="true">⌘</span>
            <span className="cmd-trigger-text">CMD</span>
            <kbd>K</kbd>
          </button>

          <a
            className="header-contact"
            onClick={() => setMobileMenuOpen(false)}
            href="#contact"
          >
            CONTACT <Arrow />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="main-navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              playSound("click");
            }}
          >
            {mobileMenuOpen ? "CLOSE −" : "MENU +"}
          </button>
        </div>
      </header>

      <main id="home">
        {/* HERO SECTION */}
        <section className="hero page-width">
          <div className="hero-main">
            <div className="hero-kicker">
              <span className="pulse" />
              <span>SOFTWARE ENGINEERING · ASPIRING MECHATRONICS</span>
            </div>

            <h1>
              Software by craft.
              <br />
              <span className="hero-gradient-text">Systems by curiosity.</span>
              <br />
              Built to connect<span className="acid">.</span>
            </h1>

            <p className="hero-intro">
              I&apos;m <strong>AD3N1X (Adeniran Victor Adebowale)</strong> — currently pursuing a{" "}
              <strong>Professional Diploma in Computer Software Engineering at SQI College of ICT</strong>, while
              working toward a future in <strong>Mechatronics Engineering</strong>. I build software and explore how
              intelligent systems connect code with the physical world.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#work" onClick={() => playSound("click")}>
                <span>EXPLORE MY WORK</span> <span>↓</span>
              </a>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  setCommandOpen(true);
                  playSound("open");
                }}
              >
                <span>COMMAND DECK</span> <kbd>⌘K</kbd>
              </button>
              <a
                className="btn btn-ghost"
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                onClick={() => playSound("click")}
              >
                GITHUB <Arrow />
              </a>
            </div>

            <div className="hero-meta">
              <span><i /> OSOGBO, NIGERIA</span>
              <span>LOCAL {localTime}</span>
              <span>LEARN / BUILD / REFINE</span>
            </div>
          </div>

          <MechatronicsCore playSound={playSound} localTime={localTime} spectrum={spectrum} />

          <div className="hero-index">
            <span>PORTFOLIO // 001—026</span>
            <span>SPECTRUM: {activeSpectrumLabel}</span>
          </div>
        </section>

        {/* KINETIC DATA STREAM TICKER */}
        <div className="ticker" aria-label="Areas of focus">
          <div>
            REACT 19 <b>◆</b> JAVASCRIPT <b>◆</b> NODE.JS &amp; EXPRESS <b>◆</b> MECHATRONICS TRAJECTORY{" "}
            <b>◆</b> PYTHON [ACTIVE FOCUS] <b>◆</b> TYPESCRIPT [NEXT] <b>◆</b> SQI COLLEGE OF ICT <b>◆</b> REACT 19{" "}
            <b>◆</b> JAVASCRIPT <b>◆</b> NODE.JS &amp; EXPRESS <b>◆</b> MECHATRONICS TRAJECTORY <b>◆</b> PYTHON [ACTIVE FOCUS]{" "}
            <b>◆</b> TYPESCRIPT [NEXT] <b>◆</b> SQI COLLEGE OF ICT <b>◆</b>
          </div>
        </div>

        {/* 01 / SELECTED WORK */}
        <section id="work" className="section page-width">
          <div className="section-head">
            <div>
              <p className="eyebrow">01 // SELECTED SYSTEMS</p>
              <h2>
                Made to be
                <br />
                <span>explored.</span>
              </h2>
            </div>
            <p className="section-note">
              Two featured builds chosen to lead with product thinking and practical engineering. Open each live
              deployment, inspect the source code, or expand its honest case study boundary.
            </p>
          </div>

          <div className="featured-grid featured-grid-top">
            {projectsToFeature.slice(0, 2).map((project) => (
              <ProjectCard key={project.repo} project={project} playSound={playSound} />
            ))}
          </div>

          <p className="section-note auto-feature-note">
            Featured work is curated; the holographic window deck below discovers live public projects from GitHub
            automatically.
          </p>

          <div className="live-work-head">
            <div>
              <p className="eyebrow">LIVE ON THE WEB</p>
              <h3>
                See it in action<span>.</span>
              </h3>
            </div>
            <p>
              Real captured desktop and mobile previews, live production links, and source repositories in one
              spatial explorer. WestCiti and the portfolio itself are intentionally excluded.
            </p>
          </div>

          <div className="live-project-explorer" aria-label="Filter live projects">
            <label className="live-project-search-label" htmlFor="live-project-search">
              SEARCH THE PROJECT SHELF
            </label>
            <input
              id="live-project-search"
              className="live-project-search"
              type="search"
              value={liveProjectQuery}
              onChange={(event) => setLiveProjectQuery(event.target.value)}
              placeholder="Search projects, tools, or technologies…"
            />
            <div className="live-project-filters" role="group" aria-label="Filter projects by type">
              {[
                ["all", "ALL WORK"],
                ["products", "PRODUCTS"],
                ["learning", "LEARNING"],
                ["experiments", "EXPERIMENTS"]
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={liveProjectFilter === value ? "active" : ""}
                  aria-pressed={liveProjectFilter === value}
                  onClick={() => {
                    setLiveProjectFilter(value);
                    playSound("click");
                  }}
                >
                  {label}
                </button>
              ))}
              <span className="live-project-count" aria-live="polite">
                {filteredLiveProjects.length} / {liveProjects.length} SHOWN
              </span>
            </div>
          </div>

          {filteredLiveProjects.length ? (
            <div className="live-preview-grid">
              {filteredLiveProjects.map((project) => (
                <LivePreviewCard
                  key={project.live}
                  project={project}
                  index={liveProjects.indexOf(project)}
                  playSound={playSound}
                />
              ))}
            </div>
          ) : (
            <div className="live-project-empty" role="status">
              <strong>NO MATCHES FOUND</strong>
              <p>Try another search or switch the project filter.</p>
              <button
                type="button"
                onClick={() => {
                  setLiveProjectQuery("");
                  setLiveProjectFilter("all");
                  playSound("click");
                }}
              >
                RESET EXPLORER ↺
              </button>
            </div>
          )}

          {repoState === "ready" && (
            <p className="live-gallery-footnote">
              {liveProjects.length} live project link{liveProjects.length === 1 ? "" : "s"} found from curated
              builds and public GitHub repositories. Desktop and mobile captures are refreshed from deployed
              projects.
            </p>
          )}
        </section>

        {/* 02 / APPROACH & MECHATRONICS TRAJECTORY */}
        <section id="approach" className="approach-section">
          <div className="page-width approach-layout">
            <div className="approach-heading">
              <p className="eyebrow">02 // HOW I WORK</p>
              <h2>
                I don&apos;t need
                <br />
                to know it all.
                <br />
                <span>I need to learn</span>
                <br />
                <span>what&apos;s next.</span>
              </h2>
              <div className="approach-signal-box">
                <span className="signal-label">IDENTITY VERIFICATION</span>
                <p>
                  <strong>AD3N1X is the public developer identity of Adeniran Victor Adebowale.</strong> Adeniran
                  uses AD3N1X across his portfolio, GitHub projects, and professional developer profiles. This is
                  his official portfolio and primary source for his background and work.
                </p>
              </div>
            </div>

            <div className="approach-copy">
              <p className="approach-lead">
                I learn best by making things, finding the parts that break, and understanding why.
              </p>
              <p>
                My current formal programme is a{" "}
                <strong>Professional Diploma in Computer Software Engineering at SQI College of ICT</strong>. This is
                my present qualification and area of study.
              </p>
              <p>
                Beyond software engineering, I am an <strong>aspiring Mechatronics Engineering student</strong>. My
                longer-term academic goal is to study the integration of mechanical systems, electronics, control
                systems, and software. I am not presenting Mechatronics Engineering as a qualification I already
                hold or a programme I am currently enrolled in.
              </p>
              <p>
                I build practical software projects while developing the technical foundation for that future
                direction.
              </p>

              <MechatronicsBridge playSound={playSound} />

              <a
                className="dev-article-card"
                href="https://dev.to/ade_nix_271/beyond-tutorials-my-journey-into-building-real-software-products-2cid"
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <span className="dev-article-kicker">WRITING ON DEV COMMUNITY</span>
                  <strong>Beyond Tutorials: My Journey Into Building Real Software Products</strong>
                </div>
                <span className="dev-article-arrow"><Arrow /></span>
              </a>
            </div>
          </div>
        </section>

        {/* 03 / TOOLKIT & ACADEMIC ROADMAP */}
        <section id="stack" className="section page-width stack-section">
          <div className="section-head">
            <div>
              <p className="eyebrow">03 // TOOLKIT IN PROGRESS</p>
              <h2>
                Learning the
                <br />
                <span>language.</span>
              </h2>
            </div>
            <p className="section-note">
              A grounded view of my current toolkit — with a clear distinction between foundations I use,
              technologies I am actively developing, and what comes next.
            </p>
          </div>

          <div className="capability-list">
            {capabilities.map((item) => (
              <article className="capability" key={item.n}>
                <span className="capability-number">{item.n}</span>
                <div className="capability-body">
                  <div className="capability-title-row">
                    <h3>{item.title}</h3>
                    <span className="capability-status">{item.status}</span>
                  </div>
                  <p>{item.body}</p>
                </div>
                <div className="capability-telemetry" aria-label={`Practice level ${item.level} of 4`}>
                  {[1, 2, 3, 4].map((seg) => (
                    <i key={seg} className={seg <= item.level ? "is-lit" : ""} />
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="education-card">
            <div className="education-card-main">
              <p className="eyebrow">CURRENT FORMAL PROGRAMME</p>
              <h3>Professional Diploma in Computer Software Engineering</h3>
              <p className="edu-school">SQI College of ICT · Expected November 2026</p>
              <div className="edu-pills-row">
                <span className="edu-mini-pill">
                  <i className="dot-active" /> PYTHON: CURRENT FOCUS
                </span>
                <span className="edu-mini-pill">
                  <i className="dot-queued" /> TYPESCRIPT: PLANNED NEXT
                </span>
                <span className="edu-mini-pill">
                  <i className="dot-future" /> ASPIRATION: MECHATRONICS ENGINEERING
                </span>
              </div>
              <p className="learning-detail">
                Academic aspiration: Mechatronics Engineering — an intended future study goal connecting software,
                electronics, control systems, and mechanics, not my current diploma programme.
              </p>
            </div>
            <span className="learning-pill">
              <i /> IN PROGRESS
            </span>
          </div>
        </section>

        {/* 04 / LIVE GITHUB REPOSITORY STREAM */}
        <section id="repositories" className="github-section">
          <div className="page-width github-layout">
            <div className="github-copy">
              <p className="eyebrow">04 // THE REPOSITORY STREAM</p>
              <h2>
                Open tabs.
                <br />
                <span>Open source.</span>
              </h2>
              <p className="github-intro">
                A live directory pulled from my public GitHub profile. Some repositories are experiments and
                practice projects; not every repository is a finished product.
              </p>
              <a className="btn btn-primary" href={GITHUB} target="_blank" rel="noreferrer">
                ALL REPOSITORIES <Arrow />
              </a>
              <p className="sync-state">
                <i className={repoState === "ready" ? "online" : ""} />
                {repoState === "ready"
                  ? "GITHUB DATA CONNECTED"
                  : repoState === "offline"
                  ? "GITHUB TEMPORARILY UNAVAILABLE"
                  : "CONNECTING TO GITHUB"}
              </p>
            </div>

            <div className="repo-panel">
              <div className="repo-panel-head">
                <span>AD3N1X / PUBLIC REPOSITORIES</span>
                <span className="repo-counter">{isRepoListAvailable ? String(repositories.length).padStart(2, "0") : "—"}</span>
              </div>

              {isRepoListAvailable && languageBreakdown.length > 0 && (
                <div className="repo-lang-telemetry" aria-label="Public repository language distribution">
                  <div className="repo-lang-bar" aria-hidden="true">
                    {languageBreakdown.map((item) => (
                      <span
                        key={item.lang}
                        style={{ width: `${item.pct}%`, background: item.color }}
                        title={`${item.lang}: ${item.count} repos`}
                      />
                    ))}
                  </div>
                  <div className="repo-lang-legend">
                    {languageBreakdown.map((item) => (
                      <span key={item.lang}>
                        <i style={{ background: item.color }} />
                        {item.lang} <b>{item.pct}%</b>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {isRepoListAvailable && projectsToShow.length > 0 ? (
                <>
                  <div className="repo-search-wrap">
                    <label htmlFor="repo-search">FIND A REPOSITORY</label>
                    <span>{filteredRepositories.length} MATCH{filteredRepositories.length === 1 ? "" : "ES"}</span>
                    <input
                      id="repo-search"
                      className="repo-search"
                      type="search"
                      placeholder="Search name, description, language…"
                      value={repoQuery}
                      onChange={(event) => setRepoQuery(event.target.value)}
                    />
                  </div>
                  <div className="repo-list">
                    {filteredRepositories.length ? (
                      filteredRepositories.map((repo) => {
                        const langColor = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.default;
                        return (
                          <a
                            className="repo-row"
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span className="repo-glyph" aria-hidden="true">⌘</span>
                            <span className="repo-name">
                              <strong>{repo.name}</strong>
                              <small>{repo.description || "Independent project / experiment"}</small>
                            </span>
                            <span className="repo-language-list" aria-label="Languages used">
                              {repo.language && (
                                <span className="repo-language">
                                  <i style={{ background: langColor }} />
                                  {repo.language}
                                </span>
                              )}
                              <span className="repo-updated">{formatRelativeDate(repo.updated_at)}</span>
                            </span>
                            <Arrow />
                          </a>
                        );
                      })
                    ) : (
                      <p className="repo-no-results">No repositories match that search. Try another keyword.</p>
                    )}
                  </div>
                </>
              ) : (
                <div className="repo-empty">
                  <span>⌁</span>
                  <p>
                    {repoState === "offline"
                      ? "Couldn't load the live list right now. You can still browse the GitHub profile directly."
                      : "Loading public repositories…"}
                  </p>
                  <a href={GITHUB} target="_blank" rel="noreferrer">OPEN GITHUB PROFILE ↗</a>
                  {repoState === "offline" && (
                    <button
                      className="show-more repo-retry"
                      type="button"
                      onClick={() => {
                        setRepoState("loading");
                        setRepoRetry((value) => value + 1);
                      }}
                    >
                      RETRY CONNECTION ↻
                    </button>
                  )}
                </div>
              )}

              {isRepoListAvailable && repositories.length > 8 && (
                <button
                  className="show-more"
                  onClick={() => {
                    setShowAll(!showAll);
                    playSound("click");
                  }}
                >
                  {showAll ? "SHOW LESS ↑" : "SHOW MORE REPOSITORIES ↓"}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 05 / OPEN CHANNEL (CONTACT UPLINK) */}
        <section id="contact" className="contact-section">
          <div className="page-width contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">05 // OPEN CHANNEL</p>
              <h2>
                Have a useful
                <br />
                problem to solve<span>?</span>
              </h2>
              <p className="contact-intro">
                Open to junior opportunities, internships, thoughtful collaborations, and projects where I can
                contribute while learning.
              </p>

              <div className="contact-telemetry-strip">
                <div>
                  <span>UPLINK STATUS</span>
                  <strong><i /> ACCEPTING MESSAGES</strong>
                </div>
                <div>
                  <span>TIMEZONE</span>
                  <strong>OSOGBO, NG · {localTime}</strong>
                </div>
              </div>
            </div>

            <div
              ref={contactTilt.ref}
              onPointerMove={contactTilt.onPointerMove}
              onPointerLeave={contactTilt.onPointerLeave}
              className="contact-card holo-tilt"
            >
              <div className="contact-card-head">
                <span className="contact-label">START A CONVERSATION</span>
                <span className="contact-enc">TLS // DIRECT</span>
              </div>

              <a className="contact-email" href="mailto:adenix271@gmail.com">
                <span>adenix271@gmail.com</span> <Arrow />
              </a>
              <button
                type="button"
                className={`copy-email ${copiedKey === "primary-email" ? "is-copied" : ""}`}
                onClick={() => copyContact("adenix271@gmail.com", "primary-email", "PRIMARY EMAIL COPIED")}
              >
                <span>{copiedKey === "primary-email" ? "COPIED ✓" : "COPY EMAIL"}</span>{" "}
                <b>{copiedKey === "primary-email" ? "✓" : "⧉"}</b>
              </button>

              <div className="contact-channel-group">
                <div className="contact-channel-row">
                  <a className="contact-social" href="mailto:adeniranabe@outlook.com">
                    <span>ALTERNATE EMAIL</span>
                    <strong>adeniranabe@outlook.com</strong>
                    <Arrow />
                  </a>
                  <button
                    type="button"
                    className={`copy-mini ${copiedKey === "alt-email" ? "is-copied" : ""}`}
                    onClick={() => copyContact("adeniranabe@outlook.com", "alt-email", "ALTERNATE EMAIL COPIED")}
                  >
                    {copiedKey === "alt-email" ? "COPIED ✓" : "COPY"}
                  </button>
                </div>

                <div className="contact-divider" />

                <div className="contact-channel-row">
                  <a className="contact-social" href="tel:+2347039237610">
                    <span>PRIMARY PHONE</span>
                    <strong>0703 923 7610</strong>
                    <Arrow />
                  </a>
                  <button
                    type="button"
                    className={`copy-mini ${copiedKey === "phone-1" ? "is-copied" : ""}`}
                    onClick={() => copyContact("0703 923 7610", "phone-1", "PHONE NUMBER COPIED")}
                  >
                    {copiedKey === "phone-1" ? "COPIED ✓" : "COPY"}
                  </button>
                </div>

                <div className="contact-channel-row">
                  <a className="contact-social" href="tel:+2349016953597">
                    <span>SECONDARY PHONE</span>
                    <strong>0901 695 3597</strong>
                    <Arrow />
                  </a>
                  <button
                    type="button"
                    className={`copy-mini ${copiedKey === "phone-2" ? "is-copied" : ""}`}
                    onClick={() => copyContact("0901 695 3597", "phone-2", "SECONDARY PHONE COPIED")}
                  >
                    {copiedKey === "phone-2" ? "COPIED ✓" : "COPY"}
                  </button>
                </div>

                <div className="contact-channel-row">
                  <a
                    className="contact-social"
                    href="https://wa.me/2347039237610"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>WHATSAPP</span>
                    <strong>0703 923 7610</strong>
                    <Arrow />
                  </a>
                  <button
                    type="button"
                    className={`copy-mini ${copiedKey === "whatsapp" ? "is-copied" : ""}`}
                    onClick={() => copyContact("0703 923 7610", "whatsapp", "WHATSAPP NUMBER COPIED")}
                  >
                    {copiedKey === "whatsapp" ? "COPIED ✓" : "COPY"}
                  </button>
                </div>

                <div className="contact-divider" />

                <a className="contact-social" href={GITHUB} target="_blank" rel="noreferrer">
                  <span>GITHUB</span>
                  <strong>@Ad3n1x</strong>
                  <Arrow />
                </a>
                <a
                  className="contact-social"
                  href="https://www.linkedin.com/in/adeniran-victor-ba28a7432/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>LINKEDIN</span>
                  <strong>ADENIRAN VICTOR</strong>
                  <Arrow />
                </a>
              </div>

              <div className="contact-utility-actions">
                <button
                  type="button"
                  className={`copy-email copy-all-contact ${copiedKey === "all-contact" ? "is-copied" : ""}`}
                  onClick={() => copyContact(ALL_CONTACT_INFO, "all-contact", "ALL CONTACT INFO COPIED")}
                >
                  <span>{copiedKey === "all-contact" ? "ALL CONTACT INFO COPIED ✓" : "COPY ALL CONTACT INFO"}</span>
                  <b>⧉</b>
                </button>
                <button
                  type="button"
                  className="copy-email download-vcard-btn"
                  onClick={downloadVCard}
                >
                  <span>EXPORT CONTACT .VCF</span>
                  <b>↓</b>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer page-width">
        <a className="brand" href="#home">
          AD<span>3</span>N1X<span className="brand-cursor">_</span>
        </a>
        <p>Built with curiosity. Refined through practice.</p>
        <a href="#home" className="footer-top-link">BACK TO TOP ↑</a>
        <span className="footer-meta">© AD3N1X · 2026 · {localTime}</span>
      </footer>

      <CommandPalette
        open={commandOpen}
        onClose={closeCommand}
        projects={liveProjects}
        spectrum={spectrum}
        onCycleSpectrum={cycleSpectrum}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onCopyEmail={() => copyContact("adenix271@gmail.com", "primary-email", "PRIMARY EMAIL COPIED")}
        onCopyAllContact={() => copyContact(ALL_CONTACT_INFO, "all-contact", "ALL CONTACT INFO COPIED")}
        onDownloadVCard={downloadVCard}
        onFocusProject={handleFocusProject}
        playSound={playSound}
      />
    </div>
  );
}
