"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE_NS from "three";

/*
 * Interactive 3D tooth chart, an illustrative demo of the Expert Medico Dental module (story page only).
 * three.js is imported dynamically, only when the section comes near the viewport.
 * Upper and lower arch, 32 permanent teeth, FDI numbering (11-18, 21-28, 31-38, 41-48), as in the real chart.
 * Drag to rotate; hover (mouse) or tap a tooth to see its number and a demo status.
 */

type Status = "healthy" | "caries" | "filled" | "crown" | "missing" | "planned";
const STATUS: Record<Status, { label: string; color: string; three: number; note: string }> = {
  healthy: { label: "Healthy", color: "#fbf7ee", three: 0xfbf7ee, note: "No condition recorded" },
  caries: { label: "Caries", color: "#f0776b", three: 0xf0776b, note: "Decay marked on the tooth" },
  filled: { label: "Filled", color: "#4898c8", three: 0x4898c8, note: "Restoration marked" },
  crown: { label: "Crown", color: "#e3b341", three: 0xe3b341, note: "Crown marked" },
  missing: { label: "Missing", color: "#94a3b8", three: 0x94a3b8, note: "Shown as a ghost outline" },
  planned: { label: "Planned treatment", color: "#5eead4", three: 0x5eead4, note: "Treatment planned" },
};
const ORDER: Status[] = ["healthy", "caries", "filled", "crown", "missing", "planned"];

// Illustrative demo data only.
const DEMO: Record<number, Status> = { 16: "caries", 26: "filled", 11: "crown", 36: "missing", 46: "planned", 24: "caries", 37: "filled" };

type ToothType = "incisor" | "canine" | "premolar" | "molar";
const typeOf = (n: number): ToothType => { const d = n % 10; return d <= 2 ? "incisor" : d === 3 ? "canine" : d <= 5 ? "premolar" : "molar"; };
const TYPE_NAME: Record<ToothType, string> = { incisor: "Incisor", canine: "Canine", premolar: "Premolar", molar: "Molar" };
const DIMS: Record<ToothType, { w: number; d: number; h: number }> = {
  incisor: { w: 0.46, d: 0.4, h: 1.0 },
  canine: { w: 0.43, d: 0.44, h: 1.08 },
  premolar: { w: 0.42, d: 0.52, h: 0.84 },
  molar: { w: 0.54, d: 0.6, h: 0.76 },
};

// Arches in display order, left to right on screen (patient's right is on the viewer's left).
const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

function quadrantName(n: number) {
  const q = Math.floor(n / 10);
  return q === 1 ? "Upper right" : q === 2 ? "Upper left" : q === 3 ? "Lower left" : "Lower right";
}

