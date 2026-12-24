import { useEffect, useMemo, useRef, useState } from "react";

export default function CommandPalette({
  open,
  onClose,
  projects,
  spectrum,
  onCycleSpectrum,
  soundEnabled,
  onToggleSound,
  onCopyEmail,
  onCopyAllContact,
  onDownloadVCard,
  onFocusProject,
  playSound
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const navItems = [
      { id: "nav-home", group: "NAVIGATE", label: "Return to Top / Spatial Core", hint: "#home", run: () => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-work", group: "NAVIGATE", label: "Selected Systems & Live Previews", hint: "#work", run: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-approach", group: "NAVIGATE", label: "Approach & Mechatronics Trajectory", hint: "#approach", run: () => document.getElementById("approach")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-stack", group: "NAVIGATE", label: "Toolkit & Academic Roadmap", hint: "#stack", run: () => document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-repos", group: "NAVIGATE", label: "Live GitHub Repository Stream", hint: "#repositories", run: () => document.getElementById("repositories")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-contact", group: "NAVIGATE", label: "Open Channel / Contact Uplink", hint: "#contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) }
    ];

    const projectItems = (projects || []).map((proj) => ({
      id: `proj-${proj.name}`,
      group: "PROJECTS",
      label: `Inspect ${proj.name}`,
      hint: proj.live ? "LIVE PREVIEW" : "SOURCE",
      run: () => onFocusProject?.(proj.name)
    }));

    const actionItems = [
      { id: "act-email", group: "ACTIONS", label: "Copy Primary Email (adenix271@gmail.com)", hint: "CLIPBOARD", run: onCopyEmail },
      { id: "act-copy-all", group: "ACTIONS", label: "Copy Full Contact Card", hint: "CLIPBOARD", run: onCopyAllContact },
      { id: "act-vcard", group: "ACTIONS", label: "Download Contact Card (.VCF)", hint: "EXPORT", run: onDownloadVCard },
      { id: "act-spectrum", group: "INTERFACE", label: `Switch Visual Spectrum (Current: ${spectrum.toUpperCase()})`, hint: "THEME", run: onCycleSpectrum },
      { id: "act-sound", group: "INTERFACE", label: `${soundEnabled ? "Mute" : "Enable"} Synthesized UI Sound FX`, hint: soundEnabled ? "ON" : "OFF", run: onToggleSound },
      { id: "act-gh", group: "EXTERNAL", label: "Open GitHub Profile (@Ad3n1x)", hint: "↗", run: () => window.open("https://github.com/Ad3n1x", "_blank", "noreferrer") },
      { id: "act-li", group: "EXTERNAL", label: "Open LinkedIn Profile", hint: "↗", run: () => window.open("https://www.linkedin.com/in/adeniran-victor-ba28a7432/", "_blank", "noreferrer") },
      { id: "act-devto", group: "EXTERNAL", label: "Read 'Beyond Tutorials' on DEV Community", hint: "↗", run: () => window.open("https://dev.to/ade_nix_271/beyond-tutorials-my-journey-into-building-real-software-products-2cid", "_blank", "noreferrer") }
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [projects, spectrum, soundEnabled, onCopyEmail, onCopyAllContact, onDownloadVCard, onCycleSpectrum, onToggleSound, onFocusProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onEsc = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onEsc);
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (cmd) => {
    if (!cmd) return;
    playSound?.("confirm");
    onClose();
    window.setTimeout(() => cmd.run?.(), 40);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(filtered[activeIndex]);
    }
  };

  return (
    <div className="cmd-backdrop" onClick={onClose} role="presentation">
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="AD3N1X Spatial Command Palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-input-row">
          <span className="cmd-prompt-glyph" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command, project name, or action…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox" aria-label="Available commands">
          {filtered.length ? (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item ${idx === activeIndex ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => execute(cmd)}
              >
                <span className="cmd-group">{cmd.group}</span>
                <span className="cmd-label">{cmd.label}</span>
                <span className="cmd-hint">{cmd.hint}</span>
              </button>
            ))
          ) : (
            <div className="cmd-empty">NO MATCHING DIRECTIVES FOUND</div>
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ NAVIGATE · ↵ EXECUTE · ESC DISMISS</span>
          <span>AD3N1X // COMMAND DECK</span>
        </div>
      </div>
    </div>
  );
}
