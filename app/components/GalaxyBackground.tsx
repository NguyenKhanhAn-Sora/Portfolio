"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number; y: number; r: number;
  baseOp: number; speed: number; phase: number;
  color: string; layer: 0 | 1 | 2;
}

interface Meteor {
  active: boolean;
  x: number; y: number;
  dx: number; dy: number;
  len: number; progress: number;
  speed: number; op: number;
}

const STAR_COLORS = ["#ffffff", "#ffe8c4", "#c8d8ff", "#ffd0e0", "#c8ffe8"];
// ── parallax strength per layer — reduced to avoid motion sickness ──
const PARALLAX = [0.0015, 0.003, 0.006] as const;

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    const mouse  = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    // ── resize ────────────────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // ── mouse ─────────────────────────────────────────────────────
    const onMouse = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    // ── stars ─────────────────────────────────────────────────────
    const stars: Star[] = Array.from({ length: 480 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.4 + 0.15,
      baseOp: Math.random() * 0.55 + 0.15,
      speed: Math.random() * 1.8 + 0.25,
      phase: Math.random() * Math.PI * 2,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      layer: Math.floor(Math.random() * 3) as 0 | 1 | 2,
    }));
    const brightStars: Star[] = Array.from({ length: 14 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 2.0 + Math.random() * 1.2,
      baseOp: 0.65 + Math.random() * 0.3,
      speed: 0.35 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: "#ffffff", layer: 1,
    }));

    // ── nebulae ────────────────────────────────────────────────────
    const nebulae = [
      { nx: 0.22, ny: 0.25, radius: 370, cr:  35, cg:  70, cb: 210, alpha: 0.075, pm: 14 },
      { nx: 0.75, ny: 0.52, radius: 310, cr: 115, cg:  22, cb: 175, alpha: 0.065, pm: 10 },
      { nx: 0.08, ny: 0.78, radius: 240, cr:  18, cg: 115, cb: 195, alpha: 0.055, pm:  8 },
      { nx: 0.56, ny: 0.90, radius: 200, cr:  75, cg:  14, cb: 135, alpha: 0.050, pm:  6 },
    ];

    // ── planets (realistic) ────────────────────────────────────────
    // Each planet: base sphere + surface bands + atmosphere + optional moon + optional rings
    const planets = [
      {
        // Blue gas giant — Saturn-like with rings + moon
        nx: 0.83, ny: 0.16, radius: 44,
        c1: "#1a3e80", c2: "#030a18",
        highlight: "rgba(120,180,255,0.18)",
        shadow: "rgba(0,0,0,0.72)",
        gr: 30, gg: 88, gb: 205,
        bands: [
          { yOff: -0.58, rY: 0.10, col: "rgba(80,145,230,0.28)" },
          { yOff: -0.35, rY: 0.13, col: "rgba(18,55,140,0.34)" },
          { yOff: -0.10, rY: 0.16, col: "rgba(55,120,210,0.26)" },
          { yOff:  0.18, rY: 0.13, col: "rgba(12,48,125,0.32)" },
          { yOff:  0.44, rY: 0.10, col: "rgba(45,105,185,0.24)" },
        ],
        ring: true,
        ringInner: 1.38, ringOuter: 2.15,
        ringTilt: 0.28,
        ringAlpha: 0.30,
        ringR: 30, ringG: 90, ringB: 210,
        moon: true, moonR: 6, moonOrbitR: 2.7, moonSpeed: 0.00042,
        layer: 0 as const,
      },
      {
        // Violet gas giant — Neptune-like
        nx: 0.07, ny: 0.60, radius: 28,
        c1: "#4e1270", c2: "#0c0418",
        highlight: "rgba(180,100,255,0.16)",
        shadow: "rgba(0,0,0,0.75)",
        gr: 105, gg: 28, gb: 168,
        bands: [
          { yOff: -0.48, rY: 0.11, col: "rgba(145,55,210,0.30)" },
          { yOff: -0.18, rY: 0.14, col: "rgba(55,8,98,0.36)" },
          { yOff:  0.15, rY: 0.12, col: "rgba(125,42,190,0.28)" },
          { yOff:  0.44, rY: 0.09, col: "rgba(42,6,85,0.30)" },
        ],
        ring: false, ringInner: 0, ringOuter: 0, ringTilt: 0,
        ringAlpha: 0, ringR: 0, ringG: 0, ringB: 0,
        moon: false, moonR: 0, moonOrbitR: 0, moonSpeed: 0,
        layer: 1 as const,
      },
      {
        // Teal ice/ocean world — Uranus-like
        nx: 0.48, ny: 0.93, radius: 20,
        c1: "#145240", c2: "#030c09",
        highlight: "rgba(80,220,170,0.14)",
        shadow: "rgba(0,0,0,0.70)",
        gr: 22, gg: 118, gb: 90,
        bands: [
          { yOff: -0.35, rY: 0.13, col: "rgba(35,155,118,0.26)" },
          { yOff:  0.10, rY: 0.11, col: "rgba(8,72,55,0.30)" },
          { yOff:  0.40, rY: 0.09, col: "rgba(28,130,98,0.22)" },
        ],
        ring: false, ringInner: 0, ringOuter: 0, ringTilt: 0,
        ringAlpha: 0, ringR: 0, ringG: 0, ringB: 0,
        moon: false, moonR: 0, moonOrbitR: 0, moonSpeed: 0,
        layer: 2 as const,
      },
    ];

    // ── meteors (more, slower) ─────────────────────────────────────
    const meteors: Meteor[] = Array.from({ length: 9 }, () => ({
      active: false, x: 0, y: 0, dx: 0, dy: 0,
      len: 0, progress: 0, speed: 0, op: 0,
    }));
    let lastMeteor = 0;

    const spawnMeteor = (now: number) => {
      if (now - lastMeteor < 1000 + Math.random() * 2200) return;
      const free = meteors.find(m => !m.active);
      if (!free) return;
      lastMeteor = now;
      const angle = (10 + Math.random() * 30) * (Math.PI / 180);
      free.x        = Math.random() * canvas.width;
      free.y        = Math.random() * canvas.height * 0.5;
      free.dx       = Math.cos(angle);
      free.dy       = Math.sin(angle);
      free.len      = 150 + Math.random() * 200;
      free.speed    = 2 + Math.random() * 3;   // slow drift
      free.progress = 0;
      free.op       = 1;
      free.active   = true;
    };

    // ── helpers ───────────────────────────────────────────────────
    function drawRingHalf(
      c: CanvasRenderingContext2D,
      cx: number, cy: number,
      innerR: number, outerR: number,
      tilt: number,
      startAng: number, endAng: number, ccw: boolean,
      rGrad: CanvasGradient,
      alpha: number
    ) {
      c.save();
      c.translate(cx, cy);
      c.scale(1, tilt);
      c.globalAlpha = alpha;
      c.fillStyle = rGrad;
      c.beginPath();
      c.arc(0, 0, outerR, startAng, endAng, ccw);
      c.arc(0, 0, innerR, endAng, startAng, !ccw);
      c.closePath();
      c.fill();
      c.restore();
    }

    // ── draw loop ─────────────────────────────────────────────────
    const draw = (now: number) => {
      const W = canvas.width;
      const H = canvas.height;

      // lazy smooth mouse — gentle lerp
      mouse.x += (target.x - mouse.x) * 0.040;
      mouse.y += (target.y - mouse.y) * 0.040;

      ctx.clearRect(0, 0, W, H);

      // — base background
      const bg = ctx.createRadialGradient(W * 0.5, H * 0.35, 0, W * 0.5, H * 0.35, W * 0.95);
      bg.addColorStop(0,    "#0d1224");
      bg.addColorStop(0.55, "#060918");
      bg.addColorStop(1,    "#020308");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // — nebulae
      for (const n of nebulae) {
        const nx = n.nx * W + mouse.x * n.pm;
        const ny = n.ny * H + mouse.y * n.pm;
        const grd = ctx.createRadialGradient(nx, ny, 0, nx, ny, n.radius);
        grd.addColorStop(0,    `rgba(${n.cr},${n.cg},${n.cb},${n.alpha})`);
        grd.addColorStop(0.45, `rgba(${n.cr},${n.cg},${n.cb},${n.alpha * 0.42})`);
        grd.addColorStop(1,    "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      }

      // — stars
      const t = now * 0.001;
      for (const s of [...stars, ...brightStars]) {
        const px = PARALLAX[s.layer];
        const sx = s.x * W + mouse.x * px * W;
        const sy = s.y * H + mouse.y * px * H;
        const op = Math.max(0.04, s.baseOp + Math.sin(t * s.speed + s.phase) * 0.28);
        ctx.save();
        ctx.globalAlpha = op;
        ctx.fillStyle   = s.color;
        if (s.r >= 1.2) { ctx.shadowColor = s.color; ctx.shadowBlur = s.r * 3.5; }
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // — planets
      for (const p of planets) {
        const px = PARALLAX[p.layer];
        // reduced planet parallax multiplier so they don't swing wildly
        const x = p.nx * W + mouse.x * px * W * 0.7;
        const y = p.ny * H + mouse.y * px * H * 0.7;
        const R = p.radius;

        // ── ring BACK half (drawn behind planet body) ──
        if (p.ring) {
          const innerR = R * p.ringInner;
          const outerR = R * p.ringOuter;
          const rg = ctx.createRadialGradient(x, y, innerR, x, y, outerR);
          // Simulate C/B/Cassini/A ring structure
          rg.addColorStop(0,    `rgba(${p.ringR+70},${p.ringG+70},${p.ringB+80},0.04)`);
          rg.addColorStop(0.14, `rgba(${p.ringR+70},${p.ringG+70},${p.ringB+80},0.14)`);
          rg.addColorStop(0.26, `rgba(${p.ringR+20},${p.ringG+20},${p.ringB+30},0.02)`); // Cassini gap
          rg.addColorStop(0.34, `rgba(${p.ringR+55},${p.ringG+65},${p.ringB+90},${p.ringAlpha * 0.85})`);
          rg.addColorStop(0.52, `rgba(${p.ringR+45},${p.ringG+58},${p.ringB+80},${p.ringAlpha})`);
          rg.addColorStop(0.70, `rgba(${p.ringR+25},${p.ringG+38},${p.ringB+60},${p.ringAlpha * 0.65})`);
          rg.addColorStop(0.86, `rgba(${p.ringR},${p.ringG+18},${p.ringB+40},${p.ringAlpha * 0.28})`);
          rg.addColorStop(1,    `rgba(${p.ringR},${p.ringG},${p.ringB},0)`);
          // back half = top of the screen-space ellipse (behind planet)
          drawRingHalf(ctx, x, y, innerR, outerR, p.ringTilt, Math.PI, Math.PI * 2, false, rg, 1);
        }

        // ── planet sphere ──
        ctx.save();

        // outer glow / corona
        const glow = ctx.createRadialGradient(x, y, R * 0.85, x, y, R * 3.0);
        glow.addColorStop(0,   `rgba(${p.gr},${p.gg},${p.gb},0.22)`);
        glow.addColorStop(0.45, `rgba(${p.gr},${p.gg},${p.gb},0.06)`);
        glow.addColorStop(1,   "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, R * 3.0, 0, Math.PI * 2);
        ctx.fill();

        // base sphere: radial gradient simulating directional lighting (light from upper-left)
        const sphere = ctx.createRadialGradient(
          x - R * 0.40, y - R * 0.40, R * 0.02,
          x + R * 0.18, y + R * 0.18, R * 1.05
        );
        sphere.addColorStop(0,    p.c1);
        sphere.addColorStop(0.55, p.c1.replace("#", "#").slice(0, 7)); // same c1 mid
        sphere.addColorStop(1,    p.c2);
        ctx.shadowColor = `rgb(${p.gr},${p.gg},${p.gb})`;
        ctx.shadowBlur  = 24;
        ctx.fillStyle   = sphere;
        ctx.beginPath();
        ctx.arc(x, y, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // surface bands (clipped to planet circle)
        ctx.beginPath();
        ctx.arc(x, y, R, 0, Math.PI * 2);
        ctx.clip();
        for (const b of p.bands) {
          ctx.beginPath();
          ctx.ellipse(x, y + b.yOff * R, R, b.rY * R, 0, 0, Math.PI * 2);
          ctx.fillStyle = b.col;
          ctx.fill();
        }

        // specular highlight — small bright spot upper-left
        const spec = ctx.createRadialGradient(
          x - R * 0.42, y - R * 0.42, 0,
          x - R * 0.42, y - R * 0.42, R * 0.55
        );
        spec.addColorStop(0,   p.highlight);
        spec.addColorStop(0.4, p.highlight.replace(/[\d.]+\)$/, "0.06)"));
        spec.addColorStop(1,   "transparent");
        ctx.fillStyle = spec;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);

        // terminator shadow — dark limb on the right side
        const shadow = ctx.createRadialGradient(
          x + R * 0.30, y + R * 0.25, R * 0.25,
          x + R * 0.30, y + R * 0.25, R * 1.1
        );
        shadow.addColorStop(0,   "transparent");
        shadow.addColorStop(0.55, p.shadow.replace(/[\d.]+\)$/, "0.28)"));
        shadow.addColorStop(1,    p.shadow);
        ctx.fillStyle = shadow;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);

        // atmosphere rim (edge glow)
        const atm = ctx.createRadialGradient(x, y, R * 0.68, x, y, R);
        atm.addColorStop(0,    "transparent");
        atm.addColorStop(0.75, `rgba(${p.gr + 55},${p.gg + 55},${p.gb + 55},0.04)`);
        atm.addColorStop(1,    `rgba(${p.gr + 80},${p.gg + 80},${p.gb + 80},0.18)`);
        ctx.fillStyle = atm;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);

        ctx.restore();

        // ── ring FRONT half (drawn in front of planet) ──
        if (p.ring) {
          const innerR = R * p.ringInner;
          const outerR = R * p.ringOuter;
          const rg = ctx.createRadialGradient(x, y, innerR, x, y, outerR);
          rg.addColorStop(0,    `rgba(${p.ringR+70},${p.ringG+70},${p.ringB+80},0.04)`);
          rg.addColorStop(0.14, `rgba(${p.ringR+70},${p.ringG+70},${p.ringB+80},0.14)`);
          rg.addColorStop(0.26, `rgba(${p.ringR+20},${p.ringG+20},${p.ringB+30},0.02)`);
          rg.addColorStop(0.34, `rgba(${p.ringR+55},${p.ringG+65},${p.ringB+90},${p.ringAlpha * 0.85})`);
          rg.addColorStop(0.52, `rgba(${p.ringR+45},${p.ringG+58},${p.ringB+80},${p.ringAlpha})`);
          rg.addColorStop(0.70, `rgba(${p.ringR+25},${p.ringG+38},${p.ringB+60},${p.ringAlpha * 0.65})`);
          rg.addColorStop(0.86, `rgba(${p.ringR},${p.ringG+18},${p.ringB+40},${p.ringAlpha * 0.28})`);
          rg.addColorStop(1,    `rgba(${p.ringR},${p.ringG},${p.ringB},0)`);
          // front half = bottom of the screen-space ellipse (in front of planet)
          drawRingHalf(ctx, x, y, innerR, outerR, p.ringTilt, 0, Math.PI, false, rg, 1);
        }

        // ── orbiting moon ──
        if (p.moon) {
          const mAngle = now * p.moonSpeed;
          const mDist  = R * p.moonOrbitR;
          const mx = x + Math.cos(mAngle) * mDist;
          const my = y + Math.sin(mAngle) * mDist * p.ringTilt;
          const mR = p.moonR;

          // only draw moon when it's "in front" (positive sin = lower half = in front)
          const inFront = Math.sin(mAngle) >= 0;

          ctx.save();
          // moon glow
          const mglow = ctx.createRadialGradient(mx, my, mR * 0.5, mx, my, mR * 2.5);
          mglow.addColorStop(0, `rgba(${p.gr+60},${p.gg+60},${p.gb+70},0.22)`);
          mglow.addColorStop(1, "transparent");
          ctx.fillStyle = mglow;
          ctx.globalAlpha = inFront ? 1 : 0.5;
          ctx.beginPath();
          ctx.arc(mx, my, mR * 2.5, 0, Math.PI * 2);
          ctx.fill();

          // moon body
          const moonGrad = ctx.createRadialGradient(
            mx - mR * 0.35, my - mR * 0.35, mR * 0.05,
            mx, my, mR
          );
          moonGrad.addColorStop(0, `rgb(${p.gr + 90},${p.gg + 90},${p.gb + 80})`);
          moonGrad.addColorStop(1, `rgb(${p.gr + 20},${p.gg + 28},${p.gb + 40})`);
          ctx.shadowColor = `rgba(${p.gr+60},${p.gg+60},${p.gb+70},0.6)`;
          ctx.shadowBlur  = 8;
          ctx.fillStyle = moonGrad;
          ctx.globalAlpha = inFront ? 1 : 0.45;
          ctx.beginPath();
          ctx.arc(mx, my, mR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // — meteors
      spawnMeteor(now);
      for (const m of meteors) {
        if (!m.active) continue;
        m.progress += m.speed;
        m.op -= 0.006; // decay slower since speed is slower

        const hx = m.x + m.dx * m.progress;
        const hy = m.y + m.dy * m.progress;
        const tx = hx - m.dx * m.len;
        const ty = hy - m.dy * m.len;

        const mg = ctx.createLinearGradient(tx, ty, hx, hy);
        mg.addColorStop(0,    "rgba(255,255,255,0)");
        mg.addColorStop(0.55, `rgba(185,215,255,${m.op * 0.42})`);
        mg.addColorStop(1,    `rgba(255,255,255,${m.op})`);

        ctx.save();
        ctx.strokeStyle = mg;
        ctx.lineWidth   = 1.6;
        ctx.lineCap     = "round";
        ctx.shadowColor = "rgba(200,225,255,0.85)";
        ctx.shadowBlur  = 7;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        ctx.restore();

        if (m.op <= 0 || hx > canvas.width + 250 || hy > canvas.height + 250) {
          m.active = false;
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
