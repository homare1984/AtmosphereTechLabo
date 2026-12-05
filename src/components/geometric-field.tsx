"use client";

import { useEffect, useRef } from "react";

const PHI = (1 + Math.sqrt(5)) / 2;
type V3 = [number, number, number];

function buildEdges(verts: V3[], edgeLenSq: number): [number, number][] {
  const edges: [number, number][] = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      const dx = verts[i][0] - verts[j][0];
      const dy = verts[i][1] - verts[j][1];
      const dz = verts[i][2] - verts[j][2];
      const d2 = dx * dx + dy * dy + dz * dz;
      if (Math.abs(d2 - edgeLenSq) < 0.01) edges.push([i, j]);
    }
  }
  return edges;
}

const ICO_V: V3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
];
const ICO_E = buildEdges(ICO_V, 4);
const ICO_NORM = 1 / Math.hypot(1, PHI);

const OCT_V: V3[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
const OCT_E = buildEdges(OCT_V, 2);

const FOV = 3.4;

export function GeometricField() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const project = (v: V3, ax: number, ay: number) => {
      const cy = Math.cos(ay);
      const sy = Math.sin(ay);
      const cx = Math.cos(ax);
      const sx = Math.sin(ax);
      const x = v[0] * cy + v[2] * sy;
      const z0 = -v[0] * sy + v[2] * cy;
      const y = v[1] * cx - z0 * sx;
      const z = v[1] * sx + z0 * cx;
      const s = FOV / (FOV + z);
      return { x, y, z, s };
    };

    const drawPoly = (
      verts: V3[],
      eds: [number, number][],
      norm: number,
      cx0: number,
      cy0: number,
      r: number,
      ax: number,
      ay: number,
      alphaMul: number,
    ) => {
      const pts = verts.map((v) => {
        const p = project(
          [v[0] * norm, v[1] * norm, v[2] * norm] as V3,
          ax,
          ay,
        );
        return {
          sx: cx0 + p.x * r * p.s,
          sy: cy0 + p.y * r * p.s,
          z: p.z,
        };
      });
      ctx.lineWidth = 1;
      for (const [a, b] of eds) {
        const depth = (pts[a].z + pts[b].z) / 2;
        const alpha = (0.045 + (1 - (depth + 1) / 2) * 0.15) * alphaMul;
        ctx.strokeStyle = `rgba(226,232,248,${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pts[a].sx, pts[a].sy);
        ctx.lineTo(pts[b].sx, pts[b].sy);
        ctx.stroke();
      }
      for (const p of pts) {
        const front = 1 - (p.z + 1) / 2;
        ctx.fillStyle = `rgba(56,189,248,${((0.08 + front * 0.55) * alphaMul).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawGrid = () => {
      const gap = 88;
      const ox = mouse.x * 14;
      const oy = mouse.y * 14;
      ctx.strokeStyle = "rgba(255,255,255,0.028)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = ((ox % gap) + gap) % gap; x < w; x += gap) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = ((oy % gap) + gap) % gap; y < h; y += gap) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
    };

    const drawOrbit = (
      cx0: number,
      cy0: number,
      r: number,
      tilt: number,
      squash: number,
      nodeAngle: number,
      alpha: number,
    ) => {
      ctx.strokeStyle = `rgba(226,232,248,${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx0, cy0, r, r * squash, tilt, 0, Math.PI * 2);
      ctx.stroke();
      const px = Math.cos(nodeAngle) * r;
      const py = Math.sin(nodeAngle) * r * squash;
      const nx = cx0 + px * Math.cos(tilt) - py * Math.sin(tilt);
      const ny = cy0 + px * Math.sin(tilt) + py * Math.cos(tilt);
      ctx.fillStyle = "rgba(56,189,248,0.85)";
      ctx.beginPath();
      ctx.arc(nx, ny, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(56,189,248,0.3)";
      ctx.beginPath();
      ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(nx - 10, ny);
      ctx.lineTo(nx - 7, ny);
      ctx.moveTo(nx + 7, ny);
      ctx.lineTo(nx + 10, ny);
      ctx.moveTo(nx, ny - 10);
      ctx.lineTo(nx, ny - 7);
      ctx.moveTo(nx, ny + 7);
      ctx.lineTo(nx, ny + 10);
      ctx.stroke();
    };

    const start = performance.now();

    const frame = (now: number) => {
      const t = (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;
      const scroll = window.scrollY;

      ctx.clearRect(0, 0, w, h);
      drawGrid();

      const cx0 =
        w * (w < 768 ? 0.52 : 0.63) + mouse.x * -20 + scroll * -0.03;
      const cy0 = h * 0.44 + mouse.y * -16 + scroll * -0.1;
      const r = Math.min(w, h) * 0.27;

      const ay = t * 0.12 + mouse.x * 0.4 + scroll * 0.00045;
      const ax = 0.45 + mouse.y * 0.3 + scroll * 0.0002;

      drawOrbit(cx0, cy0, r * 1.34, -0.5 + mouse.x * 0.06, 0.34, t * 0.24, 0.05);
      drawOrbit(
        cx0,
        cy0,
        r * 1.66,
        0.28 - mouse.x * 0.05,
        0.26,
        -t * 0.17 + 2.1,
        0.04,
      );
      drawOrbit(cx0, cy0, r * 1.98, -0.15, 0.42, t * 0.1 + 4.0, 0.03);

      drawPoly(ICO_V, ICO_E, ICO_NORM, cx0, cy0, r, ax, ay, 1);
      drawPoly(
        OCT_V,
        OCT_E,
        1,
        w * (w < 768 ? 0.86 : 0.16),
        h * 0.76 + scroll * -0.05,
        Math.min(w, h) * 0.095,
        -ax * 0.8 + 0.4,
        -ay * 0.7,
        0.7,
      );

      ctx.strokeStyle = "rgba(56,189,248,0.4)";
      ctx.beginPath();
      ctx.moveTo(cx0 - 11, cy0);
      ctx.lineTo(cx0 - 5, cy0);
      ctx.moveTo(cx0 + 5, cy0);
      ctx.lineTo(cx0 + 11, cy0);
      ctx.moveTo(cx0, cy0 - 11);
      ctx.lineTo(cx0, cy0 - 5);
      ctx.moveTo(cx0, cy0 + 5);
      ctx.lineTo(cx0, cy0 + 11);
      ctx.stroke();

      if (!reduced.matches) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    const onReduced = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    reduced.addEventListener("change", onReduced);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      reduced.removeEventListener("change", onReduced);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="field-mask absolute inset-0 h-full w-full opacity-90"
    />
  );
}
