"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { LITECHAT_PAGE, withBase } from "@/lib/site";
import { problems, products, visitFlow, whyChoose } from "@/content/en";
import { Flag } from "@/components/countries";
import { Stethoscope, Pill, Building2, FlaskConical, PawPrint, Video } from "lucide-react";
import { DemoForm } from "@/components/forms";
import { ToothChart3D } from "@/components/tooth-chart-3d";
import { COUNTRIES } from "@/lib/site";

/*
 * Scrollytelling version of the Expert Medico site (preview experiment, /story/).
 * Everything renders visible by default (no JS, prefers-reduced-motion); GSAP only adds motion.
 */

const ORDER = ["em-clinic", "em-pharma", "em-hims", "em-lab", "em-veterinary", "telemedicine"];
const MEDIA: Record<string, { kind: "video" | "image"; src: string; poster?: string; alt: string; pos?: string }> = {
  "em-clinic": { kind: "video", src: "/story/doctor-loop.mp4", poster: "/story/doctor-poster.jpg", alt: "A doctor reviews a patient's history on a tablet during a consultation" },
  "em-pharma": { kind: "image", src: "/story/pharmacy.webp", alt: "A pharmacist hands medicines to a patient at a modern clinic pharmacy" },
  "em-hims": { kind: "image", src: "/images/photos/reception.webp", alt: "A hospital reception desk", pos: "50% 45%" },
  "em-lab": { kind: "image", src: "/images/photos/lab-tablet-ui.webp", alt: "A lab technician holding a tablet that shows the Expert Medico dashboard", pos: "50% 60%" },
  "em-veterinary": { kind: "image", src: "/images/photos/vet-tablet-vitals.webp", alt: "A veterinarian with a golden retriever holding a tablet that shows Expert Medico", pos: "50% 62%" },
  telemedicine: { kind: "image", src: "/images/photos/telemed-patient.webp", alt: "A patient at home on a video consultation", pos: "50% 40%" },
};
// Story-only wording (10 Dec 2026, Ragesh: show a normal clinic and veterinary, not dental as the default).
// The shared copy in content/en.ts is left as it is, so the classic site does not change.
const STORY_OVERRIDES: Record<string, { short?: string; points?: string[] }> = {
  "em-clinic": {
    short: "Appointments, tokens, consultation, prescriptions and billing for general, multi-specialty and dental clinics and polyclinics.",
    points: ["Appointments and token queue", "Consultation with vitals, complaints, diagnosis and treatment plans", "Prescriptions, documents and certificates", "Billing with split payments, discounts and refunds", "Dental edition with tooth and periodontal charts"],
  },
};
const STORY_PRODUCTS = ORDER.map((id) => products.find((p) => p.id === id)!).filter(Boolean).map((p) => ({ ...p, ...(STORY_OVERRIDES[p.id] || {}) }));

const COUNTERS = [
  { to: 10, suffix: "x", decimals: 0, label: "Improve productivity and outcomes" },
  { to: 99.99, suffix: "%", decimals: 2, label: "Secure data, with automated backup" },
  { to: 24, suffix: "/7", decimals: 0, label: "Premium support available" },
  { to: 6, suffix: "", decimals: 0, label: "Products in one platform" },
];

const CHAOS_LINES = [
  { t: "8:00 AM", h: "The waiting room is already full.", p: "No tokens, no order. Everyone asks the front desk when it is their turn." },
  { t: "10:30 AM", h: "A file goes missing.", p: "The patient's history is somewhere in a stack of paper. The doctor starts from scratch." },
  { t: "1:00 PM", h: "Bills don't match the work done.", p: "Discounts, refunds and split payments live on slips of paper." },
  { t: "6:00 PM", h: "Follow-ups are forgotten.", p: "Nobody reminds the patient. Nobody sees how the day really went." },
];


const TILE_MEDIA: Record<string, { src: string; pos: string; Icon: typeof Stethoscope }> = {
  "em-clinic": { src: "/images/photos/doctor-tablet.webp", pos: "50% 30%", Icon: Stethoscope },
  "em-pharma": { src: "/story/pharmacy.webp", pos: "50% 40%", Icon: Pill },
  "em-hims": { src: "/images/photos/reception.webp", pos: "50% 50%", Icon: Building2 },
  "em-lab": { src: "/images/photos/lab-tablet-ui.webp", pos: "50% 55%", Icon: FlaskConical },
  "em-veterinary": { src: "/images/photos/vet-tablet-vitals.webp", pos: "50% 62%", Icon: PawPrint },
  telemedicine: { src: "/images/photos/telemed-doctor.webp", pos: "50% 68%", Icon: Video },
};

const FLOW_MEDIA = [
  { src: "/story/flow-token.webp", alt: "A receptionist hands a queue token to a patient at a clinic front desk", chip: ["Token 14", "Now serving 12 · about 10 min"] },
  { src: "/story/flow-consult.webp", alt: "A doctor consults a patient while reviewing the chart on screen", chip: ["BP 120/80 · Pulse 72", "SpO2 98% · Temp 98.4 F"] },
  { src: "/story/flow-rx.webp", alt: "A doctor writes a prescription at a desk with a stethoscope", chip: ["Rx · Paracetamol 500 mg", "1-0-1 for 5 days · Lab: CBC"] },
  { src: "/story/flow-billing.webp", alt: "A patient pays by card at the clinic billing counter", chip: ["Visit bill · Paid", "UPI, card or cash, or split"] },
  { src: "/story/flow-dispense.webp", alt: "A pharmacist scans a medicine box at the pharmacy counter", chip: ["Ready to dispense", "Stock updated automatically"] },
];

