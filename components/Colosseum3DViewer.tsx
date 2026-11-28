"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/romanEffects";

type CameraPreset = "facade" | "aerial" | "arena";

const PRESET_VIEWS: Record<
  CameraPreset,
  { yaw: number; pitch: number; zoom: number }
> = {
  facade: { yaw: -0.65, pitch: 0.28, zoom: 1.12 },
  aerial: { yaw: 0.3, pitch: 1.05, zoom: 0.96 },
  arena: { yaw: 1.45, pitch: 0.16, zoom: 1.32 },
};

export function Colosseum3DViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activePreset, setActivePreset] = useState<CameraPreset>("facade");
  const [autoOrbit, setAutoOrbit] = useState(true);

  const cameraRef = useRef({
    yaw: -0.65,
    pitch: 0.36,
    zoom: 1.05,
    targetYaw: -0.65,
    targetPitch: 0.36,
    targetZoom: 1.05,
    autoOrbit: true,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      cameraRef.current.autoOrbit = false;
      const raf = requestAnimationFrame(() => setAutoOrbit(false));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    function project(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      yaw: number,
      pitch: number,
      zoom: number
    ) {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp + z1 * sp;
      const z2 = -y * sp + z1 * cp;
      const fov = 520 * zoom;
      const dist = 420 + z2;
      const scale = fov / Math.max(80, dist);
      return {
        x: w * 0.5 + x1 * scale,
        y: h * 0.62 - y2 * scale,
        z: z2,
      };
    }

    const render3d = () => {
      const cam = cameraRef.current;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(260, Math.round(rect.width));
      const h = Math.max(180, Math.round(rect.height));

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (cam.autoOrbit && !cam.dragging) cam.targetYaw += 0.0045;
      cam.yaw += (cam.targetYaw - cam.yaw) * 0.12;
      cam.pitch += (cam.targetPitch - cam.pitch) * 0.12;
      cam.zoom += (cam.targetZoom - cam.zoom) * 0.12;

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#1c1018");
      sky.addColorStop(0.55, "#4a1a3a");
      sky.addColorStop(1, "#8c4a27");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const faces: { z: number; draw: () => void }[] = [];
      const segs = 32;

      // Arena sand floor
      const arenaPts = Array.from({ length: segs }, (_, i) => {
        const a = (i / segs) * Math.PI * 2;
        return project(
          Math.cos(a) * 76,
          0,
          Math.sin(a) * 56,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
      });

      faces.push({
        z: 999,
        draw: () => {
          ctx.beginPath();
          arenaPts.forEach((p, idx) =>
            idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)
          );
          ctx.closePath();
          ctx.fillStyle = "#c8b68e";
          ctx.fill();
          ctx.strokeStyle = "#d4a84b";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        },
      });

      // Hypogeum subterranean trenches
      for (let hx = -48; hx <= 48; hx += 24) {
        const p1 = project(hx, 1, -36, w, h, cam.yaw, cam.pitch, cam.zoom);
        const p2 = project(hx, 1, 36, w, h, cam.yaw, cam.pitch, cam.zoom);
        faces.push({
          z: (p1.z + p2.z) * 0.5 + 40,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = "#4a1a3a";
            ctx.lineWidth = 2;
            ctx.stroke();
          },
        });
      }

      // Concentric cavea seating rings + outer 4-tier broken wall
      for (let s = 0; s < segs; s++) {
        const a0 = (s / segs) * Math.PI * 2;
        const a1 = ((s + 1) / segs) * Math.PI * 2;
        const mid = (a0 + a1) * 0.5;
        const tallWing = s >= 4 && s <= 19;
        const stepEdge = s === 3 || s === 20;
        const outerH = tallWing ? 74 : stepEdge ? 54 : 38;

        const i0 = project(
          Math.cos(a0) * 86,
          0,
          Math.sin(a0) * 64,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const i1 = project(
          Math.cos(a1) * 86,
          0,
          Math.sin(a1) * 64,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const m0 = project(
          Math.cos(a0) * 128,
          30,
          Math.sin(a0) * 96,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const m1 = project(
          Math.cos(a1) * 128,
          30,
          Math.sin(a1) * 96,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );

        faces.push({
          z: (i0.z + i1.z + m0.z + m1.z) * 0.25,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(i0.x, i0.y);
            ctx.lineTo(i1.x, i1.y);
            ctx.lineTo(m1.x, m1.y);
            ctx.lineTo(m0.x, m0.y);
            ctx.closePath();
            ctx.fillStyle = "#9c8564";
            ctx.fill();
            ctx.strokeStyle = "rgba(28,16,24,0.35)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          },
        });

        const b0 = project(
          Math.cos(a0) * 150,
          0,
          Math.sin(a0) * 114,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const b1 = project(
          Math.cos(a1) * 150,
          0,
          Math.sin(a1) * 114,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const t0p = project(
          Math.cos(a0) * 150,
          outerH,
          Math.sin(a0) * 114,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const t1p = project(
          Math.cos(a1) * 150,
          outerH,
          Math.sin(a1) * 114,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const archB = project(
          Math.cos(mid) * 150.5,
          4,
          Math.sin(mid) * 114.5,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );
        const archT = project(
          Math.cos(mid) * 150.5,
          22,
          Math.sin(mid) * 114.5,
          w,
          h,
          cam.yaw,
          cam.pitch,
          cam.zoom
        );

        const sun = 0.55 + 0.45 * Math.cos(mid - cam.yaw - 0.6);
        const shade = Math.round(150 + sun * 65);

        faces.push({
          z: (b0.z + b1.z + t0p.z + t1p.z) * 0.25,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(b0.x, b0.y);
            ctx.lineTo(b1.x, b1.y);
            ctx.lineTo(t1p.x, t1p.y);
            ctx.lineTo(t0p.x, t0p.y);
            ctx.closePath();
            ctx.fillStyle = `rgb(${shade},${Math.round(shade * 0.88)},${Math.round(
              shade * 0.69
            )})`;
            ctx.fill();
            ctx.strokeStyle = "#d4a84b";
            ctx.lineWidth = 1;
            ctx.stroke();

            const archW = Math.max(
              3,
              Math.hypot(b1.x - b0.x, b1.y - b0.y) * 0.48
            );
            ctx.beginPath();
            ctx.ellipse(
              (archB.x + archT.x) * 0.5,
              (archB.y + archT.y) * 0.5,
              archW * 0.5,
              Math.max(4, Math.abs(archT.y - archB.y) * 0.45),
              0,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = tallWing ? "#eb9949" : "#d98a3c";
            ctx.fill();
          },
        });
      }

      faces.sort((a, b) => b.z - a.z);
      for (const face of faces) face.draw();

      animId = requestAnimationFrame(render3d);
    };

    animId = requestAnimationFrame(render3d);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePreset = (preset: CameraPreset) => {
    const view = PRESET_VIEWS[preset];
    cameraRef.current.targetYaw = view.yaw;
    cameraRef.current.targetPitch = view.pitch;
    cameraRef.current.targetZoom = view.zoom;
    setActivePreset(preset);
  };

  const handleToggleAutoOrbit = () => {
    const next = !autoOrbit;
    cameraRef.current.autoOrbit = next;
    setAutoOrbit(next);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    cameraRef.current.targetZoom = Math.max(
      0.72,
      Math.min(1.6, cameraRef.current.targetZoom - e.deltaY * 0.0008)
    );
  };

  return (
    <div className="mt-gutter-lg border-2 border-laurel-gold bg-wine-black rounded-chisel overflow-hidden">
      <div className="px-gutter-md py-gutter-sm border-b border-mortar flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-gutter-md">
          <span className="font-label text-label-md text-laurel-gold uppercase">
            Colosseum 3D Viewer
          </span>
          <span className="font-body text-body-md italic text-muted">
            Drag to orbit · Scroll to zoom
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-xs">
          {(["facade", "aerial", "arena"] as CameraPreset[]).map((preset) => {
            const isActive = activePreset === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => handlePreset(preset)}
                className={
                  isActive
                    ? "playful-btn font-label text-label-sm uppercase px-gutter-sm py-gutter-xs border border-laurel-gold bg-imperial-purple text-laurel-gold rounded-chisel cursor-pointer"
                    : "playful-btn font-label text-label-sm uppercase px-gutter-sm py-gutter-xs border border-mortar-light bg-transparent text-travertine-stone rounded-chisel cursor-pointer"
                }
              >
                {preset}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={autoOrbit}
            onClick={handleToggleAutoOrbit}
            className={
              autoOrbit
                ? "playful-btn font-label text-label-sm uppercase px-gutter-sm py-gutter-xs border border-laurel-gold bg-laurel-gold text-wine-black rounded-chisel cursor-pointer"
                : "playful-btn font-label text-label-sm uppercase px-gutter-sm py-gutter-xs border border-mortar-light bg-transparent text-travertine-stone rounded-chisel cursor-pointer"
            }
          >
            Auto-Orbit
          </button>
        </div>
      </div>
      <div className="relative bg-wine-black">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            cameraRef.current.dragging = true;
            cameraRef.current.lastX = e.clientX;
            cameraRef.current.lastY = e.clientY;
            cameraRef.current.autoOrbit = false;
            setAutoOrbit(false);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!cameraRef.current.dragging) return;
            const dx = e.clientX - cameraRef.current.lastX;
            const dy = e.clientY - cameraRef.current.lastY;
            cameraRef.current.lastX = e.clientX;
            cameraRef.current.lastY = e.clientY;
            cameraRef.current.targetYaw += dx * 0.008;
            cameraRef.current.targetPitch = Math.max(
              0.08,
              Math.min(1.25, cameraRef.current.targetPitch + dy * 0.006)
            );
          }}
          onPointerUp={() => {
            cameraRef.current.dragging = false;
          }}
          onPointerCancel={() => {
            cameraRef.current.dragging = false;
          }}
          onWheel={handleWheel}
          className="w-full h-80 block cursor-grab active:cursor-grabbing touch-none"
          aria-label="Interactive 3D Colosseum model"
        />
      </div>
    </div>
  );
}
