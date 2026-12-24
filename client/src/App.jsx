import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DevCommandPalette from "./components/DevCommandPalette.jsx";

const GITHUB = "https://github.com/Ad3n1x";
const BASE_PATH = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
const projectNoteUrl = (path) => `${BASE_PATH}${path}`;

const projectNotes = [
  {
    index: "01",
    slug: "quickcart",
    name: "QuickCart",
    summary: "commerce workflows for small businesses",
    stack: ["REACT", "NODE.JS", "MONGODB"],
    path: "/projects/quickcart/"
  },
  {
    index: "02",
    slug: "adverse",
    name: "ADVERSE",
    summary: "public-source search and research",
    stack: ["TYPESCRIPT", "VITE", "NODE.JS"],
    path: "/projects/adverse/"
  },
  {
    index: "03",
    slug: "unitrack",
    name: "UNI-TRACK",
    summary: "productivity and activity tracking",
    stack: ["REACT", "JAVASCRIPT", "VITE"],
    path: "/projects/unitrack/"
  },
  {
    index: "04",
    slug: "cuewise",
    name: "Cuewise",
    summary: "conversation reflection and reply coaching",
    stack: ["JAVASCRIPT", "OCR", "AI"],
    path: "/projects/cuewise/"
  },
  {
    index: "05",
    slug: "quiz-app",
    name: "Quiz App",
    summary: "interactive STEM learning",
    stack: ["HTML", "CSS", "JAVASCRIPT"],
    path: "/projects/quiz-app/"
  }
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
    repoSlug: "Ad3n1x/ADVERSE",
    domain: "adverse-web.onrender.com",
    code: "00"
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
    repoSlug: "Ad3n1x/QuickCart",
    domain: "quick-cart-ad3n1x.vercel.app",
    code: "02"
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
    repoSlug: "Ad3n1x/UNI-TRACK",
    domain: "unitrack-app.vercel.app",
    code: "01"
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
    repoSlug: "Ad3n1x/Quiz-App",
    domain: "quiz-app-henna-omega.vercel.app",
    code: "03"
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
    repoSlug: "Ad3n1x/AI-CONV-HELP",
    domain: "ai-conv-help.vercel.app",
    code: "04"
  }
];

const capabilities = [
  {
    n: "01",
    title: "Interface development",
    body: "Semantic HTML, responsive CSS, accessible patterns, and purposeful interactions.",
    tags: ["HTML5", "CSS3", "A11Y"],
    status: "IN USE",
    level: 4
  },
  {
    n: "02",
    title: "JavaScript foundations",
    body: "DOM interaction, application logic, events, arrays, functions, and debugging.",
    tags: ["ES6+", "DOM", "DEBUGGING"],
    status: "IN USE",
    level: 4
  },
  {
    n: "03",
    title: "React in practice",
    body: "Components, props, state, and building interfaces with Vite.",
    tags: ["REACT", "VITE", "JSX"],
    status: "SHIPPING",
    level: 3
  },
  {
    n: "04",
    title: "Full-stack exploration",
    body: "Learning Node.js, Express, APIs, MongoDB, and how frontend and backend fit together.",
    tags: ["NODE.JS", "EXPRESS", "MONGODB"],
    status: "EXPLORING",
    level: 3
  },
  {
    n: "05",
    title: "Python",
    body: "Current learning focus — building programming skills and problem-solving through practice.",
    tags: ["PYTHON", "PRACTICE"],
    status: "LEARNING NOW",
    level: 2
  },
  {
    n: "06",
    title: "TypeScript",
    body: "Planned next step — adding static typing to JavaScript projects.",
    tags: ["TYPESCRIPT", "TYPES"],
    status: "NEXT STEP",
    level: 1
  }
];

const ALL_CONTACT_INFO =
  "AD3N1X — CONTACT INFORMATION\nName: Adeniran Victor Adebowale\nPrimary email: adenix271@gmail.com\nAlternate email: adeniranabe@outlook.com\nPhone: 0703 923 7610 / 0901 695 3597\nWhatsApp: 0703 923 7610 (https://wa.me/2347039237610)\nGitHub: https://github.com/Ad3n1x\nLinkedIn: https://www.linkedin.com/in/adeniran-victor-ba28a7432/\nLocation: Osogbo, Nigeria";

const TERMINAL_RESPONSES = {
  whoami: "Adeniran Victor Adebowale (AD3N1X) — Software Developer in Osogbo, Nigeria. Aspiring Mechatronics Engineering student.",
  stack: "React · JavaScript · Node.js · Express · MongoDB · Python (active focus) · TypeScript (planned next)",
  projects: "ADVERSE · QuickCart · UNI-TRACK · Quiz App · Cuewise (scroll down to #work or press Cmd/Ctrl+K)",
  status: "Diploma in Computer Software Engineering at SQI College of ICT (expected Nov 2026). Learning Python.",
  contact: "adenix271@gmail.com · github.com/Ad3n1x · linkedin.com/in/adeniran-victor-ba28a7432",
  help: "Available commands: whoami, stack, projects, status, contact, clear"
};

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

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

