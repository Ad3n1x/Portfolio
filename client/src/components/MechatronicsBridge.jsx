import { useState } from "react";

const TRAJECTORY_NODES = [
  {
    id: "software",
    step: "LAYER 01",
    status: "ACTIVE TODAY",
    title: "Software Systems",
    subtitle: "SQI College of ICT · Software Engineering Diploma",
    detail:
      "Building practical web applications, responsive interfaces, REST APIs, data models, and real user workflows today through hands-on shipping."
  },
  {
    id: "control",
    step: "LAYER 02",
    status: "BRIDGING NOW",
    title: "Logic & Automation",
    subtitle: "Python (Current Focus) · TypeScript (Next)",
    detail:
      "Deepening algorithmic problem-solving, systems thinking, authentication, validation, and disciplined testing so software behaves predictably under load."
  },
  {
    id: "mechatronics",
    step: "LAYER 03",
    status: "FUTURE ASPIRATION",
    title: "Mechatronics Frontier",
    subtitle: "Intended Next Academic Direction",
    detail:
      "Longer-term academic aspiration to study how mechanical systems, electronics, control theory, and software integrate into intelligent physical machines."
  }
];

const LOOP_STEPS = [
  { key: "ask", num: "01", title: "ASK WHY", desc: "Understand the logic, not just the steps." },
  { key: "ship", num: "02", title: "SHIP SOMETHING", desc: "Turn ideas into working experiments." },
  { key: "refine", num: "03", title: "REFINE HONESTLY", desc: "Use feedback to make the next version better." }
];

export default function MechatronicsBridge({ playSound }) {
  const [activeNodeId, setActiveNodeId] = useState("software");
  const [pulseStep, setPulseStep] = useState(-1);
  const [pulsing, setPulsing] = useState(false);

  const activeNode = TRAJECTORY_NODES.find((n) => n.id === activeNodeId) || TRAJECTORY_NODES[0];

  const triggerPulse = () => {
    if (pulsing) return;
    setPulsing(true);
    playSound?.("pulse");
    setPulseStep(0);
    window.setTimeout(() => setPulseStep(1), 360);
    window.setTimeout(() => {
      setPulseStep(2);
      playSound?.("confirm");
    }, 720);
    window.setTimeout(() => {
      setPulsing(false);
    }, 1350);
  };

  return (
    <div className="mech-bridge-panel">
      <div className="mech-bridge-head">
        <span><i /> CYBER-PHYSICAL TRAJECTORY MAP</span>
        <span className="mech-bridge-code">SW → CTRL → MECH</span>
      </div>

      <div className="mech-nodes-grid" role="tablist" aria-label="Software to Mechatronics engineering trajectory">
        {TRAJECTORY_NODES.map((node, idx) => {
          const selected = node.id === activeNodeId;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`mech-node-card ${selected ? "is-active" : ""}`}
              onClick={() => {
                setActiveNodeId(node.id);
                playSound?.("click");
              }}
            >
              <div className="mech-node-top">
                <span className="mech-node-step">{node.step}</span>
                <span className={`mech-node-badge badge-${node.id}`}>{node.status}</span>
              </div>
              <strong className="mech-node-title">{node.title}</strong>
              <span className="mech-node-sub">{node.subtitle}</span>
              <div className="mech-node-bar" aria-hidden="true">
                <span className={`mech-bar-fill ${selected ? "is-lit" : ""} fill-${idx}`} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mech-node-readout" aria-live="polite">
        <span className="mech-readout-prefix">INSPECTING // {activeNode.step}</span>
        <h3>{activeNode.title}</h3>
        <p>{activeNode.detail}</p>
      </div>

      <div className="principles-header">
        <span>ENGINEERING CONTROL LOOP</span>
        <button
          type="button"
          className="pulse-trigger-btn"
          onClick={triggerPulse}
          disabled={pulsing}
        >
          {pulsing ? "SIGNAL TRAVERSING…" : "SIMULATE FEEDBACK PULSE ⚡"}
        </button>
      </div>

      <div className="principles">
        {LOOP_STEPS.map((item, idx) => (
          <div
            key={item.num}
            className={`principle-tile ${pulseStep === idx ? "is-pulsing" : ""}`}
          >
            <div className="principle-top">
              <span>{item.num}</span>
              <i className={pulseStep === idx ? "is-lit" : ""} aria-hidden="true" />
            </div>
            <strong>{item.title}</strong>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
