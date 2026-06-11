import { useRef, useEffect, useState, MouseEvent as RMouseEvent, CSSProperties, ReactNode } from "react";
import { Layout } from "@/components/layout";
import { Shield, RefreshCcw, Headphones, ExternalLink, ArrowRight } from "lucide-react";
import productBannerImg from "@assets/image_1781211573145.png";
import devsImg from "@assets/image_1781212540054.png";

/* ─── Shared icons ─── */
function DiscordIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`} aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M10 0L11.2 8.8H20L13.2 14.1L15.9 20L10 15.7L4.1 20L6.8 14.1L0 8.8H8.8L10 0Z" fill="#f9a8d4" opacity="0.65" />
      </svg>
    </div>
  );
}

/* ─── Mouse-follow tilt card ─── */
function TiltCard({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: RMouseEvent<HTMLDivElement>) => {
    const el = ref.current!;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const tX = (y - 0.5) * -16;
    const tY = (x - 0.5) * 16;
    el.style.transform = `perspective(700px) rotateX(${tX}deg) rotateY(${tY}deg) scale(1.04)`;
    el.style.transition = "transform 0.07s ease-out";
    el.style.zIndex = "10";
  };

  const onLeave = () => {
    const el = ref.current!;
    el.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)";
    el.style.transition = "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)";
    el.style.zIndex = "";
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transformStyle: "preserve-3d", willChange: "transform" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
}

/* ─── Count-up on intersection ─── */
function CountUp({ target, label }: { target: string; label: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const num = parseInt(target.replace(/[^0-9]/g, ""));
      const hasSuffix = target.match(/[MBGK%+]+/)?.[0] ?? "";
      const duration = 1800;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const cur = Math.floor(ease * num);
        setDisplay(`${cur}${hasSuffix}`);
        if (p < 1) requestAnimationFrame(tick);
        else setDisplay(target);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1.5 px-8">
      <span
        className="stat-number font-black tracking-[-0.04em] leading-none"
        style={{ fontSize: "clamp(36px,5vw,58px)", color: "#f9a8d4" }}
      >
        {display}
      </span>
      <span className="text-[11px] font-semibold tracking-[0.1em] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>
        {label}
      </span>
    </div>
  );
}

/* ─── Live online counter ─── */
function LiveCount() {
  const [count, setCount] = useState(12_451);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + Math.floor((Math.random() - 0.35) * 80));
    }, 3200);
    return () => clearInterval(id);
  }, []);
  return <>{count.toLocaleString()}</>;
}

/* ─── Developer card (clips composite image) ─── */
function DevCard({ name, role, idx }: { name: string; role: string; idx: 0 | 1 | 2 | 3 }) {
  const translateX = [`0%`, `-25%`, `-50%`, `-75%`][idx];
  const colors = [
    "rgba(88,101,242,0.35)",
    "rgba(123,182,255,0.3)",
    "rgba(72,199,116,0.3)",
    "rgba(249,168,212,0.3)",
  ][idx];

  return (
    <TiltCard
      className="dev-card rounded-2xl overflow-hidden relative"
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        background: "#0d0c18",
      }}
    >
      {/* Profile image portion */}
      <div className="relative overflow-hidden" style={{ height: 320 }}>
        <img
          src={devsImg}
          alt={name}
          style={{
            width: "400%",
            maxWidth: "none",
            display: "block",
            transform: `translateX(${translateX})`,
            objectFit: "cover",
          }}
        />
        {/* Bottom gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #0d0c18 0%, rgba(13,12,24,0.5) 45%, transparent 75%)",
          }}
        />
        {/* Top color tint */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20"
          style={{ background: `radial-gradient(circle at 50% 0%, ${colors}, transparent 70%)` }}
        />
      </div>

      {/* Info */}
      <div className="px-5 pb-5 pt-1">
        <p className="text-white font-bold text-[15px] mb-0.5">{name}</p>
        <p className="text-[11px] font-semibold" style={{ color: "#f9a8d4", opacity: 0.7 }}>{role}</p>
      </div>

      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 transition-opacity duration-300"
        style={{ border: "1px solid rgba(249,168,212,0.25)", boxShadow: "inset 0 0 30px rgba(249,168,212,0.04)" }}
        data-glow="true"
      />
    </TiltCard>
  );
}

/* ════════════════════ PAGE ════════════════════ */
export default function Home() {
  const TICKER_ITEMS = [
    "UNDETECTED", "AUTO-UPDATE", "24/7 SUPPORT", "LIFETIME LICENSE",
    "TRUSTED BY 400M+", "ZERO DETECTIONS", "INSTANT ACCESS", "FREE UPDATES",
  ];

  return (
    <Layout>

      {/* ──────── HERO ──────── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen pt-20 pb-16 px-6 text-center overflow-hidden">

        {/* Pink orbs */}
        <div className="absolute pointer-events-none orb-animate"
          style={{ top: "-15%", left: "0%", width: 560, height: 560,
            background: "radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 65%)" }} />
        <div className="absolute pointer-events-none orb-animate-slow"
          style={{ bottom: "0%", right: "-5%", width: 440, height: 440,
            background: "radial-gradient(circle, rgba(236,72,153,0.09) 0%, transparent 65%)" }} />
        <div className="absolute pointer-events-none"
          style={{ top: "35%", left: "50%", transform: "translateX(-50%)", width: 800, height: 180,
            background: "radial-gradient(ellipse, rgba(249,168,212,0.04) 0%, transparent 70%)" }} />

        {/* Sparkles */}
        <Sparkle className="top-[20%] left-[10%] sparkle" />
        <Sparkle className="top-[17%] right-[9%] sparkle sparkle-delay-1" />
        <Sparkle className="bottom-[30%] left-[7%] sparkle sparkle-delay-2" />
        <Sparkle className="bottom-[25%] right-[13%] sparkle sparkle-delay-3" />
        <Sparkle className="top-[50%] left-[20%] sparkle sparkle-delay-4" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Status pill */}
          <div className="animate-fade-up inline-flex items-center gap-2 mb-7">
            <span className="relative flex h-2 w-2">
              <span className="ping-pink absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-300" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase"
              style={{ color: "rgba(249,168,212,0.75)" }}>
              Undetected · Updated Daily · Trusted Worldwide
            </span>
          </div>

          {/* Title */}
          <h1
            className="animate-fade-up delay-100 font-black tracking-[-0.04em] leading-none mb-6 text-center"
            style={{ fontSize: "clamp(64px,12vw,108px)" }}
          >
            <span className="text-white">Cheat</span>
            <span style={{ color: "#f9a8d4" }}>moggle</span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-up delay-200 text-[16px] leading-relaxed mb-5 max-w-[430px]"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            The most reliable Omegle cheat out there. Lifetime updates
            and 24/7 customer support included.
          </p>

          {/* Price badge */}
          <div
            className="animate-fade-up delay-300 inline-flex items-center gap-2.5 mb-9"
            style={{
              background: "rgba(249,168,212,0.08)",
              border: "1px solid rgba(249,168,212,0.2)",
              borderRadius: 999, padding: "7px 18px",
            }}
          >
            <span className="font-black text-[20px]" style={{ color: "#f9a8d4" }}>$10</span>
            <span className="text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.3)" }}>USD · One-time · Lifetime</span>
          </div>

          {/* CTAs */}
          <div className="animate-fade-up delay-400 flex items-center gap-3 justify-center flex-wrap mb-12">
            <a
              href="#product"
              className="btn-pink-shimmer group relative inline-flex items-center gap-2.5 font-bold px-9 py-4 text-[14px] transition-all duration-200 active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg,#f472b6,#ec4899)",
                color: "#fff",
                borderRadius: 14,
                boxShadow: "0 0 36px rgba(236,72,153,0.4), 0 4px 24px rgba(236,72,153,0.2)",
              }}
            >
              Browse Shop
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <a
              href="https://discord.gg/cheatmoggle"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-2.5 font-semibold px-8 py-4 text-[14px] transition-all duration-200 active:scale-[0.97]"
              style={{
                border: "1px solid rgba(249,168,212,0.17)",
                color: "rgba(249,168,212,0.65)",
                borderRadius: 14,
                backdropFilter: "blur(8px)",
              }}
            >
              <DiscordIcon size={14} />
              Join Discord
            </a>
          </div>

          {/* Hero stats */}
          <div
            className="animate-fade-up delay-500 flex items-center gap-0 flex-wrap justify-center"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 16, padding: "14px 8px",
            }}
          >
            {[
              { v: "4.9★", l: "Rating" },
              { v: "500+", l: "Active Users" },
              { v: "100%", l: "Undetected" },
            ].map(({ v, l }, i) => (
              <div key={l} className="flex items-center">
                <div className="flex flex-col items-center px-8 gap-0.5">
                  <span className="text-[22px] font-black text-white tracking-tight">{v}</span>
                  <span className="text-[10px] font-semibold tracking-[0.1em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>{l}</span>
                </div>
                {i < 2 && <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.07)" }} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── MARQUEE TICKER ──────── */}
      <div className="relative overflow-hidden py-4 border-y" style={{ borderColor: "rgba(249,168,212,0.08)" }}>
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-6 pr-6">
              <span
                className="text-[11px] font-black tracking-[0.22em] whitespace-nowrap"
                style={{ color: "rgba(249,168,212,0.45)" }}
              >
                {item}
              </span>
              <span style={{ color: "rgba(249,168,212,0.2)", fontSize: 8 }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ──────── SOCIAL PROOF STATS ──────── */}
      <section className="px-6 py-16 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div
            className="flex flex-wrap justify-center gap-px overflow-hidden"
            style={{ borderRadius: 20, border: "1px solid rgba(249,168,212,0.08)" }}
          >
            {[
              { target: "400M+", label: "Users Worldwide" },
              { target: "1B+", label: "Sessions Run" },
              { target: "99.9%", label: "Uptime" },
              { target: "0", label: "Times Detected" },
            ].map(({ target, label }, i) => (
              <div
                key={label}
                className="flex-1 flex justify-center py-8"
                style={{
                  background: "rgba(249,168,212,0.02)",
                  minWidth: 180,
                  borderRight: i < 3 ? "1px solid rgba(249,168,212,0.08)" : "none",
                }}
              >
                <CountUp target={target} label={label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── FEATURES (editorial numbered) ──────── */}
      <section id="features" className="px-6 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">

          {/* Header */}
          <div className="flex items-baseline justify-between mb-2 pb-5"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase mb-1.5"
                style={{ color: "rgba(249,168,212,0.5)" }}>Features</p>
              <h2 className="text-[30px] font-black tracking-tight text-white">Built different.</h2>
            </div>
            <span className="text-[11px] font-mono" style={{ color: "rgba(255,255,255,0.2)" }}>3 core modules</span>
          </div>

          {/* Numbered rows */}
          {[
            {
              num: "01",
              icon: <Shield className="w-5 h-5" />,
              title: "Undetected",
              desc: "Our cheat operates completely below Omegle's detection threshold. Advanced memory manipulation and signature spoofing means zero risk of getting flagged, ever.",
            },
            {
              num: "02",
              icon: <RefreshCcw className="w-5 h-5" />,
              title: "Auto-Update",
              desc: "CheatMoggle patches itself automatically whenever Omegle updates. You never fall behind — open the software and it's always on the latest version.",
            },
            {
              num: "03",
              icon: <Headphones className="w-5 h-5" />,
              title: "24/7 Support",
              desc: "Real team members, always online. Whether it's a setup question or a bug report — someone responds within minutes, not days.",
            },
          ].map(({ num, icon, title, desc }) => (
            <div key={num} className="feature-row flex items-start gap-8 py-8 px-4 -mx-4 rounded-xl transition-all duration-200">
              {/* Number */}
              <span
                className="text-[13px] font-black font-mono shrink-0 pt-0.5 w-8"
                style={{ color: "rgba(249,168,212,0.35)" }}
              >
                {num}
              </span>

              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(249,168,212,0.1)", color: "#f9a8d4" }}
              >
                {icon}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[18px] font-black text-white mb-2 tracking-tight">{title}</h3>
                <p className="text-[13px] leading-relaxed max-w-xl" style={{ color: "rgba(255,255,255,0.38)" }}>{desc}</p>
              </div>

              {/* Right arrow */}
              <ArrowRight className="w-4 h-4 shrink-0 mt-1" style={{ color: "rgba(249,168,212,0.2)" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ──────── PRODUCT CARD ──────── */}
      <section id="product" className="px-6 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">

          <div className="text-center mb-10">
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5"
              style={{ color: "rgba(249,168,212,0.5)" }}>Featured Product</p>
            <h2 className="text-[30px] font-black tracking-tight text-white">Omoggle Cheat</h2>
          </div>

          <div className="product-card">
            {/* Top pink strip */}
            <div className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent 0%, rgba(249,168,212,0.6) 40%, rgba(236,72,153,0.8) 60%, transparent 100%)" }} />

            <div className="flex flex-col md:flex-row min-h-[420px]">

              {/* Left: Image */}
              <div className="md:w-[45%] relative overflow-hidden flex-shrink-0" style={{ minHeight: 300 }}>
                <img
                  src={productBannerImg}
                  alt="Omoggle Cheat"
                  className="w-full h-full object-cover object-center absolute inset-0"
                />
                {/* Blend gradient */}
                <div className="absolute inset-0 pointer-events-none hidden md:block"
                  style={{ background: "linear-gradient(to right, transparent 50%, rgba(8,6,16,0.98) 100%)" }} />
                <div className="absolute inset-0 pointer-events-none md:hidden"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(8,6,16,0.98) 100%)" }} />

                {/* Floating LIVE badge */}
                <div
                  className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(236,72,153,0.2)", border: "1px solid rgba(236,72,153,0.35)" }}
                >
                  <span className="online-dot w-1.5 h-1.5 rounded-full bg-pink-400 block" />
                  <span className="text-[10px] font-bold text-pink-300">LIVE</span>
                </div>
              </div>

              {/* Right: Info */}
              <div className="flex-1 p-8 md:p-10 flex flex-col justify-center relative z-10">

                {/* Badge */}
                <div className="flex items-center gap-2 mb-5">
                  <span
                    className="text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1.5 rounded-full"
                    style={{
                      background: "rgba(249,168,212,0.1)",
                      color: "#f9a8d4",
                      border: "1px solid rgba(249,168,212,0.2)",
                    }}
                  >
                    ✦ Most Popular
                  </span>
                </div>

                <h3 className="text-[26px] font-black text-white tracking-tight mb-2">Omoggle Cheat</h3>
                <p className="text-[14px] leading-relaxed mb-7" style={{ color: "rgba(255,255,255,0.38)" }}>
                  The most reliable Omegle cheat out there. Comes with lifetime updates
                  and 24/7 customer support — one payment, forever yours.
                </p>

                {/* Feature checklist */}
                <ul className="space-y-3.5 mb-8">
                  {[
                    { icon: <Shield className="w-4 h-4" />, label: "Undetected", sub: "Bypasses all detection layers" },
                    { icon: <RefreshCcw className="w-4 h-4" />, label: "Auto-Update", sub: "Updates itself automatically" },
                    { icon: <Headphones className="w-4 h-4" />, label: "24/7 Support", sub: "Real humans, always available" },
                  ].map(({ icon, label, sub }) => (
                    <li key={label} className="flex items-center gap-3.5">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: "rgba(249,168,212,0.1)", color: "#f9a8d4" }}
                      >
                        {icon}
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-white">{label}</p>
                        <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.3)" }}>{sub}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Divider */}
                <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 28 }} />

                {/* Price + CTA */}
                <div className="flex items-center gap-5 flex-wrap">
                  <div>
                    <p className="text-[9px] font-bold tracking-[0.15em] uppercase mb-1"
                      style={{ color: "rgba(255,255,255,0.25)" }}>Price</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[38px] font-black text-white leading-none">$10</span>
                      <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.3)" }}>USD</span>
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-1"
                        style={{ background: "rgba(52,211,153,0.1)", color: "#34d399", border: "1px solid rgba(52,211,153,0.2)" }}
                      >
                        Lifetime
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://discord.gg/cheatmoggle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pink-shimmer group flex items-center gap-2.5 font-bold px-7 py-3.5 transition-all duration-200 active:scale-[0.97]"
                    style={{
                      background: "linear-gradient(135deg,#f472b6,#ec4899)",
                      color: "#fff",
                      borderRadius: 12,
                      boxShadow: "0 0 28px rgba(236,72,153,0.35), 0 4px 20px rgba(236,72,153,0.2)",
                      fontSize: 13,
                    }}
                  >
                    <DiscordIcon size={14} />
                    Buy Now
                    <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── COMMUNITY ──────── */}
      <section className="px-6 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-12"
            style={{
              background: "rgba(8,6,16,0.8)",
              border: "1px solid rgba(249,168,212,0.1)",
            }}
          >
            {/* Giant pink glow bg */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 70% 80% at 50% 100%, rgba(236,72,153,0.12), transparent 70%)" }} />
            <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
              style={{ background: "radial-gradient(circle at 100% 0%, rgba(236,72,153,0.08), transparent 65%)" }} />

            <Sparkle className="top-4 right-32 sparkle sparkle-delay-1" />
            <Sparkle className="bottom-6 left-24 sparkle sparkle-delay-3" />
            <Sparkle className="top-1/2 right-16 sparkle sparkle-delay-2" />

            <div className="relative z-10 flex flex-col items-center text-center gap-6">

              {/* Live count */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ background: "rgba(52,211,153,0.07)", border: "1px solid rgba(52,211,153,0.2)" }}
              >
                <span className="online-dot w-2 h-2 rounded-full bg-emerald-400 block" />
                <span className="text-[12px] font-bold" style={{ color: "#34d399" }}>
                  <LiveCount /> members online right now
                </span>
              </div>

              {/* Headline */}
              <h2
                className="font-black tracking-[-0.03em] text-white"
                style={{ fontSize: "clamp(28px,5vw,48px)", lineHeight: 1.1 }}
              >
                Join the CheatMoggle<br />
                <span style={{ color: "#f9a8d4" }}>community</span>
              </h2>

              <p className="text-[14px] max-w-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
                Get updates, get support, connect with users. We are always active.
              </p>

              {/* Big Discord CTA */}
              <a
                href="https://discord.gg/cheatmoggle"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pink-shimmer group flex items-center gap-3 font-bold px-9 py-4 text-[14px] transition-all duration-200 active:scale-[0.97]"
                style={{
                  background: "linear-gradient(135deg,#f472b6,#ec4899)",
                  color: "#fff",
                  borderRadius: 14,
                  boxShadow: "0 0 50px rgba(236,72,153,0.35), 0 6px 30px rgba(236,72,153,0.2)",
                }}
              >
                <DiscordIcon size={16} />
                Join Discord Server
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-[11px]" style={{ color: "rgba(255,255,255,0.18)" }}>
                discord.gg/cheatmoggle
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── WEBSITE DEVELOPERS ──────── */}
      <section className="px-6 pb-24 relative z-10">
        <div className="container mx-auto max-w-5xl">

          <div className="text-center mb-10">
            <h2 className="text-[26px] font-black tracking-tight text-white mb-1">Website Developers</h2>
            <p className="text-[12px]" style={{ color: "rgba(255,255,255,0.25)" }}>
              The team behind CheatMoggle
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "vp4q", role: "Manager & Developer" },
              { name: "c6", role: "Website Developer" },
              { name: "a5f3", role: "dev/owner" },
              { name: "david", role: "Website Developer" },
            ].map((dev, i) => (
              <DevCard
                key={dev.name}
                name={dev.name}
                role={dev.role}
                idx={i as 0 | 1 | 2 | 3}
              />
            ))}
          </div>

          <p className="text-center text-[11px] mt-6" style={{ color: "rgba(255,255,255,0.15)" }}>
            Hover to interact
          </p>
        </div>
      </section>

    </Layout>
  );
}