function getProjectMark(name = "") {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (normalized === "unitrack") return "U/";
  if (normalized === "quickcart") return "Q+";
  if (normalized.includes("piggyvest")) return "PV";
  if (normalized.includes("mixlr")) return "MX";
  if (normalized.includes("blog")) return "B/";
  if (normalized.includes("quiz")) return "QZ";
  const words = name.trim().split(/[\s_-]+/).filter(Boolean);
  return words.length > 1
    ? words.slice(0, 2).map((word) => word[0]).join("").toUpperCase()
    : (words[0] || "PR").slice(0, 2).toUpperCase();
}

function ProjectCard({ project, onCopyClone }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [cloneCopied, setCloneCopied] = useState(false);
  const repoSlug = project.repoSlug || project.repo.replace(/^https?:\/\/github\.com\//i, "");

  const handleCopyClone = () => {
    onCopyClone(`git clone ${project.repo}.git`, project.name);
    setCloneCopied(true);
    window.setTimeout(() => setCloneCopied(false), 1800);
  };

  return (
    <article className="project-card">
      <div className="project-card-top">
        <span>SELECTED BUILD / {project.code}</span>
        <span className="project-signal"><i /> PROJECT</span>
      </div>
      <div className="project-art" aria-hidden="true">
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <span className="art-mark">{getProjectMark(project.name)}</span>
        <span className="art-index">{project.code}</span>
      </div>
      <div className="project-content">
        <p className="eyebrow">{project.type}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="project-repo-bar">
          <code>git / {repoSlug}</code>
          <button
            type="button"
            className={`clone-copy-btn ${cloneCopied ? "is-copied" : ""}`}
            onClick={handleCopyClone}
            aria-label={`Copy git clone command for ${project.name}`}
          >
            {cloneCopied ? "CLONE COPIED ✓" : "COPY GIT CLONE"}
          </button>
        </div>
        <button
          className="case-study-toggle"
          type="button"
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen(!detailsOpen)}
        >
          {detailsOpen ? "CLOSE CASE STUDY −" : "EXPLORE CASE STUDY +"}
          <span>{detailsOpen ? "LESS" : "OVERVIEW"}</span>
        </button>
        {detailsOpen && (
          <div className="case-study-details">
            <p>{project.details}</p>
            <h4>PROJECT FOCUS</h4>
            <ul>{project.focus.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        <div className="project-links">
          {project.projectPage && (
            <a href={projectNoteUrl(project.projectPage)}>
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

function LivePreviewCard({ project, index }) {
  const [previewState, setPreviewState] = useState("loading");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [refreshKey, setRefreshKey] = useState(0);
  const previewKey = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const screenshotVariant = previewDevice === "mobile" ? "-mobile" : "";
  const screenshotUrl = `${import.meta.env.BASE_URL}previews/${previewKey}${screenshotVariant}.png?v=${refreshKey}`;
  const domain = project.domain || extractDomain(project.live);

  const refreshPreview = () => {
    setPreviewState("loading");
    setRefreshKey((value) => value + 1);
  };

  const selectPreviewDevice = (device) => {
    setPreviewDevice(device);
    setPreviewState("loading");
    setRefreshKey(0);
  };

  return (
    <article className="live-preview-card">
      <div className="live-preview-urlbar">
        <span className="urlbar-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="urlbar-host">{domain}</span>
        <span className="urlbar-res">{previewDevice === "mobile" ? "390×844" : "DESKTOP"}</span>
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
          <span className="preview-ready">CAPTURE READY <i /></span>
        )}
        <span className="preview-open">OPEN LIVE ↗</span>
      </a>
      <div className="live-preview-info">
        <div>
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
              <a href={projectNoteUrl(project.projectPage)}>CASE STUDY ↗</a>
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

function smoothScrollToId(id, headerEl) {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduced ? "auto" : "smooth";
  if (!id || id === "home") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const headerHeight = headerEl?.offsetHeight || (window.innerWidth <= 820 ? 68 : 80);
  const top = target.getBoundingClientRect().top + window.scrollY - (headerHeight + 12);
  window.scrollTo({ top: Math.max(0, top), behavior });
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
  const [noteQuery, setNoteQuery] = useState("");
  const [showIntroLoader, setShowIntroLoader] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [copiedKey, setCopiedKey] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // Interactive terminal shell inside PERSONALITY.SYS card
  const [shellOpen, setShellOpen] = useState(false);
  const [shellInput, setShellInput] = useState("");
  const [shellHistory, setShellHistory] = useState([
    { cmd: "help", out: TERMINAL_RESPONSES.help }
  ]);
  const shellInputRef = useRef(null);
  const shellOutputRef = useRef(null);
  const liveSearchRef = useRef(null);
  const headerRef = useRef(null);
  const progressBarRef = useRef(null);
  const heroTimeRef = useRef(null);
  const contactTimeRef = useRef(null);
  const footerTimeRef = useRef(null);
  const activeSectionRef = useRef("");

  const handleAnchorClick = useCallback((event, targetId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    smoothScrollToId(targetId, headerRef.current);
    if (typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", targetId === "home" ? "#home" : `#${targetId}`);
    }
  }, []);

  // Close fixed mobile menu cleanly on Escape, outside click, or resizing to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    const onEsc = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 820) setMobileMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEsc);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEsc);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  // Fast boot sequence matching the earlier AD3N1X boot identity
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setShowIntroLoader(false), reducedMotion ? 0 : 750);
    return () => window.clearTimeout(timer);
  }, []);

  // Lock background scrolling cleanly while Command Palette is open
  useEffect(() => {
    const rootEl = document.documentElement;
    if (commandOpen) {
      rootEl.classList.add("modal-open");
    } else {
      rootEl.classList.remove("modal-open");
    }
    return () => rootEl.classList.remove("modal-open");
  }, [commandOpen]);

  // Keep interactive terminal output scrolled to latest command
  useEffect(() => {
    if (shellOpen && shellOutputRef.current) {
      shellOutputRef.current.scrollTop = shellOutputRef.current.scrollHeight;
    }
  }, [shellHistory, shellOpen]);

  // Live West Africa Time (Osogbo, Nigeria — Africa/Lagos) via direct DOM refs (zero React re-renders)
  useEffect(() => {
    const tick = () => {
      let label = "WAT";
      try {
        const wat = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        label = `${wat} WAT`;
      } catch {
        label = "WAT";
      }
      if (heroTimeRef.current) heroTimeRef.current.textContent = label;
      if (contactTimeRef.current) contactTimeRef.current.textContent = label;
      if (footerTimeRef.current) footerTimeRef.current.textContent = label;
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // 60/120fps rAF scroll engine: GPU progress bar, crisp fixed header state, animation pause, active section tracking & shortcuts
  useEffect(() => {
    const rootEl = document.documentElement;
    const sectionIds = ["work", "approach", "stack", "repositories", "contact", "project-notes"];
    let rafId = 0;
    let scrollIdleTimer = 0;

    const updateScrollMetrics = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const total = rootEl.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      if (headerRef.current) {
        headerRef.current.classList.toggle("is-scrolled", y > 12);
      }

      const readingLine = window.innerHeight * 0.32;
      let current = "";
      for (let i = 0; i < sectionIds.length; i++) {
        const el = document.getElementById(sectionIds[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= readingLine) {
          current = sectionIds[i];
        }
      }
      if (current !== activeSectionRef.current) {
        activeSectionRef.current = current;
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rootEl.classList.contains("is-scrolling")) {
        rootEl.classList.add("is-scrolling");
      }
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        rootEl.classList.remove("is-scrolling");
      }, 140);

      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollMetrics);
      }
    };

    updateScrollMetrics();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Subtle once-only entrance polish as sections scroll into view (never hides SSR/reduced-motion content)
    let revealObserver;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      const revealNodes = document.querySelectorAll("[data-scroll-reveal]");
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
      );
      revealNodes.forEach((node) => revealObserver.observe(node));
    }

    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }
      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !commandOpen
      ) {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === "input" || tag === "textarea") return;
        const target = liveSearchRef.current || document.getElementById("live-project-search");
        if (target) {
          event.preventDefault();
          const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
          target.scrollIntoView({ behavior, block: "center" });
          window.setTimeout(() => target.focus(), behavior === "smooth" ? 260 : 0);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(scrollIdleTimer);
      rootEl.classList.remove("is-scrolling");
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      revealObserver?.disconnect();
    };
  }, [commandOpen]);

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

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? "" : curr));
    }, 2200);
  }, []);

  const copyContact = useCallback(
    async (value, key = value, toastLabel = "COPIED TO CLIPBOARD") => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        window.prompt("Copy this contact information:", value);
      }
      setCopiedKey(key);
      showToast(toastLabel);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? "" : curr));
      }, 1800);
    },
    [showToast]
  );

  const copyGitClone = useCallback(
    async (commandText, projectName) => {
      try {
        await navigator.clipboard.writeText(commandText);
      } catch {
        window.prompt("Copy git clone command:", commandText);
      }
      showToast(`GIT CLONE COPIED // ${projectName.toUpperCase()}`);
    },
    [showToast]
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
  }, [showToast]);

  const runShellCommand = (rawCommand) => {
    const cleaned = rawCommand.trim().toLowerCase().replace(/^>\s*/, "");
    if (!cleaned) return;
    if (cleaned === "clear") {
      setShellHistory([{ cmd: "clear", out: "Terminal cleared. Try: whoami, stack, projects, status, contact" }]);
      return;
    }
    const reply = TERMINAL_RESPONSES[cleaned] || `command not found: ${cleaned} — try whoami, stack, projects, status, contact`;
    setShellHistory((prev) => [...prev.slice(-3), { cmd: cleaned, out: reply }]);
  };

  const allContactAction = useCallback(
    () => copyContact(ALL_CONTACT_INFO, "all-contact", "ALL CONTACT INFO COPIED"),
    [copyContact]
  );

  const copyPrimaryEmail = useCallback(
    () => copyContact("adenix271@gmail.com", "primary-email", "EMAIL COPIED // adenix271@gmail.com"),
    [copyContact]
  );

  const handleFocusProject = useCallback(
    (projectName) => {
      setLiveProjectQuery(projectName);
      setLiveProjectFilter("all");
      smoothScrollToId("work", headerRef.current);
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
        repoSlug: repo.full_name || `Ad3n1x/${repo.name}`,
        domain: extractDomain(repo.homepage.trim()),
        code: String(featuredOverrides.length + index + 1).padStart(2, "0"),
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

  const filteredProjectNotes = useMemo(() => {
    const q = noteQuery.trim().toLowerCase();
    if (!q) return projectNotes;
    return projectNotes.filter((note) =>
      `${note.name} ${note.summary} ${note.slug} ${note.stack.join(" ")}`.toLowerCase().includes(q)
    );
  }, [noteQuery]);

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

  const repoLanguageStats = useMemo(() => {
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
        pct: total ? Math.round((count / total) * 100) : 0
      }));
  }, [repositories]);

  return (
    <div className="site-shell">
      {showIntroLoader && (
        <div
          className="boot-loader"
          role="status"
          aria-label="Loading portfolio"
          onClick={() => setShowIntroLoader(false)}
        >
          <div className="boot-loader-grid" aria-hidden="true" />
          <div className="boot-loader-core">
            <span className="boot-loader-label">INITIALIZING PORTFOLIO</span>
            <div className="boot-loader-mark" aria-hidden="true">
              <span>AD</span><b>3</b><span>N1X</span><i>_</i>
            </div>
            <div className="boot-loader-track"><span /></div>
            <span className="boot-loader-status">THINK <b>→</b> BUILD <b>→</b> REFINE</span>
          </div>
          <span className="boot-loader-index">SYS.BOOT / 001</span>
        </div>
      )}

      <div className="ambient" aria-hidden="true" />

      {toastMessage && (
        <div className="dev-toast" role="status" aria-live="polite">
          <span className="dev-toast-prompt">&gt;_</span> {toastMessage}
        </div>
      )}

      <header ref={headerRef} className="header">
        <div ref={progressBarRef} className="header-progress" aria-hidden="true" />
        <a className="brand" href="#home" onClick={(event) => handleAnchorClick(event, "home")} aria-label="AD3N1X home">
          AD<span>3</span>N1X<span className="brand-cursor">_</span>
        </a>
        <nav
          id="main-navigation"
          className={`nav ${mobileMenuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <a
            className={activeSection === "work" ? "is-active" : ""}
            onClick={(event) => handleAnchorClick(event, "work")}
            href="#work"
          >
            WORK <span>01</span>
          </a>
          <a
            className={activeSection === "approach" ? "is-active" : ""}
            onClick={(event) => handleAnchorClick(event, "approach")}
            href="#approach"
          >
            APPROACH <span>02</span>
          </a>
          <a
            className={activeSection === "stack" ? "is-active" : ""}
            onClick={(event) => handleAnchorClick(event, "stack")}
            href="#stack"
          >
            STACK <span>03</span>
          </a>
          <div className="nav-mobile-extra">
            <button
              type="button"
              className="nav-mobile-cmd"
              onClick={() => {
                setMobileMenuOpen(false);
                setCommandOpen(true);
              }}
            >
              &gt;_ OPEN COMMAND PALETTE (⌘K)
            </button>
          </div>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="header-cmd"
            aria-label="Open command palette (Command or Control + K)"
            onClick={() => setCommandOpen(true)}
          >
            <span aria-hidden="true">&gt;_</span>
            <span className="header-cmd-label">CMD</span>
            <kbd>⌘K</kbd>
          </button>
          <a
            className={`header-contact ${activeSection === "contact" ? "is-active" : ""}`}
            onClick={(event) => handleAnchorClick(event, "contact")}
            href="#contact"
          >
            CONTACT <Arrow />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="main-navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "CLOSE −" : "MENU +"}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero page-width">
          <div className="hero-main">
            <div className="hero-kicker">
              <span className="pulse" /> SOFTWARE ENGINEERING · ASPIRING MECHATRONICS
            </div>
            <h1>
              Software by craft.
              <br />
              <span>Systems by curiosity.</span>
              <br />
              Built to connect<span className="acid">.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m AD3N1X — currently pursuing a Professional Diploma in Computer Software Engineering at SQI
              College of ICT, while working toward a future in Mechatronics Engineering. I build software and
              explore how intelligent systems connect code with the physical world.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work" onClick={(event) => handleAnchorClick(event, "work")}>
                EXPLORE MY WORK <span>↓</span>
              </a>
              <a className="btn btn-quiet" href={GITHUB} target="_blank" rel="noreferrer">
                GITHUB PROFILE <Arrow />
              </a>
              <button
                type="button"
                className="btn btn-terminal"
                onClick={() => {
                  setShellOpen(true);
                  window.setTimeout(() => shellInputRef.current?.focus(), 60);
                }}
              >
                &gt;_ RUN SHELL
              </button>
            </div>
            <div className="hero-meta">
              <span>BASED IN OSOGBO, NIGERIA</span>
              <span>LOCAL <span ref={heroTimeRef}>WAT</span></span>
              <span>LEARN / BUILD / REFINE</span>
              <span className="hero-branch">GIT: MAIN</span>
            </div>
          </div>

          <aside className="identity-card" aria-label="Developer profile">
            <div className="identity-head">
              <span>PERSONALITY.SYS</span>
              <span className="identity-head-actions">
                <span>BUILD 2026.10</span>
                <button
                  type="button"
                  className={`shell-toggle-btn ${shellOpen ? "is-open" : ""}`}
                  aria-expanded={shellOpen}
                  onClick={() => {
                    setShellOpen((prev) => !prev);
                    window.setTimeout(() => shellInputRef.current?.focus(), 50);
                  }}
                >
                  {shellOpen ? "SHELL −" : ">_ SHELL"}
                </button>
              </span>
            </div>
            <div className="identity-symbol">
              <span>AD</span><b>3</b><span>N1X</span><i>_</i>
            </div>
            <div className="identity-rule" />
            <div className="identity-line"><span>DEFAULT MODE</span><strong>CURIOUS</strong></div>
            <div className="identity-line"><span>WORKFLOW</span><strong>THINK → BUILD → TEST</strong></div>
            <div className="identity-line"><span>CORE BELIEF</span><strong>USEFUL OVER NOISY</strong></div>
            <div className="identity-bottom">
              <span><i /> CURRENTLY LEARNING</span>
              <span>0xAD3N1X</span>
            </div>

            <div className="identity-shell">
              <div className="shell-quick-cmds" role="group" aria-label="Quick developer terminal commands">
                {["whoami", "stack", "projects", "contact"].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className="shell-chip"
                    onClick={() => {
                      setShellOpen(true);
                      runShellCommand(cmd);
                    }}
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              {shellOpen && (
                <div className="shell-console">
                  <div ref={shellOutputRef} className="shell-output" aria-live="polite">
                    {shellHistory.map((entry, idx) => (
                      <div className="shell-entry" key={`${entry.cmd}-${idx}`}>
                        <span className="shell-cmd-line">ad3n1x@portfolio:~$ {entry.cmd}</span>
                        <span className="shell-out-line">{entry.out}</span>
                      </div>
                    ))}
                  </div>
                  <form
                    className="shell-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      runShellCommand(shellInput);
                      setShellInput("");
                    }}
                  >
                    <label htmlFor="identity-shell-input" className="shell-prompt-label">
                      ~$
                    </label>
                    <input
                      ref={shellInputRef}
                      id="identity-shell-input"
                      type="text"
                      className="shell-input"
                      value={shellInput}
                      onChange={(event) => setShellInput(event.target.value)}
                      placeholder="type help, whoami, stack, projects, contact…"
                      autoComplete="off"
                    />
                  </form>
                </div>
              )}
            </div>

            <div className="card-caption">LESS POSTURING.<br />MORE PROGRESS.</div>
          </aside>

          <div className="hero-index">PORTFOLIO / 001—026</div>
        </section>

        <div className="ticker" aria-label="Areas of focus">
          <div>
            FRONT-END DEVELOPMENT <b>✳</b> JAVASCRIPT <b>✳</b> REACT <b>✳</b> NODE.JS <b>✳</b> MONGODB <b>✳</b>{" "}
            RESPONSIVE UI <b>✳</b> DEBUGGING <b>✳</b> PYTHON [LEARNING] <b>✳</b> TYPESCRIPT [NEXT] <b>✳</b>{" "}
            FRONT-END DEVELOPMENT <b>✳</b> JAVASCRIPT <b>✳</b> REACT <b>✳</b> NODE.JS <b>✳</b> MONGODB <b>✳</b>{" "}
            RESPONSIVE UI <b>✳</b> DEBUGGING <b>✳</b>
          </div>
        </div>

        <section id="work" className="section page-width" data-scroll-reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>
                Made to be
                <br />
                <span>explored.</span>
              </h2>
            </div>
            <p className="section-note">
              Two featured builds, chosen to lead with product thinking and practical engineering. Open the live
              experience or inspect the source.
            </p>
          </div>

          <div className="featured-grid featured-grid-top">
            {projectsToFeature.slice(0, 2).map((project) => (
              <ProjectCard key={project.repo} project={project} onCopyClone={copyGitClone} />
            ))}
          </div>

          <p className="section-note auto-feature-note">
            Featured work is curated; the live gallery below discovers public projects from GitHub automatically.
          </p>

          <div className="live-work-head">
            <div>
              <p className="eyebrow">LIVE ON THE WEB</p>
              <h3>See it in action<span>.</span></h3>
            </div>
            <p>
              Captured desktop and mobile previews, live links, and source code in one place. WestCiti and the
              portfolio itself are intentionally excluded.
            </p>
          </div>

          <div className="live-project-explorer" aria-label="Filter live projects">
            <div className="live-project-search-top">
              <label className="live-project-search-label" htmlFor="live-project-search">
                SEARCH THE PROJECT SHELF
              </label>
              <kbd className="search-shortcut-kbd">PRESS / TO SEARCH</kbd>
            </div>
            <input
              ref={liveSearchRef}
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
                  onClick={() => setLiveProjectFilter(value)}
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
                <LivePreviewCard key={project.live} project={project} index={liveProjects.indexOf(project)} />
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
                }}
              >
                RESET EXPLORER ↺
              </button>
            </div>
          )}

          {repoState === "ready" && (
            <p className="live-gallery-footnote">
              {liveProjects.length} live project link{liveProjects.length === 1 ? "" : "s"} found from curated
              builds and public GitHub repositories. Desktop and mobile captures are refreshed automatically from
              deployed projects.
            </p>
          )}
        </section>

        <section id="approach" className="approach-section" data-scroll-reveal>
          <div className="page-width approach-layout">
            <div className="approach-heading">
              <p className="eyebrow">02 / HOW I WORK</p>
              <h2>
                I don&apos;t need
                <br />
                to know it all.
                <br />
                <span>I need to learn</span>
                <br />
                <span>what&apos;s next.</span>
              </h2>
              <div className="approach-id-box">
                <span className="id-box-tag">// identity.md</span>
                <p className="approach-identity">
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
              <p className="approach-identity">
                Read{" "}
                <a
                  href="https://dev.to/ade_nix_271/beyond-tutorials-my-journey-into-building-real-software-products-2cid"
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>Beyond Tutorials: My Journey Into Building Real Software Products</strong>
                </a>{" "}
                on DEV Community for a first-person account of the engineering process behind these projects.
              </p>

              <div className="principles-block">
                <div className="principles-head">
                  <span>// engineering_principles</span>
                  <span>v2026</span>
                </div>
                <div className="principles">
                  <div>
                    <span>01</span>
                    <strong>ASK WHY</strong>
                    <p>Understand the logic, not just the steps.</p>
                  </div>
                  <div>
                    <span>02</span>
                    <strong>SHIP SOMETHING</strong>
                    <p>Turn ideas into working experiments.</p>
                  </div>
                  <div>
                    <span>03</span>
                    <strong>REFINE HONESTLY</strong>
                    <p>Use feedback to make the next version better.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="section page-width stack-section" data-scroll-reveal>
          <div className="section-head">
            <div>
              <p className="eyebrow">03 / TOOLKIT IN PROGRESS</p>
              <h2>
                Learning the
                <br />
                <span>language.</span>
              </h2>
            </div>
            <p className="section-note">
              A grounded view of my current toolkit — with a distinction between foundations I use and technologies
              I&apos;m actively developing.
            </p>
          </div>

          <div className="capability-list">
            {capabilities.map((item) => (
              <article className="capability" key={item.n}>
                <span className="capability-number">{item.n}</span>
                <div className="capability-main">
                  <div className="capability-top">
                    <h3>{item.title}</h3>
                    <span className="capability-status">{item.status}</span>
                  </div>
                  <p>{item.body}</p>
                  <div className="capability-tags" aria-label="Related tools">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="capability-meter" aria-label={`Practice status level ${item.level} of 4`}>
                  {[1, 2, 3, 4].map((step) => (
                    <i key={step} className={step <= item.level ? "is-filled" : ""} />
                  ))}
                </div>
                <span className="capability-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>

          <div className="education-card">
            <div>
              <p className="eyebrow">CURRENT FORMAL PROGRAMME</p>
              <h3>Professional Diploma in Computer Software Engineering</h3>
              <p>SQI College of ICT · Expected November 2026</p>
              <p className="learning-detail">
                Academic aspiration: Mechatronics Engineering — a future study goal, not my current programme.
              </p>
              <p className="learning-detail">
                Python: current learning focus · TypeScript: planned next step
              </p>
            </div>
            <span className="learning-pill"><i /> IN PROGRESS</span>
          </div>
        </section>

        <section id="repositories" className="github-section" data-scroll-reveal>
          <div className="page-width github-layout">
            <div>
              <p className="eyebrow">04 / THE REPOSITORY SHELF</p>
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
                <span>{isRepoListAvailable ? String(repositories.length).padStart(2, "0") : "—"}</span>
              </div>

              {isRepoListAvailable && repoLanguageStats.length > 0 && (
                <div className="repo-lang-strip" aria-label="Public repository languages">
                  <div className="repo-lang-bar" aria-hidden="true">
                    {repoLanguageStats.map((stat) => (
                      <span key={stat.lang} style={{ width: `${stat.pct}%` }} />
                    ))}
                  </div>
                  <div className="repo-lang-list">
                    {repoLanguageStats.map((stat) => (
                      <span key={stat.lang}>
                        <i /> {stat.lang} <b>{stat.pct}%</b>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {isRepoListAvailable && projectsToShow.length > 0 ? (
                <>
                  <div className="repo-search-wrap">
                    <label htmlFor="repo-search">FIND A REPOSITORY</label>
                    <span>
                      {filteredRepositories.length} MATCH{filteredRepositories.length === 1 ? "" : "ES"}
                    </span>
                    <input
                      id="repo-search"
                      className="repo-search"
                      type="search"
                      placeholder="Search name, description, language…"
                      value={repoQuery}
                      onChange={(event) => setRepoQuery(event.target.value)}
                    />
                  </div>
                  <div className={`repo-list-wrap ${filteredRepositories.length > 4 ? "has-scroll" : ""}`}>
                    <div className="repo-list">
                      {filteredRepositories.length ? (
                        filteredRepositories.map((repo) => (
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
                                <span className="repo-language" key={repo.language}>
                                  {repo.language}
                                </span>
                              )}
                              {repo.updated_at && (
                                <span className="repo-age">{formatRelativeDate(repo.updated_at)}</span>
                              )}
                            </span>
                            <Arrow />
                          </a>
                        ))
                      ) : (
                        <p className="repo-no-results">No repositories match that search. Try another keyword.</p>
                      )}
                    </div>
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
                <button className="show-more" onClick={() => setShowAll(!showAll)}>
                  {showAll ? "SHOW LESS ↑" : "SHOW MORE REPOSITORIES ↓"}
                </button>
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section" data-scroll-reveal>
          <div className="page-width contact-layout">
            <div>
              <p className="eyebrow">05 / OPEN CHANNEL</p>
              <h2>
                Have a useful
                <br />
                problem to solve<span>?</span>
              </h2>
              <p className="contact-intro">
                Open to junior opportunities, internships, thoughtful collaborations, and projects where I can
                contribute while learning.
              </p>
              <div className="contact-terminal-note">
                <span className="status-dot" /> CHANNEL OPEN · OSOGBO, NG · <span ref={contactTimeRef}>WAT</span>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-head">
                <span className="contact-label">START A CONVERSATION</span>
                <span className="contact-file">contact.config</span>
              </div>

              <a className="contact-email" href="mailto:adenix271@gmail.com">
                adenix271@gmail.com <Arrow />
              </a>
              <button
                type="button"
                className={`copy-email ${copiedKey === "primary-email" ? "is-copied" : ""}`}
                onClick={copyPrimaryEmail}
              >
                {copiedKey === "primary-email" ? "EMAIL COPIED ✓" : "COPY EMAIL"}{" "}
                <span>{copiedKey === "primary-email" ? "✓" : "⧉"}</span>
              </button>

              <a className="contact-social" href="mailto:adeniranabe@outlook.com">
                <span>ALTERNATE EMAIL</span>
                <strong>adeniranabe@outlook.com</strong>
                <Arrow />
              </a>
              <button
                type="button"
                className={`copy-email ${copiedKey === "alt-email" ? "is-copied" : ""}`}
                onClick={() => copyContact("adeniranabe@outlook.com", "alt-email", "ALTERNATE EMAIL COPIED")}
              >
                {copiedKey === "alt-email" ? "COPIED ✓" : "COPY ALTERNATE EMAIL"}{" "}
                <span>{copiedKey === "alt-email" ? "✓" : "⧉"}</span>
              </button>

              <div className="contact-divider" />

              <a className="contact-social" href="tel:+2347039237610">
                <span>PHONE</span>
                <strong>0703 923 7610</strong>
                <Arrow />
              </a>
              <button
                type="button"
                className={`copy-email ${copiedKey === "phone-1" ? "is-copied" : ""}`}
                onClick={() => copyContact("0703 923 7610", "phone-1", "PHONE NUMBER COPIED")}
              >
                {copiedKey === "phone-1" ? "COPIED ✓" : "COPY PHONE NUMBER"}{" "}
                <span>{copiedKey === "phone-1" ? "✓" : "⧉"}</span>
              </button>

              <a className="contact-social" href="tel:+2349016953597">
                <span>PHONE</span>
                <strong>0901 695 3597</strong>
                <Arrow />
              </a>
              <button
                type="button"
                className={`copy-email ${copiedKey === "phone-2" ? "is-copied" : ""}`}
                onClick={() => copyContact("0901 695 3597", "phone-2", "SECONDARY PHONE COPIED")}
              >
                {copiedKey === "phone-2" ? "COPIED ✓" : "COPY PHONE NUMBER"}{" "}
                <span>{copiedKey === "phone-2" ? "✓" : "⧉"}</span>
              </button>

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
                className={`copy-email ${copiedKey === "whatsapp" ? "is-copied" : ""}`}
                onClick={() => copyContact("0703 923 7610", "whatsapp", "WHATSAPP NUMBER COPIED")}
              >
                {copiedKey === "whatsapp" ? "COPIED ✓" : "COPY WHATSAPP NUMBER"}{" "}
                <span>{copiedKey === "whatsapp" ? "✓" : "⧉"}</span>
              </button>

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

              <div className="contact-actions-row">
                <button
                  type="button"
                  className={`copy-email copy-all-contact ${copiedKey === "all-contact" ? "is-copied" : ""}`}
                  onClick={allContactAction}
                >
                  {copiedKey === "all-contact" ? "ALL COPIED ✓" : "COPY ALL CONTACT INFO"}{" "}
                  <span>{copiedKey === "all-contact" ? "✓" : "⧉"}</span>
                </button>
                <button type="button" className="copy-email copy-vcard" onClick={downloadVCard}>
                  DOWNLOAD .VCF <span>↓</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" aria-label="Portfolio footer and project notes">
        <div className="page-width">
          <section id="project-notes" className="footer-notes" aria-labelledby="project-notes-heading" data-scroll-reveal>
            <div className="footer-topline">
              <span className="footer-topline-left">
                <span className="pulse" aria-hidden="true" /> FOOTER // PROJECT_NOTES_INDEX
              </span>
              <span className="footer-topline-right">STATIC CASE STUDIES · PRERENDERED HTML</span>
            </div>

            <div className="footer-notes-head">
              <div>
                <p className="eyebrow">05 / CASE STUDY ARCHIVE</p>
                <h2 id="project-notes-heading">
                  Project notes and engineering <span>decisions</span>
                </h2>
              </div>
              <div className="footer-notes-intro">
                <p>
                  Explore individual pages describing the problems, workflows, engineering focus and limitations of
                  selected projects.
                </p>
                <span className="footer-notes-badge">
                  <i /> {projectNotes.length} NOTES INDEXED
                </span>
              </div>
            </div>

            <div className="footer-notes-panel">
              <div className="footer-notes-bar">
                <div className="footer-notes-bar-title">
                  <span className="footer-notes-prompt" aria-hidden="true">&gt;_</span>
                  <span>docs/project-notes/</span>
                  <code>INDEX</code>
                </div>
                <div className="footer-notes-bar-tools">
                  <label htmlFor="footer-notes-search" className="sr-only">
                    Filter project notes
                  </label>
                  <input
                    id="footer-notes-search"
                    type="search"
                    className="footer-notes-search"
                    value={noteQuery}
                    onChange={(event) => setNoteQuery(event.target.value)}
                    placeholder="filter notes…"
                    aria-label="Filter project notes"
                  />
                  <span className="footer-notes-count" aria-live="polite">
                    {String(filteredProjectNotes.length).padStart(2, "0")} /{" "}
                    {String(projectNotes.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <ul className="footer-notes-list" aria-label="Project case studies">
                {filteredProjectNotes.length ? (
                  filteredProjectNotes.map((note) => (
                    <li key={note.slug}>
                      <a className="footer-note-row" href={projectNoteUrl(note.path)}>
                        <span className="footer-note-num">{note.index}</span>
                        <span className="footer-note-main">
                          <span className="footer-note-text">
                            <strong>{note.name}</strong>
                            <span className="footer-note-dash"> — </span>
                            <span className="footer-note-summary">{note.summary}</span>
                          </span>
                          <code className="footer-note-path">{note.path}</code>
                        </span>
                        <span className="footer-note-stack" aria-hidden="true">
                          {note.stack.join(" · ")}
                        </span>
                        <span className="footer-note-cta">
                          READ NOTE <Arrow />
                        </span>
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="footer-notes-empty" role="status">
                    <span>No project notes match &ldquo;{noteQuery}&rdquo;.</span>
                    <button type="button" onClick={() => setNoteQuery("")}>
                      RESET FILTER ↺
                    </button>
                  </li>
                )}
              </ul>
            </div>
          </section>

          <div className="footer-grid">
            <div className="footer-brand-col">
              <a className="brand" href="#home" onClick={(event) => handleAnchorClick(event, "home")}>
                AD<span>3</span>N1X<span className="brand-cursor">_</span>
              </a>
              <p className="footer-tagline">Built with curiosity. Refined through practice.</p>
              <p className="footer-owner">Adeniran Victor Adebowale · Osogbo, Nigeria</p>
              <div className="footer-socials">
                <a href={GITHUB} target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
                <a href="https://www.linkedin.com/in/adeniran-victor-ba28a7432/" target="_blank" rel="noreferrer">
                  LINKEDIN <Arrow />
                </a>
                <a href="https://dev.to/ade_nix_271" target="_blank" rel="noreferrer">DEV.TO <Arrow /></a>
                <a href="mailto:adenix271@gmail.com">EMAIL <Arrow /></a>
              </div>
            </div>

            <nav className="footer-nav-col" aria-label="Footer navigation">
              <span className="footer-col-label">// navigate</span>
              <ul>
                <li><a href="#work" onClick={(event) => handleAnchorClick(event, "work")}><span>01</span> Selected Work</a></li>
                <li><a href="#approach" onClick={(event) => handleAnchorClick(event, "approach")}><span>02</span> How I Work</a></li>
                <li><a href="#stack" onClick={(event) => handleAnchorClick(event, "stack")}><span>03</span> Toolkit in Progress</a></li>
                <li><a href="#repositories" onClick={(event) => handleAnchorClick(event, "repositories")}><span>04</span> Repository Shelf</a></li>
                <li><a href="#contact" onClick={(event) => handleAnchorClick(event, "contact")}><span>05</span> Open Channel</a></li>
                <li><a href="#project-notes" onClick={(event) => handleAnchorClick(event, "project-notes")}><span>06</span> Project Notes</a></li>
              </ul>
            </nav>

            <div className="footer-actions-col">
              <span className="footer-col-label">// quick_actions</span>
              <a className="footer-email-link" href="mailto:adenix271@gmail.com">
                adenix271@gmail.com <Arrow />
              </a>
              <div className="footer-action-buttons">
                <button
                  type="button"
                  className={`footer-action-btn ${copiedKey === "primary-email" ? "is-copied" : ""}`}
                  onClick={copyPrimaryEmail}
                >
                  {copiedKey === "primary-email" ? "EMAIL COPIED ✓" : "COPY EMAIL"}{" "}
                  <span>{copiedKey === "primary-email" ? "✓" : "⧉"}</span>
                </button>
                <button
                  type="button"
                  className="footer-action-btn"
                  onClick={() => setCommandOpen(true)}
                >
                  &gt;_ CMD PALETTE <kbd>⌘K</kbd>
                </button>
                <a className="footer-action-btn" href={GITHUB} target="_blank" rel="noreferrer">
                  GITHUB / @Ad3n1x <Arrow />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">© AD3N1X · 2026 · ADENIRAN VICTOR ADEBOWALE</span>
            <span className="footer-status">
              <i /> OSOGBO, NG · <span ref={footerTimeRef}>WAT</span> · REACT + VITE
            </span>
            <a className="footer-top-link" href="#home" onClick={(event) => handleAnchorClick(event, "home")}>
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

      <DevCommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        projects={liveProjects}
        projectNotes={projectNotes}
        basePath={BASE_PATH}
        onFocusProject={handleFocusProject}
        onCopyEmail={copyPrimaryEmail}
        onCopyAllContact={allContactAction}
        onDownloadVCard={downloadVCard}
      />
    </div>
  );
}
