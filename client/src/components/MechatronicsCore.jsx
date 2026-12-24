import { useEffect, useRef, useState } from "react";

const MODES = [
  { id: "kinematics", label: "KINEMATICS", code: "MC-01" },
  { id: "neural", label: "LATTICE", code: "NN-02" },
  { id: "hud", label: "TELEMETRY", code: "OS-03" }
];

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return [56, 242, 255];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function project3D(x, y, z, rx, ry, rz, cx, cy, fov) {
  // Rotate around Z
  const cz = Math.cos(rz), sz = Math.sin(rz);
  let x1 = x * cz - y * sz;
  let y1 = x * sz + y * cz;
  let z1 = z;

  // Rotate around Y
  const cyR = Math.cos(ry), syR = Math.sin(ry);
  const x2 = x1 * cyR + z1 * syR;
  const z2 = -x1 * syR + z1 * cyR;

  // Rotate around X
  const cxR = Math.cos(rx), sxR = Math.sin(rx);
  const y3 = y1 * cxR - z2 * sxR;
  const z3 = y1 * sxR + z2 * cxR;

  const scale = fov / (fov + z3);
  return { x: cx + x2 * scale, y: cy + y3 * scale, z: z3, scale };
}

export default function MechatronicsCore({ playSound, localTime, spectrum = "cyan" }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("kinematics");
  const modeRef = useRef(mode);
  const [telemetryReadout, setTelemetryReadout] = useState({ a: "+32.4°", b: "-18.1°", hz: "60Hz" });

  // Interactive 3D rotation state (smoothly damped)
  const rotRef = useRef({
    rx: 0.34,
    ry: -0.35,
    targetRx: 0.34,
    targetRy: -0.35,
    autoRotY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0
  });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = canvas.closest(".site-shell") || document.documentElement;
    let width = 320;
    let height = 230;
    let dpr = 1;
    let rafId = 0;
    let frame = 0;

    // Precompute 3D lattice nodes on a sphere for neural mode
    const neuralNodes = [];
    const totalNodes = 14;
    for (let i = 0; i < totalNodes; i++) {
      const phi = Math.acos(-1 + (2 * i) / totalNodes);
      const theta = Math.sqrt(totalNodes * Math.PI) * phi;
      neuralNodes.push({
        x: Math.cos(theta) * Math.sin(phi) * 66,
        y: Math.sin(theta) * Math.sin(phi) * 66,
        z: Math.cos(phi) * 66,
        label: ["RX", "ND", "PY", "UI", "API", "DB", "TS"][i % 7]
      });
    }
    const neuralEdges = [];
    for (let i = 0; i < neuralNodes.length; i++) {
      for (let j = i + 1; j < neuralNodes.length; j++) {
        const d = Math.hypot(
          neuralNodes[i].x - neuralNodes[j].x,
          neuralNodes[i].y - neuralNodes[j].y,
          neuralNodes[i].z - neuralNodes[j].z
        );
        if (d < 74) neuralEdges.push([i, j]);
      }
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(220, rect.width);
      height = Math.max(196, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRing3D = (radius, tiltX, tiltY, tiltZ, rx, ry, rz, cx, cy, fov, rgb, alpha, dashed = false) => {
      ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
      ctx.lineWidth = 1.2;
      if (dashed) ctx.setLineDash([4, 4]);
      else ctx.setLineDash([]);
      ctx.beginPath();
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        const px = Math.cos(ang) * radius;
        const py = Math.sin(ang) * radius;
        const p = project3D(px, py, 0, rx + tiltX, ry + tiltY, rz + tiltZ, cx, cy, fov);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };

    const render = () => {
      const style = getComputedStyle(host);
      const rgb1 = hexToRgb(style.getPropertyValue("--accent") || "#38f2ff");
      const rgb2 = hexToRgb(style.getPropertyValue("--accent-2") || "#8b5cf6");
      const rgb3 = hexToRgb(style.getPropertyValue("--accent-3") || "#5effba");

      const rot = rotRef.current;
      if (!reducedMotion && !rot.dragging) {
        rot.autoRotY += 0.008;
      }
      rot.rx += (rot.targetRx - rot.rx) * 0.1;
      rot.ry += (rot.targetRy - rot.ry) * 0.1;

      const t = reducedMotion ? 1.2 : frame * 0.025;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = 280;
      const rx = rot.rx;
      const ry = rot.ry + rot.autoRotY;
      const rz = Math.sin(t * 0.4) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Subtle radar crosshair & corner reticle inside canvas
      ctx.strokeStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.11)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(14, cy);
      ctx.lineTo(width - 14, cy);
      ctx.moveTo(cx, 14);
      ctx.lineTo(cx, height - 14);
      ctx.stroke();

      // Background ambient core glow
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 92);
      grad.addColorStop(0, `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.22)`);
      grad.addColorStop(0.55, `rgba(${rgb2[0]}, ${rgb2[1]}, ${rgb2[2]}, 0.08)`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.fill();

      // Outer subtle calibration circle
      ctx.strokeStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.16)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * 0.41, 0, Math.PI * 2);
      ctx.stroke();

      const currentMode = modeRef.current;

      if (currentMode === "kinematics") {
        // 3D Gyroscopic Gimbal Rings
        drawRing3D(74, Math.PI / 2, 0, 0, rx, ry, rz, cx, cy, fov, rgb1, 0.42);
        drawRing3D(74, 0, Math.PI / 2, 0, rx, ry, rz, cx, cy, fov, rgb2, 0.42);
        drawRing3D(62, 0, 0, 0, rx * 0.8, ry * 0.9, rz, cx, cy, fov, rgb3, 0.52, true);

        // Orbiting servo nodes on the gimbal rings
        const orbitAngles = [t * 1.3, -t * 1.05 + 2, t * 1.65 + 4.2];
        orbitAngles.forEach((ang, idx) => {
          const p = project3D(Math.cos(ang) * 74, Math.sin(ang) * 74, 0, rx + idx * 0.55, ry + idx * 0.9, rz, cx, cy, fov);
          const r = 3.2 * p.scale;
          ctx.fillStyle = idx === 0 ? `rgb(${rgb1.join(",")})` : idx === 1 ? `rgb(${rgb2.join(",")})` : `rgb(${rgb3.join(",")})`;
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Articulated 2-link Mechatronics Robotic Arm in 3D space!
        const j1Angle = Math.sin(t * 1.1) * 0.55 + 0.35;
        const j2Angle = Math.cos(t * 1.45) * 0.65 - 0.75;
        const base = project3D(0, 46, 0, rx, ry, rz, cx, cy, fov);
        // Servo pedestal
        ctx.strokeStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.5)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(base.x - 16 * base.scale, base.y + 6);
        ctx.lineTo(base.x + 16 * base.scale, base.y + 6);
        ctx.stroke();

        // Joint 1 & Elbow
        const l1 = 44;
        const l2 = 38;
        const elbowRawX = Math.sin(j1Angle) * l1;
        const elbowRawY = 46 - Math.cos(j1Angle) * l1;
        const elbow = project3D(elbowRawX, elbowRawY, 0, rx, ry, rz, cx, cy, fov);
        const tipRawX = elbowRawX + Math.sin(j1Angle + j2Angle) * l2;
        const tipRawY = elbowRawY - Math.cos(j1Angle + j2Angle) * l2;
        const tip = project3D(tipRawX, tipRawY, 0, rx, ry, rz, cx, cy, fov);

        // Sweeping target arc
        ctx.strokeStyle = `rgba(${rgb3[0]}, ${rgb3[1]}, ${rgb3[2]}, 0.28)`;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (let s = 0; s <= 28; s++) {
          const st = (s / 28) * Math.PI * 2;
          const tx = Math.sin(st) * 58;
          const ty = -18 + Math.cos(st * 2) * 20;
          const tp = project3D(tx, ty, 0, rx, ry, rz, cx, cy, fov);
          if (s === 0) ctx.moveTo(tp.x, tp.y);
          else ctx.lineTo(tp.x, tp.y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Arm links
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.92)`;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(elbow.x, elbow.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();

        // Joint joints glow
        [base, elbow, tip].forEach((pt, idx) => {
          ctx.fillStyle = idx === 2 ? `rgb(${rgb3.join(",")})` : `rgb(${rgb1.join(",")})`;
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, (idx === 2 ? 4.2 : 3.6) * pt.scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Reticle at end-effector
        ctx.strokeStyle = `rgba(${rgb3[0]}, ${rgb3[1]}, ${rgb3[2]}, 0.8)`;
        ctx.lineWidth = 1;
        ctx.strokeRect(tip.x - 7, tip.y - 7, 14, 14);

        if (frame % 18 === 0) {
          const deg1 = ((j1Angle * 180) / Math.PI).toFixed(1);
          const deg2 = ((j2Angle * 180) / Math.PI).toFixed(1);
          setTelemetryReadout({
            a: `J1 ${deg1 >= 0 ? "+" : ""}${deg1}°`,
            b: `J2 ${deg2 >= 0 ? "+" : ""}${deg2}°`,
            hz: "ARM.2DOF"
          });
        }
      } else if (currentMode === "neural") {
        // 3D Geodesic Tech Lattice
        const projected = neuralNodes.map((n) => project3D(n.x, n.y, n.z, rx, ry, rz, cx, cy, fov));
        neuralEdges.forEach(([i, j], idx) => {
          const a = projected[i];
          const b = projected[j];
          const avgZ = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.12, 0.55 - avgZ / 140);
          ctx.strokeStyle = idx % 3 === 0
            ? `rgba(${rgb2[0]}, ${rgb2[1]}, ${rgb2[2]}, ${alpha})`
            : `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, ${alpha})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          // Traveling pulse packet
          const prog = (t * 0.8 + idx * 0.23) % 1;
          const px = a.x + (b.x - a.x) * prog;
          const py = a.y + (b.y - a.y) * prog;
          ctx.fillStyle = `rgba(${rgb3[0]}, ${rgb3[1]}, ${rgb3[2]}, 0.9)`;
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });

        projected.forEach((p, idx) => {
          ctx.fillStyle = idx % 3 === 0 ? `rgb(${rgb2.join(",")})` : `rgb(${rgb1.join(",")})`;
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2 * p.scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        if (frame % 24 === 0) {
          setTelemetryReadout({ a: "14 NODES", b: `${neuralEdges.length} LINKS`, hz: "MESH.OK" });
        }
      } else {
        // HUD / Orbital AD3N1X Telemetry
        drawRing3D(76, 0, 0, 0, rx * 0.3, ry * 0.3, 0, cx, cy, fov, rgb1, 0.45, true);
        ctx.strokeStyle = `rgba(${rgb2[0]}, ${rgb2[1]}, ${rgb2[2]}, 0.45)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, 62, -t * 1.4, -t * 1.4 + Math.PI * 0.7);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${rgb3[0]}, ${rgb3[1]}, ${rgb3[2]}, 0.55)`;
        ctx.beginPath();
        ctx.arc(cx, cy, 62, t * 1.1, t * 1.1 + Math.PI * 0.45);
        ctx.stroke();

        // Oscilloscope sine wave across center
        ctx.strokeStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.7)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let x = -82; x <= 82; x += 4) {
          const y = Math.sin(x * 0.065 + t * 4.5) * 9 * Math.cos(x * 0.012);
          if (x === -82) ctx.moveTo(cx + x, cy + 28 + y);
          else ctx.lineTo(cx + x, cy + 28 + y);
        }
        ctx.stroke();

        // Center monogram
        ctx.font = "700 24px 'Space Grotesk', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#eef7ff";
        ctx.fillText("AD3N1X", cx, cy - 4);

        ctx.font = "500 9px 'JetBrains Mono', monospace";
        ctx.fillStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.9)`;
        ctx.fillText("SPATIAL CORE", cx, cy - 24);

        if (frame % 20 === 0) {
          const sig = (Math.sin(t * 2) * 0.12 + 0.88).toFixed(2);
          setTelemetryReadout({ a: `SIG ${sig}`, b: "SYNC OK", hz: "UTC+1" });
        }
      }

      // Subtle drag hint in bottom corner of canvas
      ctx.font = "500 9px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(155, 176, 201, 0.72)";
      ctx.textAlign = "left";
      ctx.fillText("DRAG TO ROTATE 3D", 10, height - 10);
      ctx.textAlign = "right";
      ctx.fillStyle = `rgba(${rgb1[0]}, ${rgb1[1]}, ${rgb1[2]}, 0.8)`;
      ctx.fillText(telemetryReadout.hz, width - 10, height - 10);

      if (!reducedMotion) {
        frame += 1;
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [spectrum, mode]);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    const rot = rotRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    if (rot.dragging) {
      const dx = e.clientX - rot.lastX;
      const dy = e.clientY - rot.lastY;
      rot.lastX = e.clientX;
      rot.lastY = e.clientY;
      rot.targetRy += dx * 0.015;
      rot.targetRx = Math.max(-1.2, Math.min(1.2, rot.targetRx + dy * 0.015));
    } else if (typeof window !== "undefined" && !window.matchMedia("(hover: none)").matches) {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rot.targetRy = -0.35 + nx * 0.9;
      rot.targetRx = 0.34 - ny * 0.7;
    }
  };

  const handlePointerUp = () => {
    rotRef.current.dragging = false;
  };

  const handlePointerLeave = () => {
    rotRef.current.dragging = false;
    rotRef.current.targetRx = 0.34;
    rotRef.current.targetRy = -0.35;
  };

  const handleReset = () => {
    rotRef.current.targetRx = 0.34;
    rotRef.current.targetRy = -0.35;
    rotRef.current.autoRotY = 0;
  };

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <aside className="identity-card holo-tilt" aria-label="AD3N1X Interactive Mechatronics Profile Instrument">
      <div className="hud-corner hud-corner-tl" aria-hidden="true" />
      <div className="hud-corner hud-corner-tr" aria-hidden="true" />
      <div className="hud-corner hud-corner-bl" aria-hidden="true" />
      <div className="hud-corner hud-corner-br" aria-hidden="true" />

      <div className="identity-head">
        <span className="identity-live-tag"><i /> PERSONALITY.SYS</span>
        <span className="identity-ver">BUILD 2026.12 · {activeMode.code}</span>
      </div>

      <div className="core-mode-tabs" role="tablist" aria-label="Interactive holographic core visualization mode">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={`core-mode-btn ${mode === item.id ? "is-active" : ""}`}
            onClick={() => {
              setMode(item.id);
              playSound?.("click");
            }}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div
        className="core-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onDoubleClick={handleReset}
        title="Drag to rotate in 3D · Double-click to reset view"
      >
        <canvas ref={canvasRef} className="core-canvas" aria-label={`Interactive ${activeMode.label} 3D visualization`} />
      </div>

      <div className="core-readout-strip">
        <span>{telemetryReadout.a}</span>
        <span className="core-identity-chip">AD<b>3</b>N1X<i>_</i></span>
        <span>{telemetryReadout.b}</span>
      </div>

      <div className="identity-rule" />

      <div className="identity-lines">
        <div className="identity-line"><span>DEFAULT MODE</span><strong>CURIOUS</strong></div>
        <div className="identity-line"><span>WORKFLOW</span><strong>THINK → BUILD → TEST</strong></div>
        <div className="identity-line"><span>CORE BELIEF</span><strong>USEFUL OVER NOISY</strong></div>
      </div>

      <div className="identity-bottom">
        <span><i /> CURRENTLY LEARNING</span>
        <span className="identity-hash">0xAD3N1X · {localTime}</span>
      </div>

      <div className="card-caption">LESS POSTURING.<br />MORE PROGRESS.</div>
    </aside>
  );
}