export function ToothChart3D() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [hover, setHover] = useState<{ n: number; x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const api = useRef<{ select: (n: number | null) => void } | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !canvasHost.current) return;
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      let THREE: typeof THREE_NS;
      try { THREE = await import("three"); } catch { setFailed(true); return; }
      if (disposed || !canvasHost.current) return;
      const host = canvasHost.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: THREE_NS.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch { setFailed(true); return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      scene.add(new THREE.HemisphereLight(0xffffff, 0xbfe3dc, 1.1));
      const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 6, 6); scene.add(key);
      const rim = new THREE.DirectionalLight(0x99f6e4, 1.2); rim.position.set(-5, 2, -4); scene.add(rim);
      const warm = new THREE.DirectionalLight(0xfff1d6, 0.6); warm.position.set(4, -3, 3); scene.add(warm);

      const root = new THREE.Group();
      scene.add(root);

      // Soft gum ridges: an elliptical horseshoe (front half) behind each arch of crowns.
      const gumMat = new THREE.MeshPhysicalMaterial({ color: 0xefb0ad, roughness: 0.5, clearcoat: 0.3, clearcoatRoughness: 0.5 });
      const RX = 2.35, RZ = 2.05;
      const gumRidge = (y: number) => {
        const pts: THREE_NS.Vector3[] = [];
        for (let k = 0; k <= 64; k++) {
          const a = -0.12 * Math.PI + (k / 64) * 1.24 * Math.PI; // from just past the left end, round the front, to past the right end
          pts.push(new THREE.Vector3(-RX * 0.84 * Math.cos(a), y, RZ * 0.84 * Math.sin(a)));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const g = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.34, 18, false), gumMat);
        g.scale.y = 0.8;
        root.add(g);
      };
      gumRidge(1.3);
      gumRidge(-1.3);

      const teeth: { n: number; mesh: THREE_NS.Mesh; status: Status }[] = [];
      const pickables: THREE_NS.Object3D[] = [];

      // Crown shapes by type, built pointing +y (the biting edge). Upper crowns are flipped.
      const crownGeo = (t: ToothType) => {
        const dim = DIMS[t];
        const prof: [number, number][] = [];
        const N = 14;
        for (let k = 0; k <= N; k++) {
          const v = k / N; // 0 gum line -> 1 biting edge
          let r: number;
          if (t === "incisor") r = 0.78 + 0.22 * Math.sin(Math.min(1, v * 1.1) * Math.PI * 0.5) - (v > 0.9 ? (v - 0.9) * 0.6 : 0);
          else if (t === "canine") r = v < 0.75 ? 0.72 + 0.28 * (v / 0.75) : 1 - (v - 0.75) * 3.2;
          else r = 0.8 + 0.2 * Math.sin(v * Math.PI * 0.8) - (v > 0.92 ? (v - 0.92) * 0.8 : 0);
          prof.push([Math.max(0.08, r), v * dim.h - dim.h / 2]);
        }
        const pts = prof.map(([r, y]) => new THREE.Vector2(r, y));
        const geo = new THREE.LatheGeometry(pts, 28);
        geo.scale(dim.w / 2 / 0.75, 1, dim.d / 2 / 0.75);
        if (t === "molar" || t === "premolar") {
          // shallow cusps: dent the centre of the biting surface a touch by scaling top ring is skipped; keep smooth
        }
        geo.computeVertexNormals();
        return geo;
      };
      const geos: Record<ToothType, THREE_NS.LatheGeometry> = { incisor: crownGeo("incisor"), canine: crownGeo("canine"), premolar: crownGeo("premolar"), molar: crownGeo("molar") };

      const makeTooth = (n: number, i: number, upper: boolean) => {
        const t = typeOf(n);
        const dim = DIMS[t];
        const status = DEMO[n] ?? "healthy";
        const phi = ((i + 0.5) / 16) * Math.PI; // 0 = viewer's left end of the arch
        const cx = -RX * Math.cos(phi);
        const cz = RZ * Math.sin(phi);
        const col = new THREE.Color(STATUS[status].three);
        const mat = new THREE.MeshPhysicalMaterial({
          color: col, roughness: status === "crown" ? 0.18 : 0.28, metalness: status === "crown" ? 0.35 : 0, clearcoat: 0.9, clearcoatRoughness: 0.15,
          transparent: status === "missing", opacity: status === "missing" ? 0.14 : 1,
        });
        const mesh = new THREE.Mesh(geos[t], mat);
        // place crown so its gum-line end sits in the gum ridge and the biting edge faces the bite plane (y = 0)
        const y = upper ? 1.28 - dim.h / 2 : -1.28 + dim.h / 2;
        mesh.position.set(cx, y, cz);
        if (upper) mesh.rotation.x = Math.PI;
        mesh.rotation.y = Math.atan2(cx / RX, cz / RZ);
        mesh.userData.n = n;
        root.add(mesh);
        if (status === "missing" || status === "planned") {
          const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geos[t], 40), new THREE.LineDashedMaterial({ color: status === "missing" ? 0x64748b : STATUS.planned.three, dashSize: 0.07, gapSize: 0.05 }));
          outline.computeLineDistances();
          outline.position.copy(mesh.position); outline.rotation.copy(mesh.rotation);
          root.add(outline);
        }
        teeth.push({ n, mesh, status });
        pickables.push(mesh);
      };
      UPPER.forEach((n, i) => makeTooth(n, i, true));
      LOWER.forEach((n, i) => makeTooth(n, i, false));

      // FDI number labels (sprite per tooth, drawn on a small canvas)
      const label = (n: number, upper: boolean, cx: number, cz: number, i: number) => {
        const c = document.createElement("canvas"); c.width = 128; c.height = 72;
        const ctx = c.getContext("2d")!;
        ctx.font = "700 46px Inter, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(15,23,42,0.72)";
        const w = 92, h = 58; const x = 64 - w / 2, y = 36 - h / 2, r = 18;
        ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
        ctx.fillStyle = "#ccfbf1"; ctx.fillText(String(n), 64, 38);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
        sp.scale.set(0.62, 0.35, 1);
        // Labels sit on a curve just outside the arch; the back-end labels step up (upper) or down (lower)
        // so the molars at the ends stay readable and inside the canvas.
        const e = Math.min(i, 15 - i); // 0 = back-most tooth
        const k = upper ? (e === 0 ? 1.1 : e === 2 ? 1.24 : 1.16) : (e === 0 ? 1.42 : e === 1 ? 1.3 : 1.16);
        // Upper back labels step upward; lower back labels step toward the bite gap beside the end molars,
        // because further down puts them outside the bottom of the canvas.
        // 15 and 25 (e === 3) step up so they no longer collide with 16 and 26.
        const ly = upper ? (e === 0 ? 2.64 : e === 1 ? 2.32 : e === 3 ? 2.34 : 2.02) : (e === 0 ? -1.25 : e === 1 ? -1.62 : -1.98);
        sp.position.set(cx * k, ly, cz * k);
        sp.renderOrder = 10;
        root.add(sp);
      };
      const putLabels = (arr: number[], upper: boolean) => arr.forEach((n, i) => {
        const phi = ((i + 0.5) / 16) * Math.PI;
        label(n, upper, -RX * Math.cos(phi), RZ * Math.sin(phi), i);
      });
      putLabels(UPPER, true);
      putLabels(LOWER, false);

      // selection ring
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 10, 48), new THREE.MeshBasicMaterial({ color: 0x0d9488 }));
      ring.rotation.x = Math.PI / 2; ring.visible = false; root.add(ring);

      root.rotation.x = 0.12;
      let rotY = 0, rotX = 0.12, targetY = rotY, targetX = rotX;
      let autoSpin = false; void reduce;
      let visible = true;
      let raf = 0;

      const applySelection = (n: number | null) => {
        ring.visible = n !== null;
        if (n !== null) {
          const t = teeth.find((x) => x.n === n)!;
          ring.position.copy(t.mesh.position);
          ring.scale.setScalar(typeOf(n) === "molar" ? 1.05 : 0.85);
        }
        teeth.forEach((t) => {
          const m = t.mesh.material as THREE_NS.MeshPhysicalMaterial;
          m.emissive = new THREE.Color(t.n === n ? 0x0d9488 : 0x000000);
          m.emissiveIntensity = t.n === n ? 0.35 : 0;
        });
        requestRender();
      };
      api.current = { select: applySelection };

      let needsRender = true;
      const requestRender = () => { needsRender = true; if (!raf && visible) raf = requestAnimationFrame(loop); };
      const clock = new THREE.Clock();
      const loop = () => {
        raf = 0;
        const dt = Math.min(clock.getDelta(), 0.05);
        if (autoSpin && !dragging) targetY += dt * 0.18;
        const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
        const dy = targetY - rotY, dx = targetX - rotX;
        rotY += dy * k; rotX += dx * k;
        root.rotation.y = rotY; root.rotation.x = rotX;
        if (needsRender || Math.abs(dy) > 1e-4 || Math.abs(dx) > 1e-4 || autoSpin) {
          renderer.render(scene, camera);
          needsRender = false;
        }
        if (visible && (autoSpin || Math.abs(dy) > 1e-4 || Math.abs(dx) > 1e-4 || dragging)) raf = requestAnimationFrame(loop);
      };

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        const fit = w < 520 ? 10.6 : 9.2;
        camera.position.set(0, 4.6, fit * 1.38);
        camera.lookAt(0, -0.1, 0.3);
        requestRender();
      };
      const ro = new ResizeObserver(resize); ro.observe(host); resize();

      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const pick = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(pickables, false)[0];
        return hit ? { n: hit.object.userData.n as number, x: e.clientX - r.left, y: e.clientY - r.top } : null;
      };

      let dragging = false, moved = 0, lx = 0, ly = 0, pid = -1, horiz = false, decided = false;
      const down = (e: PointerEvent) => {
        dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; pid = e.pointerId; horiz = false; decided = e.pointerType === "mouse";
        if (e.pointerType === "mouse") { try { renderer.domElement.setPointerCapture(pid); } catch {} }
      };
      const move = (e: PointerEvent) => {
        if (dragging && e.pointerId === pid) {
          const dx = e.clientX - lx, dy = e.clientY - ly;
          if (!decided && Math.hypot(e.clientX - lx, e.clientY - ly) > 6) {
            // Touch: only a mostly horizontal drag rotates; a vertical swipe keeps scrolling the page.
            decided = true; horiz = Math.abs(dx) > Math.abs(dy) * 1.2;
            if (horiz) { try { renderer.domElement.setPointerCapture(pid); } catch {} }
          }
          if (e.pointerType !== "mouse" && decided && !horiz) { lx = e.clientX; ly = e.clientY; return; }
          moved += Math.abs(dx) + Math.abs(dy);
          targetY += dx * 0.008;
          targetX = Math.max(-0.35, Math.min(0.6, targetX + dy * 0.005));
          autoSpin = false;
          lx = e.clientX; ly = e.clientY;
          requestRender();
          return;
        }
        if (e.pointerType === "mouse") {
          const p = pick(e);
          setHover(p);
          renderer.domElement.style.cursor = p ? "pointer" : "grab";
        }
      };
      const up = (e: PointerEvent) => {
        if (!dragging || e.pointerId !== pid) return;
        dragging = false;
        if (moved < 6) {
          const p = pick(e);
          const n = p ? p.n : null;
          applySelection(n);
          setSelected(n);
          setHover(p);
        }
        try { renderer.domElement.releasePointerCapture(pid); } catch {}
      };
      const leave = () => setHover(null);
      const c = renderer.domElement;
      c.addEventListener("pointerdown", down);
      c.addEventListener("pointermove", move);
      c.addEventListener("pointerup", up);
      c.addEventListener("pointercancel", up);
      c.addEventListener("pointerleave", leave);

      const vis = new IntersectionObserver((es) => { visible = es.some((x) => x.isIntersecting); if (visible) requestRender(); }, { threshold: 0.01 });
      vis.observe(host);
      setReady(true);
      requestRender();

      cleanup = () => {
        cancelAnimationFrame(raf);
        vis.disconnect(); ro.disconnect();
        c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); c.removeEventListener("pointerleave", leave);
        scene.traverse((o) => { const m = o as THREE_NS.Mesh; if (m.geometry) m.geometry.dispose(); const mm = (m as THREE_NS.Mesh).material as THREE_NS.Material | THREE_NS.Material[] | undefined; if (mm) (Array.isArray(mm) ? mm : [mm]).forEach((x) => x.dispose()); });
        renderer.dispose();
        c.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, [near]);

  const info = (n: number | null) => {
    if (n === null) return null;
    const st = DEMO[n] ?? "healthy";
    return { n, st, s: STATUS[st], q: quadrantName(n), t: TYPE_NAME[typeOf(n)] };
  };
  const sel = info(selected);
  const hov = hover ? info(hover.n) : null;

  return (
    <div ref={wrap} className="grid gap-6 lg:grid-cols-12 lg:items-center">
      <div className="relative lg:col-span-8">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-teal/10 shadow-2xl shadow-black/30 backdrop-blur sm:aspect-[16/11]">
          <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-teal/30 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-logo-blue/25 blur-3xl" aria-hidden />
          {!failed && <div ref={canvasHost} className="absolute inset-0" />}
          {!failed && !ready && <div className="absolute inset-0 flex items-center justify-center text-sm text-white/60">Loading the 3D chart…</div>}
          {failed && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={withBaseFallback()} alt="Illustrative 3D dental chart with upper and lower arches" className="absolute inset-0 h-full w-full object-contain" />
          )}
          <div className="pointer-events-none absolute left-4 bottom-3 flex items-center gap-2 rounded-full border border-white/20 bg-navy/50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-mint backdrop-blur">
            FDI numbering
          </div>
          <div className="pointer-events-none absolute right-4 bottom-3 rounded-full border border-white/15 bg-navy/50 px-3 py-1.5 text-xs text-white/75 backdrop-blur">
            Drag to rotate · tap a tooth
          </div>
          {hov && hover && (
            <div className="pointer-events-none absolute z-10 hidden lg:block -translate-x-1/2 -translate-y-[120%] rounded-xl border border-white/20 bg-navy/80 px-3 py-2 text-xs text-white shadow-xl backdrop-blur" style={{ left: hover.x, top: hover.y }}>
              <span className="font-bold">Tooth {hov.n}</span> · {hov.q} {hov.t.toLowerCase()}
              <span className="ml-2 inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: hov.s.color }} />{hov.s.label}</span>
            </div>
          )}
        </div>
        {hov && hover && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-white/15 bg-navy/60 px-4 py-2.5 text-center text-sm text-white backdrop-blur lg:hidden" aria-live="polite">
            <span className="font-bold">Tooth {hov.n}</span>
            <span className="text-white/75">· {hov.q} {hov.t.toLowerCase()}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-semibold"><span className="h-2 w-2 rounded-full" style={{ background: hov.s.color }} />{hov.s.label}</span>
          </div>
        )}
      </div>
      <div className="lg:col-span-4">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur md:p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-mint">{sel ? "Selected tooth" : "Pick a tooth"}</p>
          {sel ? (
            <>
              <p className="mt-2 text-4xl font-extrabold text-white">Tooth {sel.n}</p>
              <p className="mt-1 text-white/70">{sel.q} {sel.t.toLowerCase()}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white"><span className="h-3 w-3 rounded-full" style={{ background: sel.s.color }} />{sel.s.label}</p>
              <p className="mt-2 text-sm text-white/60">{sel.s.note}</p>
            </>
          ) : (
            <p className="mt-2 text-white/70">Drag to turn the arches. Hover or tap any tooth to see its FDI number and demo status.</p>
          )}
        </div>
        <div className="mt-4 rounded-3xl border border-white/15 bg-white/5 p-5 backdrop-blur md:p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-mint">Demo legend</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/85">
            {ORDER.map((k) => (
              <li key={k} className="flex items-center gap-2"><span className={"h-3.5 w-3.5 rounded-full border border-white/30 " + (k === "missing" ? "border-dashed" : "")} style={{ background: k === "missing" ? "transparent" : STATUS[k].color }} />{STATUS[k].label}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-white/50">Illustrative demo. The statuses and colours here are for this page, not the product screen.</p>
        </div>
      </div>
    </div>
  );
}

function withBaseFallback() {
  const b = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return b + "/story/tooth-chart-fallback.webp";
}
