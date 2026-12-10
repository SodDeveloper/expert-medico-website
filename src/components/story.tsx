"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { LITECHAT_PAGE, withBase } from "@/lib/site";
import { problems, products, visitFlow, whyChoose } from "@/content/en";
import { Flag } from "@/components/countries";
import { DemoForm } from "@/components/forms";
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
  "em-lab": { kind: "image", src: "/images/photos/lab-tablet.webp", alt: "A lab technician holding a tablet in a laboratory", pos: "50% 30%" },
  "em-veterinary": { kind: "image", src: "/images/photos/vet-tablet.webp", alt: "A veterinarian with a golden retriever", pos: "50% 35%" },
  telemedicine: { kind: "image", src: "/images/photos/telemed-patient.webp", alt: "A patient at home on a video consultation", pos: "50% 40%" },
};
const STORY_PRODUCTS = ORDER.map((id) => products.find((p) => p.id === id)!).filter(Boolean);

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
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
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

      /* 4. A visit, step by step: horizontal track on desktop, stacked reveal on mobile */
      mm.add("(min-width: 768px)", () => {
        const track = el.querySelector<HTMLElement>("[data-s=flow] .flow-track");
        if (!track) return;
        const dist = () => track.scrollWidth - window.innerWidth + 80;
        gsap.timeline({ scrollTrigger: { trigger: "[data-s=flow]", start: "top top", end: () => "+=" + dist(), scrub: true, pin: true, invalidateOnRefresh: true } })
          .to(track, { x: () => -dist(), ease: "none" }, 0)
          .fromTo("[data-s=flow] .flow-progress", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-s=flow] .flow-step").forEach((s) => {
          gsap.from(s, { opacity: 0, x: 40, duration: 0.6, scrollTrigger: { trigger: s, start: "top 85%" } });
        });
      });

      /* 5. Products assemble: scattered tiles snap into a grid */
      gsap.timeline({ scrollTrigger: { trigger: "[data-s=assemble]", start: "top top", end: "+=140%", scrub: true, pin: true } })
        .from("[data-s=assemble] .tile", {
          x: (i: number) => [-260, 220, -180, 300, -320, 160][i % 6],
          y: (i: number) => [-220, -180, 200, 240, 60, -60][i % 6],
          rotate: (i: number) => [-18, 14, 10, -12, 20, -8][i % 6],
          scale: 0.6, opacity: 0, stagger: 0.05, ease: "power2.out",
        }, 0)
        .from("[data-s=assemble] .assemble-head", { opacity: 0, y: 30 }, 0)
        .to("[data-s=assemble] .tile", { boxShadow: "0 20px 40px -20px rgba(13,148,136,.55)", borderColor: "rgba(13,148,136,.6)", stagger: 0.04 }, 0.8);

      /* 6. Product walk: sticky media crossfades as each chapter scrolls by */
      const chapters = gsap.utils.toArray<HTMLElement>("[data-s=walk] .chapter");
      const panes = gsap.utils.toArray<HTMLElement>("[data-s=walk] .pane");
      gsap.set(panes, { opacity: 0 });
      gsap.set(panes[0], { opacity: 1 });
      chapters.forEach((c, i) => {
        ScrollTrigger.create({
          trigger: c, start: "top 60%", end: "bottom 40%",
          onToggle: (self) => { if (self.isActive) { panes.forEach((p, j) => gsap.to(p, { opacity: j === i ? 1 : 0, scale: j === i ? 1 : 1.06, duration: 0.6, overwrite: true })); } },
        });
        gsap.from(c.querySelectorAll(".reveal"), { opacity: 0, y: 40, stagger: 0.08, duration: 0.7, scrollTrigger: { trigger: c, start: "top 75%" } });
      });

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

    // Only play looping videos while they are on screen.
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.1 });
    videos.forEach((v) => io.observe(v));

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      io.disconnect();
      ctx.revert();
      mm.revert();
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
        <video className="absolute inset-0 h-full w-full object-cover" src={withBase("/story/chaos-scrub.mp4")} poster={withBase("/story/chaos-poster.jpg")} muted playsInline preload="auto" aria-label="A crowded clinic reception with paper files piled on the desk" />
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
      <section data-s="flow" className="relative overflow-hidden bg-navy py-20 text-white md:flex md:h-[100svh] md:flex-col md:justify-center md:py-0">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-mint">How a visit flows now</p>
          <h2 className="mt-2 text-3xl font-extrabold md:text-5xl">From the front desk to the pharmacy, in one system.</h2>
          <div className="mt-6 hidden h-1 w-full overflow-hidden rounded bg-white/10 md:block"><div className="flow-progress h-full w-full origin-left bg-logo-gradient" /></div>
        </div>
        <div className="flow-track mt-10 flex flex-col gap-5 px-6 md:w-max md:flex-row md:gap-8 md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-24">
          {visitFlow.map((v, i) => (
            <article key={v.step} className="flow-step relative rounded-3xl border border-white/10 bg-white/5 p-6 md:h-[46vh] md:w-[34vw] md:max-w-[460px] md:p-8">
              <span className="text-6xl font-extrabold text-white/10 md:text-8xl">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-2xl font-bold md:text-3xl">{v.step}</h3>
              <p className="mt-3 text-white/75 md:text-lg">{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Products assemble */}
      <section data-s="assemble" className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-white to-mist py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="assemble-head text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">Expert Medico products</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-5xl">Six products. One platform.</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink/70">For polyclinics, medical centres, hospitals, veterinary clinics, medical laboratories and pharmacies.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {STORY_PRODUCTS.map((p) => (
              <a key={p.id} href={"#" + p.id} className="tile rounded-2xl border border-navy/10 bg-white p-4 md:p-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-teal md:text-xs">{p.code}</p>
                <p className="mt-1 font-bold text-navy md:text-lg">{p.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Product walk */}
      <section data-s="walk" className="relative bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <div className="sticky top-16 z-10 h-[38svh] md:top-0 md:flex md:h-[100svh] md:items-center">
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-mist md:h-[70svh]">
              {STORY_PRODUCTS.map((p, i) => (
                <div key={p.id} className="pane absolute inset-0" style={{ opacity: i === 0 ? 1 : undefined }}>
                  <Media id={p.id} className="h-full w-full object-cover" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal">{p.code}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            {STORY_PRODUCTS.map((p) => (
              <article key={p.id} id={p.id} className="chapter flex min-h-[70svh] flex-col justify-center py-12 md:min-h-[100svh] md:py-0">
                <p className="reveal text-sm font-bold uppercase tracking-widest text-teal">{p.code}</p>
                <h3 className="reveal mt-2 text-3xl font-extrabold text-navy md:text-4xl">{p.name}</h3>
                <p className="reveal mt-4 text-lg leading-relaxed text-ink/75">{p.body}</p>
                <ul className="mt-5 space-y-2">
                  {p.points.map((pt) => <li key={pt} className="reveal flex gap-2 text-ink/80"><span className="mt-2 h-2 w-2 flex-none rounded-full bg-teal" />{pt}</li>)}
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
        <div className="relative mx-auto mt-12 max-w-5xl px-6">
          <figure className="screen-main overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl shadow-navy/20" style={{ transformOrigin: "50% 100%" }}>
            <div className="flex gap-1.5 border-b border-navy/10 bg-slate-50 px-3 py-2" aria-hidden><span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase("/images/product/clinic-dashboard.webp")} alt="Expert Medico clinic dashboard" className="block w-full" loading="lazy" />
          </figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="float absolute -left-2 top-1/3 hidden w-64 rounded-xl border border-navy/10 bg-white shadow-xl md:block" src={withBase("/images/product/dental-chart-periodontal.webp")} alt="Dental chart" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="float absolute -right-2 top-1/2 hidden w-64 rounded-xl border border-navy/10 bg-white shadow-xl md:block" src={withBase("/images/product/xray-image-viewer.webp")} alt="X-ray viewer" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="float absolute bottom-0 left-1/4 hidden w-56 rounded-xl border border-navy/10 bg-white shadow-xl md:block" src={withBase("/images/product/pharmacy-dashboard.webp")} alt="Pharmacy dashboard" loading="lazy" />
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
