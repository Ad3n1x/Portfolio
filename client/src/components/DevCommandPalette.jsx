import { useEffect, useMemo, useRef, useState } from "react";

export default function DevCommandPalette({
  open,
  onClose,
  projects,
  projectNotes,
  basePath,
  onFocusProject,
  onCopyEmail,
  onCopyAllContact,
  onDownloadVCard
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const scrollBehavior = () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    const scrollToSection = (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      } else {
        el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
    };

    const nav = [
      { id: "goto-home", group: "JUMP", label: "Overview / Hero", hint: "#home", run: () => scrollToSection("home") },
      { id: "goto-work", group: "JUMP", label: "Selected Work & Live Previews", hint: "#work", run: () => scrollToSection("work") },
      { id: "goto-approach", group: "JUMP", label: "How I Work & Approach", hint: "#approach", run: () => scrollToSection("approach") },
      { id: "goto-stack", group: "JUMP", label: "Toolkit in Progress", hint: "#stack", run: () => scrollToSection("stack") },
      { id: "goto-repos", group: "JUMP", label: "GitHub Repository Shelf", hint: "#repositories", run: () => scrollToSection("repositories") },
      { id: "goto-contact", group: "JUMP", label: "Open Channel / Contact", hint: "#contact", run: () => scrollToSection("contact") },
      { id: "goto-notes", group: "JUMP", label: "Project notes and engineering decisions", hint: "#project-notes", run: () => scrollToSection("project-notes") }
    ];

    const projItems = (projects || []).map((project) => ({
      id: `proj-${project.name}`,
      group: "PROJECTS",
      label: `Inspect ${project.name}`,
      hint: project.live ? "LIVE" : "REPO",
      run: () => onFocusProject?.(project.name)
    }));

    const notesItems = (projectNotes || []).map((note) => ({
      id: `note-${note.slug}`,
      group: "NOTE",
      label: `${note.name} — ${note.summary}`,
      hint: note.path,
      run: () => {
        const target = `${basePath || ""}${note.path}`;
        window.location.assign(target);
      }
    }));

    const actions = [
      { id: "act-email", group: "ACTION", label: "Copy Primary Email (adenix271@gmail.com)", hint: "COPY", run: onCopyEmail },
      { id: "act-all", group: "ACTION", label: "Copy Full Contact Details", hint: "COPY", run: onCopyAllContact },
      { id: "act-vcf", group: "ACTION", label: "Download Contact Card (.VCF)", hint: "EXPORT", run: onDownloadVCard },
      { id: "act-gh", group: "LINK", label: "Open GitHub Profile (@Ad3n1x)", hint: "↗", run: () => window.open("https://github.com/Ad3n1x", "_blank", "noreferrer") },
      { id: "act-li", group: "LINK", label: "Open LinkedIn Profile", hint: "↗", run: () => window.open("https://www.linkedin.com/in/adeniran-victor-ba28a7432/", "_blank", "noreferrer") },
      { id: "act-devto", group: "LINK", label: "Read 'Beyond Tutorials' on DEV Community", hint: "↗", run: () => window.open("https://dev.to/ade_nix_271/beyond-tutorials-my-journey-into-building-real-software-products-2cid", "_blank", "noreferrer") }
    ];

    return [...nav, ...projItems, ...notesItems, ...actions];
  }, [projects, projectNotes, basePath, onFocusProject, onCopyEmail, onCopyAllContact, onDownloadVCard]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyEsc = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyEsc);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (cmd) => {
    if (!cmd) return;
    onClose();
    window.setTimeout(() => cmd.run?.(), 30);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="presentation">
      <div
        className="cmdk-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="AD3N1X developer command palette"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="cmdk-input-bar">
          <span className="cmdk-prompt" aria-hidden="true">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to section, filter project, or run a command…"
            aria-label="Search developer commands"
          />
          <kbd className="cmdk-esc">ESC</kbd>
        </div>

        <div className="cmdk-list" role="listbox" aria-label="Commands">
          {filtered.length ? (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmdk-row ${idx === activeIndex ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(cmd)}
              >
                <span className="cmdk-group">{cmd.group}</span>
                <span className="cmdk-label">{cmd.label}</span>
                <span className="cmdk-hint">{cmd.hint}</span>
              </button>
            ))
          ) : (
            <div className="cmdk-empty">NO MATCHING COMMANDS FOUND</div>
          )}
        </div>

        <div className="cmdk-foot">
          <span>↑↓ NAVIGATE · ↵ RUN · ESC CLOSE</span>
          <span>AD3N1X // CMD.K</span>
        </div>
      </div>
    </div>
  );
}