function Words({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top"><span className="w inline-block">{w}</span></span>{" "}
        </span>
      ))}
    </span>
  );
}

function Media({ id, className }: { id: string; className?: string }) {
  const m = MEDIA[id];
  if (!m) return null;
  if (m.kind === "video") {
    return <video className={className} src={withBase(m.src)} poster={m.poster ? withBase(m.poster) : undefined} muted loop playsInline autoPlay preload="metadata" aria-label={m.alt} data-autoplay />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={withBase(m.src)} alt={m.alt} style={{ objectPosition: m.pos || "center" }} loading="lazy" decoding="async" />;
}

export function StoryExperience() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = Array.from(el.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
    if (reduce) {
      videos.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
      el.classList.add("story-static");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    el.classList.add("story-js");
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // iOS Safari: a paused video only paints a frame after a seek once it has been played.
    // Start it muted on the first touch, then pause, so scroll scrubbing shows frames instead of black.
    const scrubVideo = el.querySelector<HTMLVideoElement>("[data-s=chaos] video");
    let primed = false;
    const prime = () => {
      if (primed || !scrubVideo) return;
      primed = true;
      const done = () => { scrubVideo.pause(); };
      try { const pr = scrubVideo.play(); if (pr && typeof pr.then === "function") pr.then(done).catch(() => { primed = false; }); else done(); } catch { primed = false; }
    };
    // Show the video only once it really paints a picture. If the drawn frame is (near) black while the
    // poster is not, the video is hidden and the poster image underneath stays visible.
    const frameIsBlank = () => {
      if (!scrubVideo || !scrubVideo.videoWidth) return true;
      try {
        const c = document.createElement("canvas"); c.width = 24; c.height = 14;
        const g = c.getContext("2d"); if (!g) return false;
        g.drawImage(scrubVideo, 0, 0, 24, 14);
        const d = g.getImageData(0, 0, 24, 14).data;
        let sum = 0; for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
        return sum / (d.length / 4) < 10;
      } catch { return false; }
    };
    const onFrame = () => {
      if (!scrubVideo) return;
      if (frameIsBlank()) scrubVideo.classList.add("chaos-video-blank");
      else { scrubVideo.classList.remove("chaos-video-blank"); scrubVideo.classList.add("chaos-video-ok"); }
    };
    if (scrubVideo) {
      scrubVideo.addEventListener("touchstart", prime, { passive: true });
      window.addEventListener("touchstart", prime, { passive: true, once: true });
      scrubVideo.addEventListener("loadeddata", onFrame);
      scrubVideo.addEventListener("seeked", onFrame);
      scrubVideo.addEventListener("error", () => scrubVideo.classList.add("chaos-video-blank"));
    }

    const mm = gsap.matchMedia();
    let ctx: gsap.Context;
    try {
    ctx = gsap.context(() => {
      /* 0. Intro: logo and headline drift apart, scroll cue fades */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=intro]", start: "top top", end: "bottom top", scrub: true } })
        .to("[data-s=intro] .intro-title", { yPercent: -40, opacity: 0, ease: "none" }, 0)
        .to("[data-s=intro] .intro-logo", { scale: 0.85, opacity: 0, ease: "none" }, 0)
        .to("[data-s=intro] .intro-bg", { scale: 1.15, ease: "none" }, 0);
      gsap.from("[data-s=intro] .intro-reveal", { y: 30, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out" });

      /* 1. Chaos: pinned, video scrubbed by scroll, captions step through the day */
      const video = el.querySelector<HTMLVideoElement>("[data-s=chaos] video");
      const lines = gsap.utils.toArray<HTMLElement>("[data-s=chaos] .chaos-line");
      const chaosTl = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-s=chaos]", start: "top top", end: "+=" + (lines.length * 90) + "%", scrub: 0.5, pin: true,
          onUpdate: (self) => { if (video && video.duration) video.currentTime = Math.min(video.duration - 0.05, self.progress * video.duration); },
        },
      });
      chaosTl.fromTo("[data-s=chaos] .chaos-shade", { opacity: 0.35 }, { opacity: 0.7, ease: "none", duration: lines.length }, 0);
      lines.forEach((ln, i) => {
        chaosTl.fromTo(ln, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4 }, i);
        if (i < lines.length - 1) chaosTl.to(ln, { opacity: 0, y: -60, duration: 0.4 }, i + 0.75);
      });
      chaosTl.fromTo("[data-s=chaos] .chaos-clock", { rotate: 0 }, { rotate: 300, ease: "none", duration: lines.length }, 0);

      /* 2. Paper files: zoom into the stack while problem cards scatter in */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=paper]", start: "top top", end: "+=160%", scrub: true, pin: true } })
        .fromTo("[data-s=paper] .paper-img", { scale: 1 }, { scale: 1.35, ease: "none" }, 0)
        .from("[data-s=paper] .paper-card", { opacity: 0, y: 120, rotate: (i: number) => (i % 2 ? 8 : -8), stagger: 0.12, ease: "power2.out" }, 0.05)
        .to("[data-s=paper] .paper-card", { rotate: 0, ease: "none" }, 0.7);

      /* 3. Expert Medico arrives: white wipe, logo scales in, calm video fades up */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=arrive]", start: "top top", end: "+=150%", scrub: true, pin: true } })
        .fromTo("[data-s=arrive] .arrive-wipe", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "power1.inOut", duration: 1 }, 0)
        .from("[data-s=arrive] .arrive-logo", { scale: 0.4, opacity: 0, duration: 0.6 }, 0.35)
        .from("[data-s=arrive] .arrive-text", { y: 40, opacity: 0, duration: 0.5, stagger: 0.1 }, 0.6)
        .fromTo("[data-s=arrive] .arrive-video", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.1)
        .to("[data-s=arrive] .arrive-card", { y: -20, duration: 0.6 }, 1.1);

      /* 4. A visit, step by step: pinned sideways track on desktop; photo zoom and parallax, number fill, active card glow */
      const flowCards = gsap.utils.toArray<HTMLElement>("[data-s=flow] .flow-step");
      const cardFx = (card: HTMLElement, container?: gsap.core.Animation) => {
        const cfg = (start: string, end: string, extra: object = {}) => ({ trigger: card, start, end, ...(container ? { containerAnimation: container } : {}), ...extra });
        const photo = card.querySelector(".flow-photo");
        gsap.fromTo(card.querySelector(".flow-img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: cfg(container ? "left 95%" : "top 90%", container ? "left 40%" : "top 40%", { scrub: true }) });
        gsap.fromTo(card.querySelector(".flow-par"), { xPercent: container ? -5 : 0, yPercent: container ? 0 : -5 }, { xPercent: container ? 5 : 0, yPercent: container ? 0 : 5, ease: "none", scrollTrigger: cfg(container ? "left right" : "top bottom", container ? "right left" : "bottom top", { scrub: true }) });
        gsap.fromTo(photo, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut", scrollTrigger: cfg(container ? "left 92%" : "top 88%", "bottom top", { toggleActions: "play none none none" }) });
        gsap.fromTo(card.querySelector(".flow-num"), { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", ease: "none", scrollTrigger: cfg(container ? "left 90%" : "top 85%", container ? "left 45%" : "top 50%", { scrub: true }) });
        gsap.from(card.querySelectorAll(".flow-chip, .flow-text"), { y: 24, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out", scrollTrigger: cfg(container ? "left 80%" : "top 85%", "bottom top", { toggleActions: "play none none none" }) });
      };
      mm.add("(min-width: 768px)", () => {
        const track = el.querySelector<HTMLElement>("[data-s=flow] .flow-track");
        const dot = el.querySelector<HTMLElement>("[data-s=flow] .flow-dot");
        if (!track) return;
        const dist = () => track.scrollWidth - window.innerWidth + 80;
        let activeIdx = -1;
        const setActive = (p: number) => {
          const n = flowCards.length;
          const idx = Math.max(0, Math.min(n - 1, Math.round(p * (n - 1))));
          if (idx !== activeIdx) { flowCards.forEach((c, i) => c.classList.toggle("is-active", i === idx)); activeIdx = idx; }
        };
        const tween = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: {
          trigger: "[data-s=flow]", start: "top top", end: () => "+=" + dist(), scrub: true, pin: true, invalidateOnRefresh: true,
          onUpdate: (self) => { setActive(self.progress); if (dot) dot.style.left = (self.progress * 100) + "%"; },
        } });
        setActive(0);
        gsap.fromTo("[data-s=flow] .flow-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-s=flow]", start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true } });
        flowCards.forEach((c) => cardFx(c, tween));
        return () => { flowCards.forEach((c) => c.classList.remove("is-active")); };
      });
      mm.add("(max-width: 767px)", () => {
        flowCards.forEach((c) => {
          cardFx(c);
          ScrollTrigger.create({ trigger: c, start: "top 60%", end: "bottom 40%", toggleClass: { targets: c, className: "is-active" } });
        });
      });

      /* 5. Six products: tiles fly in and snap, photos wipe in, icons pop, hover tilt, shimmer edge */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=assemble]", start: "top top", end: "+=140%", scrub: true, pin: true } })
        .from("[data-s=assemble] .tile", {
          x: (i: number) => [-260, 220, -180, 300, -320, 160][i % 6],
          y: (i: number) => [-220, -180, 200, 240, 60, -60][i % 6],
          rotate: (i: number) => [-18, 14, 10, -12, 20, -8][i % 6],
          scale: 0.6, opacity: 0, stagger: 0.05, ease: "power2.out",
        }, 0)
        .from("[data-s=assemble] .assemble-head", { opacity: 0, y: 30 }, 0)
        .fromTo("[data-s=assemble] .tile-img", { clipPath: "inset(100% 0% 0% 0%)", scale: 1.35 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, stagger: 0.07, duration: 0.7, ease: "power2.inOut" }, 0.55)
        .from("[data-s=assemble] .tile-icon", { scale: 0, rotate: -120, stagger: 0.07, duration: 0.5, ease: "back.out(2)" }, 0.95)
        .from("[data-s=assemble] .tile-text", { y: 24, opacity: 0, stagger: 0.07, duration: 0.5 }, 1.05)
        .to("[data-s=assemble] .tile", { boxShadow: "0 24px 44px -22px rgba(13,148,136,.6)", stagger: 0.04, duration: 0.4 }, 1.3);
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-s=assemble] .tile").forEach((t) => {
          const inner = t.querySelector<HTMLElement>(".tile-in");
          if (!inner) return;
          gsap.set(inner, { transformPerspective: 900 });
          const rx = gsap.quickTo(inner, "rotationX", { duration: 0.4, ease: "power2.out" });
          const ry = gsap.quickTo(inner, "rotationY", { duration: 0.4, ease: "power2.out" });
          const move = (e: PointerEvent) => { const r = t.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 14); rx(-((e.clientY - r.top) / r.height - 0.5) * 14); };
          const enter = () => gsap.to(inner, { y: -10, scale: 1.03, duration: 0.35, ease: "power2.out" });
          const leave = () => { gsap.to(inner, { y: 0, scale: 1, duration: 0.5, ease: "power2.out" }); rx(0); ry(0); };
          t.addEventListener("pointermove", move); t.addEventListener("pointerenter", enter); t.addEventListener("pointerleave", leave);
        });
      }

      /* 6. Product walk: image wipes into the next with a Ken Burns drift, staggered text, ticking bullets, chapter counter */
      const chapters = gsap.utils.toArray<HTMLElement>("[data-s=walk] .chapter");
      const panes = gsap.utils.toArray<HTMLElement>("[data-s=walk] .pane");
      const dots = gsap.utils.toArray<HTMLElement>("[data-s=walk] .walk-dot");
      const col = el.querySelector<HTMLElement>("[data-s=walk] .walk-col");
      let cur = 0, z = 1;
      gsap.set(panes, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(panes[0], { clipPath: "inset(0% 0% 0% 0%)", zIndex: 1 });
      gsap.fromTo(panes[0].querySelector(".badge"), { y: 20, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.3, ease: "back.out(2)", scrollTrigger: { trigger: "[data-s=walk]", start: "top 60%" } });
      const goTo = (i: number) => {
        if (i === cur) return;
        const p = panes[i];
        const down = i > cur;
        gsap.set(p, { zIndex: ++z, clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" });
        gsap.to(p, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.inOut", overwrite: true });
        gsap.fromTo(p.querySelector(".zoom"), { scale: 1.3 }, { scale: 1, duration: 1.6, ease: "power3.out" });
        gsap.fromTo(p.querySelector(".badge"), { y: 24, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.55, ease: "back.out(2)" });
        if (col) gsap.to(col, { yPercent: -(100 / panes.length) * i, duration: 0.7, ease: "power3.inOut" });
        dots.forEach((d, j) => d.classList.toggle("is-on", j === i));
        cur = i;
      };
      dots[0]?.classList.add("is-on");
      chapters.forEach((c, i) => {
        ScrollTrigger.create({ trigger: c, start: "top 55%", end: "bottom 55%", onToggle: (self) => { if (self.isActive) goTo(i); } });
        gsap.fromTo(panes[i].querySelector(".kb"), { scale: 1.04, yPercent: -3, xPercent: i % 2 ? 2.5 : -2.5 }, { scale: 1.15, yPercent: 3, xPercent: i % 2 ? -2.5 : 2.5, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
        const tl = gsap.timeline({ scrollTrigger: { trigger: c, start: "top 68%", toggleActions: "play none none none" } });
        tl.from(c.querySelector(".ch-eyebrow"), { opacity: 0, x: -24, duration: 0.5, ease: "power3.out" })
          .from(c.querySelectorAll(".ch-title .w"), { yPercent: 115, duration: 0.7, stagger: 0.07, ease: "power4.out" }, 0.1)
          .from(c.querySelectorAll(".ch-body .w"), { yPercent: 115, opacity: 0, duration: 0.5, stagger: 0.012, ease: "power3.out" }, 0.35)
          .from(c.querySelectorAll(".ch-li"), { opacity: 0, x: 28, duration: 0.5, stagger: 0.14, ease: "power3.out" }, 0.9)
          .fromTo(c.querySelectorAll(".ch-tick path"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, stagger: 0.14, ease: "power2.out" }, 1.0)
          .from(c.querySelectorAll(".ch-tick"), { scale: 0, duration: 0.35, stagger: 0.14, ease: "back.out(3)" }, 1.0);
      });
      gsap.fromTo("[data-s=walk] .walk-bar", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-s=walk] .chapters", start: "top 55%", end: "bottom 55%", scrub: true } });

      /* 7. Real screens: dashboard tilts from 3D to flat, screenshots float in parallax */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=screens]", start: "top 80%", end: "center center", scrub: true } })
        .fromTo("[data-s=screens] .screen-main", { rotateX: 38, y: 120, scale: 0.86 }, { rotateX: 0, y: 0, scale: 1, ease: "none" });
      gsap.utils.toArray<HTMLElement>("[data-s=screens] .float").forEach((f, i) => {
        gsap.fromTo(f, { y: 140 + i * 40 }, { y: -80 - i * 30, ease: "none", scrollTrigger: { trigger: "[data-s=screens]", start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* 8. Outcomes: numbers count up */
      gsap.utils.toArray<HTMLElement>("[data-s=outcomes] .count").forEach((n) => {
        const to = Number(n.dataset.to || 0);
        const dec = Number(n.dataset.dec || 0);
        const obj = { v: 0 };
        n.textContent = (0).toFixed(dec);
        gsap.to(obj, { v: to, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: n, start: "top 85%" }, onUpdate: () => { n.textContent = obj.v.toFixed(dec); } });
      });
      gsap.from("[data-s=outcomes] .why", { opacity: 0, x: -30, stagger: 0.1, duration: 0.6, scrollTrigger: { trigger: "[data-s=outcomes] .why-list", start: "top 80%" } });

      /* 9. Countries: flags rise one by one, India first */
      gsap.from("[data-s=countries] .country", { opacity: 0, y: 80, rotateY: 50, stagger: 0.18, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "[data-s=countries]", start: "top 70%" } });
      gsap.fromTo("[data-s=countries] .route", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-s=countries]", start: "top 70%", end: "center center", scrub: true } });

      /* 10. CTA */
      gsap.from("[data-s=cta] .cta-in", { opacity: 0, y: 50, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: "[data-s=cta]", start: "top 75%" } });

      /* Global progress bar */
      gsap.fromTo(".story-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });
    }, el);
    } catch {
      // Animations failed: fall back to the static layout, where every section and image is visible.
      try { ScrollTrigger.getAll().forEach((t) => t.kill()); } catch {}
      el.classList.remove("story-js");
      el.classList.add("story-static");
      return;
    }

    // Only play looping videos while they are on screen.
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.1 });
    videos.forEach((v) => io.observe(v));

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("touchstart", prime);
      window.removeEventListener("load", onLoad);
      io.disconnect();
      ctx.revert();
      mm.revert();
      el.classList.remove("story-js");
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={root} className="story overflow-x-clip bg-white">
      <div className="story-progress pointer-events-none fixed left-0 top-0 z-50 h-1 w-full origin-left bg-logo-gradient" aria-hidden />

      {/* 0. Intro */}
      <section data-s="intro" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro-bg absolute inset-0 h-full w-full object-cover opacity-25" src={withBase("/story/chaos-poster.jpg")} alt="" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/70 to-navy" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <span className="intro-logo intro-reveal inline-block rounded-2xl bg-white px-5 py-3 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/brand/expert-medico-logo.png")} alt="Expert Medico" className="h-12 w-auto md:h-16" />
          </span>
          <div className="intro-title">
            <p className="intro-reveal mt-10 text-sm font-semibold uppercase tracking-[0.25em] text-mint">A story in one clinic day</p>
            <h1 className="intro-reveal mt-4 text-4xl font-extrabold leading-tight md:text-7xl">From chaos to <span className="text-gradient">care</span>.</h1>
            <p className="intro-reveal mx-auto mt-6 max-w-xl text-lg text-white/75">Scroll to follow a clinic&apos;s day, and see how Expert Medico, a comprehensive digital health platform, changes it.</p>
          </div>
          <div className="intro-reveal mt-12 flex flex-col items-center gap-2 text-xs uppercase tracking-widest text-white/60" aria-hidden>
            Scroll
            <span className="story-cue block h-10 w-6 rounded-full border-2 border-white/40" />
          </div>
        </div>
      </section>

      {/* 1. Chaos: scrubbed video */}
      <section data-s="chaos" className="relative h-[100svh] overflow-hidden bg-black text-white">
        {/* Poster as a real image underneath, so the scene is never blank if the video cannot draw frames (iOS Safari). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="chaos-poster absolute inset-0 h-full w-full object-cover" src={withBase("/story/chaos-poster.jpg")} alt="" aria-hidden />
        <video className="chaos-video chaos-video-blank absolute inset-0 h-full w-full object-cover" src={withBase("/story/chaos-scrub.mp4")} poster={withBase("/story/chaos-poster.jpg")} muted playsInline preload="auto" aria-label="A crowded clinic reception with paper files piled on the desk" />
        <div className="chaos-shade absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" style={{ opacity: 0.55 }} aria-hidden />
        <div className="relative mx-auto flex h-full max-w-6xl items-end px-6 pb-20 md:items-center md:pb-0">
          <div className="relative w-full max-w-xl">
            <div className="chaos-clock mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/50" aria-hidden><span className="block h-6 w-0.5 origin-bottom -translate-y-3 bg-mint" /></div>
            <div className="grid">
              {CHAOS_LINES.map((l) => (
                <div key={l.t} className="chaos-line [grid-area:1/1] py-2">
                  <p className="font-mono text-sm text-mint">{l.t}</p>
                  <h2 className="mt-2 text-3xl font-extrabold md:text-5xl">{l.h}</h2>
                  <p className="mt-3 text-lg text-white/80">{l.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Paper files */}
      <section data-s="paper" className="relative h-[100svh] overflow-hidden bg-[#1b1a17] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="paper-img absolute inset-0 h-full w-full object-cover opacity-60" src={withBase("/story/paper-files.webp")} alt="Stacks of paper patient files and prescription slips on a clinic desk" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" aria-hidden />
        <div className="relative mx-auto grid h-full max-w-6xl content-center gap-6 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Every clinic knows these</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Every visit starts with a search.</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {problems.map((p) => (
              <div key={p.title} className="paper-card rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur md:p-4">
                <p className="text-sm font-bold md:text-base">{p.title}</p>
                <p className="mt-1 hidden text-xs text-white/70 md:block">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Expert Medico arrives */}
      <section data-s="arrive" className="relative h-[100svh] overflow-hidden bg-[#1b1a17]">
        <div className="arrive-wipe absolute inset-0 bg-gradient-to-b from-mist to-white">
          <video className="arrive-video absolute inset-0 h-full w-full object-cover opacity-100" src={withBase("/story/calm-loop.mp4")} poster={withBase("/story/calm-poster.jpg")} muted loop playsInline autoPlay preload="metadata" aria-label="A calm, modern clinic reception" data-autoplay />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/55 to-white/20" aria-hidden />
          <div className="relative mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center">
            <div className="arrive-card rounded-3xl bg-white/80 px-6 py-8 shadow-2xl shadow-navy/10 backdrop-blur md:px-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="arrive-logo mx-auto h-14 w-auto md:h-20" src={withBase("/brand/expert-medico-logo.png")} alt="Expert Medico" />
              <h2 className="arrive-text mt-6 text-3xl font-extrabold text-navy md:text-5xl">Then the clinic switches on Expert Medico.</h2>
              <p className="arrive-text mx-auto mt-4 max-w-xl text-lg text-ink/75">Appointments and tokens, consultations, prescriptions, billing and pharmacy, in one system. It enhances care delivery and makes work easier for medical professionals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. A visit, step by step */}
      <section data-s="flow" className="relative overflow-hidden bg-navy py-20 text-white md:flex md:h-[100svh] md:flex-col md:justify-center md:py-0 md:pt-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">How a visit flows now</p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-4xl lg:text-5xl">From the front desk to the pharmacy, in one system.</h2>
          <div className="relative mt-6 hidden h-1.5 w-full rounded bg-white/10 md:block">
            <div className="flow-progress h-full w-full origin-left rounded bg-logo-gradient" style={{ boxShadow: "0 0 14px 2px rgba(45,212,191,.7)" }} />
            <span className="flow-dot absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint" style={{ left: "0%", boxShadow: "0 0 18px 6px rgba(45,212,191,.75)" }} aria-hidden />
          </div>
        </div>
        <div className="flow-track mt-8 flex flex-col gap-6 px-6 md:mt-6 md:w-max md:flex-row md:gap-8 md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-24">
          {visitFlow.map((v, i) => {
            const fm = FLOW_MEDIA[i];
            return (
              <article key={v.step} className="flow-step relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:h-[60vh] md:w-[34vw] md:max-w-[480px]">
                <div className="flow-photo relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-0 md:flex-1">
                  <div className="flow-par absolute -inset-[6%]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="flow-img h-full w-full object-cover" src={withBase(fm.src)} alt={fm.alt} loading="lazy" decoding="async" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/10 to-transparent" aria-hidden />
                  <span className="flow-num absolute bottom-0 left-4 text-7xl font-extrabold leading-none md:text-8xl" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <div className="flow-chip absolute right-3 top-3 max-w-[70%] rounded-xl border border-white/25 bg-navy/70 px-3 py-2 text-xs backdrop-blur-md md:right-4 md:top-4">
                    <p className="font-bold text-mint">{fm.chip[0]}</p>
                    <p className="text-white/70">{fm.chip[1]}</p>
                  </div>
                </div>
                <div className="flow-text p-5 md:p-6">
                  <h3 className="text-2xl font-bold md:text-2xl">{v.step}</h3>
                  <p className="mt-2 text-white/75">{v.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Six products */}
      <section data-s="assemble" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-gradient-to-b from-white to-mist px-4 pb-5 pt-[4.5rem] md:px-8 md:pb-8 md:pt-24">
        <div className="assemble-head mx-auto w-full max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal md:text-sm">Expert Medico products</p>
          <h2 className="mt-1 text-2xl font-extrabold text-navy md:text-4xl">Six products. One platform.</h2>
          <p className="mx-auto mt-1 hidden max-w-2xl text-sm text-ink/70 md:block">For polyclinics, medical centres, hospitals, veterinary clinics, medical laboratories and pharmacies.</p>
        </div>
        <div className="mx-auto mt-4 grid w-full max-w-6xl flex-1 grid-cols-2 grid-rows-3 gap-3 md:grid-cols-3 md:grid-rows-2 md:gap-5" style={{ minHeight: "calc(100svh - 13rem)" }}>
          {STORY_PRODUCTS.map((p) => {
            const tm = TILE_MEDIA[p.id];
            const Icon = tm.Icon;
            return (
              <a key={p.id} href={"#" + p.id} className="tile group relative block min-h-0 rounded-2xl">
                <div className="tile-in relative h-full w-full overflow-hidden rounded-2xl border border-navy/10 bg-navy shadow-lg shadow-navy/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="tile-img absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: tm.pos }} src={withBase(tm.src)} alt="" loading="lazy" decoding="async" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/35 to-transparent" aria-hidden />
                  <span className="tile-edge pointer-events-none absolute inset-0 rounded-2xl" aria-hidden />
                  <span className="tile-icon absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-teal shadow md:left-4 md:top-4 md:h-11 md:w-11"><Icon className="h-5 w-5 md:h-6 md:w-6" aria-hidden /></span>
                  <div className="tile-text absolute inset-x-0 bottom-0 p-3 text-white md:p-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-mint md:text-xs">{p.code}</p>
                    <p className="mt-0.5 text-sm font-bold leading-tight md:text-xl">{p.name}</p>
                    <p className="mt-1 hidden text-xs text-white/75 md:line-clamp-2 md:block">{p.short}</p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 6. Product walk */}
      <section data-s="walk" className="relative bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <div className="sticky top-16 z-10 h-[38svh] md:top-0 md:flex md:h-[100svh] md:items-center">
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-mist md:h-[72svh]">
              {STORY_PRODUCTS.map((p, i) => (
                <div key={p.id} className="pane absolute inset-0 overflow-hidden" style={{ zIndex: i === 0 ? 1 : 0 }}>
                  <div className="zoom absolute inset-0"><div className="kb absolute inset-0"><Media id={p.id} className="h-full w-full object-cover" /></div></div>
                  <span className="badge absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-teal shadow-lg"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-teal" /></span>{p.code}</span>
                </div>
              ))}
              <div className="walk-ui pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between p-4">
                <div className="flex items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1.5 text-white backdrop-blur" aria-hidden>
                  <span className="relative block h-[1.25rem] overflow-hidden text-sm font-bold leading-5" style={{ width: "1.3em" }}>
                    <span className="walk-col block" style={{ height: STORY_PRODUCTS.length * 1.25 + "rem" }}>
                      {STORY_PRODUCTS.map((_, i) => <span key={i} className="block h-5 leading-5">{String(i + 1).padStart(2, "0")}</span>)}
                    </span>
                  </span>
                  <span className="text-sm text-white/60">/ {String(STORY_PRODUCTS.length).padStart(2, "0")}</span>
                </div>
                <div className="flex gap-1.5 pt-2" aria-hidden>
                  {STORY_PRODUCTS.map((p) => <span key={p.id} className="walk-dot h-2 w-2 rounded-full bg-white/60 shadow transition-all duration-500" />)}
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 z-30 h-1 bg-black/10" aria-hidden><div className="walk-bar h-full w-full origin-left bg-logo-gradient" /></div>
            </div>
          </div>
          <div className="chapters">
            {STORY_PRODUCTS.map((p) => (
              <article key={p.id} id={p.id} className="chapter flex min-h-[70svh] flex-col justify-center py-12 md:min-h-[100svh] md:py-0">
                <p className="ch-eyebrow text-sm font-bold uppercase tracking-widest text-teal">{p.code}</p>
                <h3 className="ch-title mt-2 text-3xl font-extrabold text-navy md:text-4xl"><Words text={p.name} /></h3>
                <p className="ch-body mt-4 text-lg leading-relaxed text-ink/75"><Words text={p.body} /></p>
                <ul className="mt-5 space-y-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="ch-li flex items-start gap-2.5 text-ink/80">
                      <svg className="ch-tick mt-0.5 h-5 w-5 flex-none text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10" strokeWidth="1.6" opacity=".35" /><path pathLength={1} strokeDasharray={1} d="M7 12.5l3.2 3.2L17 9" /></svg>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Real screens */}
      <section data-s="screens" className="relative overflow-hidden bg-mist py-24 md:py-32" style={{ perspective: "1400px" }}>
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Inside the product</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-5xl">Real screens, not mock-ups.</h2>
        </div>
        <div className="relative mx-auto mt-12 max-w-5xl px-6 md:pb-16">
          <figure className="screen-main overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl shadow-navy/20" style={{ transformOrigin: "50% 100%" }}>
            <div className="flex gap-1.5 border-b border-navy/10 bg-slate-50 px-3 py-2" aria-hidden><span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/story/clinic-dashboard-neutral.webp")} alt="Expert Medico clinic dashboard" className="block w-full" loading="lazy" />
          </figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="float absolute -left-2 top-1/3 hidden w-64 rounded-xl border border-navy/10 bg-white shadow-xl md:block" src={withBase("/images/product/vital-masters.webp")} alt="Expert Medico vitals master: blood pressure, pulse, temperature, SpO2 and more" loading="lazy" />
          <figure className="float absolute -right-6 top-[18%] hidden w-52 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="block aspect-[4/5] w-full object-cover" style={{ objectPosition: "55% 60%" }} src={withBase("/images/photos/vet-tablet-vitals.webp")} alt="A veterinarian with a golden retriever holding a tablet that shows the Expert Medico vitals master" loading="lazy" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal shadow">EM-Veterinary</figcaption>
          </figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="float absolute -bottom-12 left-[6%] z-20 hidden w-72 rounded-xl border border-navy/10 bg-white shadow-2xl shadow-navy/25 md:block" src={withBase("/images/product/pharmacy-dashboard.webp")} alt="Pharmacy dashboard" loading="lazy" />
          <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
            <figure className="col-span-2 overflow-hidden rounded-xl border border-navy/10 bg-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="block aspect-[1378/522] w-full object-cover" src={withBase("/images/product/pharmacy-dashboard.webp")} alt="Expert Medico pharmacy dashboard" loading="lazy" />
              <figcaption className="px-3 py-2 text-xs font-semibold text-navy">Pharmacy dashboard</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-navy/10 bg-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="block aspect-[4/3] w-full object-cover object-left-top" src={withBase("/images/product/vital-masters.webp")} alt="Expert Medico vitals master" loading="lazy" />
              <figcaption className="px-3 py-2 text-xs font-semibold text-navy">Vitals master</figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-xl border border-navy/10 bg-white shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="block aspect-[4/3] w-full object-cover" style={{ objectPosition: "55% 55%" }} src={withBase("/images/photos/vet-tablet-vitals.webp")} alt="A veterinarian with a golden retriever holding a tablet" loading="lazy" />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-teal">EM-Veterinary</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 7b. Dental module (illustrative 3D demo) */}
      <section data-s="dental" className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_20%,rgba(13,148,136,.28),transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="dental-head max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-mint">Dental module · Illustrative demo</p>
            <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">The tooth chart, in 3D.</h2>
            <p className="mt-4 text-lg text-white/75">Expert Medico has a Dental edition with tooth and periodontal charts. This interactive 3D view is a demo for this page: turn the upper and lower arches, then tap a tooth to see its FDI number and a sample status.</p>
          </div>
          <div className="mt-10">
            <ToothChart3D />
          </div>
        </div>
      </section>

      {/* 8. Outcomes and claims */}
      <section data-s="outcomes" className="relative bg-navy py-24 text-white md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">Why choose Expert Medico?</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-extrabold md:text-5xl">The same clinic, at the end of the day.</h2>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {COUNTERS.map((c) => (
              <div key={c.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-7">
                <p className="text-4xl font-extrabold text-gradient md:text-6xl"><span className="count" data-to={c.to} data-dec={c.decimals}>{c.to.toFixed(c.decimals)}</span>{c.suffix}</p>
                <p className="mt-2 text-sm text-white/70">{c.label}</p>
              </div>
            ))}
          </div>
          <ul className="why-list mt-12 grid gap-3 md:grid-cols-2">
            {whyChoose.map((w) => <li key={w} className="why flex gap-3 rounded-2xl bg-white/5 p-4 text-white/85"><span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-mint" />{w}</li>)}
          </ul>
          <div className="mt-12 overflow-hidden rounded-3xl">
            <video className="h-[38svh] w-full object-cover md:h-[50svh]" src={withBase("/story/doctor-loop.mp4")} poster={withBase("/story/doctor-poster.jpg")} muted loop playsInline autoPlay preload="none" aria-label="A doctor smiles at her patient" data-autoplay />
          </div>
        </div>
      </section>

      {/* 9. Countries */}
      <section data-s="countries" className="relative bg-white py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Where we are</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-5xl">Built and supported by SOD Infotech.</h2>
          <div className="relative mt-14">
            <div className="route absolute left-[16%] right-[16%] top-1/2 hidden h-0.5 origin-left bg-logo-gradient md:block" aria-hidden />
            <ul className="relative grid gap-5 md:grid-cols-3" style={{ perspective: "800px" }}>
              {COUNTRIES.map((c) => (
                <li key={c.id} className="country flex flex-col items-center gap-4 rounded-3xl border border-navy/10 bg-white p-8 shadow-lg shadow-navy/5">
                  <Flag id={c.id} className="h-14 w-[84px] rounded-md" />
                  <span className="text-2xl font-extrabold text-navy">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Book a demo */}
      <section data-s="cta" id="demo" className="relative overflow-hidden bg-gradient-to-b from-mist to-white py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="cta-in text-sm font-semibold uppercase tracking-[0.2em] text-teal">Your clinic, tomorrow</p>
            <h2 className="cta-in mt-2 text-4xl font-extrabold text-navy md:text-5xl">Book your demo now.</h2>
            <p className="cta-in mt-4 text-lg text-ink/70">Fill in the form and you get a login to the Expert Medico demo straight away. Our team will also call you for a personalised walkthrough.</p>
            <div className="cta-in mt-6 flex flex-wrap gap-3">
              <a href={LITECHAT_PAGE} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-navy/15 bg-white px-5 py-3 font-semibold text-navy hover:border-teal">Chat with us</a>
              <Link href="/features/" className="rounded-xl px-5 py-3 font-semibold text-teal hover:underline">See all features</Link>
            </div>
          </div>
          <div className="cta-in rounded-3xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 md:p-8 lg:col-span-7">
            <DemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
