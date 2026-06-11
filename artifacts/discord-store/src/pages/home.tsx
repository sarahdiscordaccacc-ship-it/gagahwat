import { Layout } from "@/components/layout";
import { ArrowRight, Shield, RefreshCcw, Headphones, ExternalLink, Zap, Star } from "lucide-react";
import productBannerImg from "@assets/image_1781211573145.png";

function DiscordIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

function Sparkle({ className }: { className: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 0L11.2 8.8H20L13.2 14.1L15.9 20L10 15.7L4.1 20L6.8 14.1L0 8.8H8.8L10 0Z"
          fill="#f9a8d4"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <Layout>

      {/* ──────────────── HERO ──────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen pt-20 pb-16 px-6 text-center overflow-hidden">

        {/* Pink ambient orbs */}
        <div
          className="absolute pointer-events-none orb-animate"
          style={{
            top: "-10%", left: "5%",
            width: 520, height: 520,
            background: "radial-gradient(circle, rgba(236,72,153,0.13) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute pointer-events-none orb-animate-slow"
          style={{
            bottom: "5%", right: "2%",
            width: 420, height: 420,
            background: "radial-gradient(circle, rgba(236,72,153,0.09) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            top: "30%", left: "50%", transform: "translateX(-50%)",
            width: 700, height: 200,
            background: "radial-gradient(ellipse, rgba(249,168,212,0.04) 0%, transparent 70%)",
          }}
        />

        {/* Sparkle decorations */}
        <Sparkle className="top-[18%] left-[12%] sparkle" />
        <Sparkle className="top-[15%] right-[10%] sparkle sparkle-delay-1" />
        <Sparkle className="bottom-[28%] left-[8%] sparkle sparkle-delay-2" />
        <Sparkle className="bottom-[22%] right-[14%] sparkle sparkle-delay-3" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Status badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 mb-7">
            <span className="relative flex h-2 w-2">
              <span className="ping-pink absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-300" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.1em] uppercase" style={{ color: "rgba(249,168,212,0.7)" }}>
              Undetected · Updated Daily
            </span>
          </div>

          {/* Main title */}
          <h1 className="animate-fade-up delay-100 font-black tracking-[-0.04em] leading-none mb-6 text-center"
            style={{ fontSize: "clamp(58px, 11vw, 100px)" }}
          >
            <span className="text-white">Cheat</span>
            <span className="text-pink-300">moggle</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up delay-200 text-[15px] leading-relaxed mb-4 max-w-[400px]"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            The most reliable Omegle cheat out there. Comes with
            lifetime updates and 24/7 customer support.
          </p>

          {/* Price badge */}
          <div className="animate-fade-up delay-300 inline-flex items-center gap-2 mb-9"
            style={{
              background: "rgba(249,168,212,0.08)",
              border: "1px solid rgba(249,168,212,0.18)",
              borderRadius: 999,
              padding: "6px 16px",
            }}
          >
            <span className="text-pink-300 font-black text-[18px]">$10</span>
            <span className="text-white/30 text-[11px] font-semibold">USD · One-time</span>
          </div>

          {/* CTA buttons */}
          <div className="animate-fade-up delay-400 flex items-center gap-3 justify-center flex-wrap mb-12">
            <a
              href="https://discord.gg/cheatmoggle"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pink-shimmer group relative inline-flex items-center gap-2.5 font-bold px-8 py-3.5 rounded-xl text-[13px] transition-all duration-200 active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg, #f472b6, #ec4899)",
                color: "#fff",
                boxShadow: "0 0 30px rgba(236,72,153,0.35), 0 4px 20px rgba(236,72,153,0.2)",
              }}
            >
              Browse Shop
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
            <a
              href="https://discord.gg/cheatmoggle"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex items-center gap-2 font-semibold px-7 py-3.5 rounded-xl text-[13px] transition-all duration-200 active:scale-[0.97]"
              style={{
                border: "1px solid rgba(249,168,212,0.15)",
                color: "rgba(249,168,212,0.6)",
              }}
            >
              <DiscordIcon />
              Join Discord
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fade-up delay-500 flex items-center gap-10 flex-wrap justify-center">
            {[
              { icon: <Star className="w-3.5 h-3.5" />, value: "4.9", label: "Rating" },
              { icon: <Zap className="w-3.5 h-3.5" />, value: "500+", label: "Users" },
              { icon: <Shield className="w-3.5 h-3.5" />, value: "100%", label: "Undetected" },
            ].map(({ icon, value, label }) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <div style={{ color: "rgba(249,168,212,0.4)" }} className="mb-1">{icon}</div>
                <span className="text-[22px] font-black text-white tracking-tight">{value}</span>
                <span className="text-[10px] font-semibold tracking-[0.1em] uppercase" style={{ color: "rgba(255,255,255,0.22)" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── FEATURES ──────────────── */}
      <section id="features" className="px-6 pt-4 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">

          <div className="text-center mb-10">
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5" style={{ color: "rgba(249,168,212,0.5)" }}>
              Why CheatMoggle
            </p>
            <h2 className="text-[28px] font-black tracking-tight text-white">Built different.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: <Shield className="w-5 h-5" />,
                title: "Undetected",
                desc: "Our cheat runs completely under the radar. Bypass every detection layer with confidence.",
              },
              {
                icon: <RefreshCcw className="w-5 h-5" />,
                title: "Auto-Update",
                desc: "Never fall behind. CheatMoggle updates itself automatically whenever Omegle patches.",
              },
              {
                icon: <Headphones className="w-5 h-5" />,
                title: "24/7 Support",
                desc: "Real humans, real answers. Our team is online around the clock to help you out.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 cursor-default"
                style={{
                  background: "rgba(249,168,212,0.03)",
                  border: "1px solid rgba(249,168,212,0.08)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(249,168,212,0.2)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(249,168,212,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(249,168,212,0.08)";
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(249,168,212,0.03)";
                }}
              >
                {/* Glow spot */}
                <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 100% 0%, rgba(249,168,212,0.06), transparent 70%)" }}
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(249,168,212,0.1)", color: "#f9a8d4" }}
                >
                  {icon}
                </div>
                <h3 className="text-[15px] font-bold text-white mb-2">{title}</h3>
                <p className="text-[12px] leading-relaxed" style={{ color: "rgba(255,255,255,0.38)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── FEATURED PRODUCT ──────────────── */}
      <section className="px-6 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">

          <div className="text-center mb-10">
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5" style={{ color: "rgba(249,168,212,0.5)" }}>
              Featured Product
            </p>
            <h2 className="text-[28px] font-black tracking-tight text-white">Omoggle Cheat</h2>
          </div>

          {/* Product card */}
          <div className="product-card max-w-3xl mx-auto">
            {/* Pink top glow inside card */}
            <div className="absolute top-0 left-0 right-0 h-1 pointer-events-none"
              style={{ background: "linear-gradient(90deg, transparent, rgba(249,168,212,0.4), transparent)" }}
            />

            <div className="flex flex-col md:flex-row">
              {/* Left: Image */}
              <div className="md:w-[46%] relative overflow-hidden" style={{ minHeight: 240 }}>
                <img
                  src={productBannerImg}
                  alt="Omoggle Cheat"
                  className="w-full h-full object-cover object-center"
                  style={{ minHeight: 240 }}
                />
                {/* Gradient overlay on right side for blend */}
                <div className="absolute inset-0 pointer-events-none hidden md:block"
                  style={{ background: "linear-gradient(to right, transparent 60%, rgba(8,6,16,0.97) 100%)" }}
                />
                {/* Bottom gradient for mobile */}
                <div className="absolute inset-0 pointer-events-none md:hidden"
                  style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(8,6,16,0.97) 100%)" }}
                />
              </div>

              {/* Right: Info */}
              <div className="flex-1 p-7 flex flex-col justify-center relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-md"
                    style={{ background: "rgba(249,168,212,0.12)", color: "#f9a8d4", border: "1px solid rgba(249,168,212,0.2)" }}
                  >
                    ✦ Most Popular
                  </span>
                </div>

                <h3 className="text-[24px] font-black text-white tracking-tight mb-2">Omoggle Cheat</h3>
                <p className="text-[13px] leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.4)" }}>
                  The most reliable Omegle cheat out there. Comes with lifetime updates and 24/7 customer support.
                </p>

                {/* Features checklist */}
                <ul className="space-y-2.5 mb-6">
                  {[
                    { icon: <Shield className="w-3.5 h-3.5" />, text: "Undetected" },
                    { icon: <RefreshCcw className="w-3.5 h-3.5" />, text: "Auto-Update" },
                    { icon: <Headphones className="w-3.5 h-3.5" />, text: "24/7 Support" },
                  ].map(({ icon, text }) => (
                    <li key={text} className="flex items-center gap-3">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                        style={{ background: "rgba(249,168,212,0.12)", color: "#f9a8d4" }}
                      >
                        {icon}
                      </div>
                      <span className="text-[13px] font-medium text-white/70">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="flex items-center gap-4 flex-wrap">
                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.12em] uppercase mb-0.5" style={{ color: "rgba(255,255,255,0.25)" }}>Price</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[32px] font-black text-white leading-none">$10</span>
                      <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.3)" }}>USD</span>
                    </div>
                  </div>

                  <a
                    href="https://discord.gg/cheatmoggle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pink-shimmer group flex items-center gap-2.5 font-bold px-7 py-3.5 rounded-xl text-[13px] transition-all duration-200 active:scale-[0.97]"
                    style={{
                      background: "linear-gradient(135deg, #f472b6, #ec4899)",
                      color: "#fff",
                      boxShadow: "0 0 24px rgba(236,72,153,0.3), 0 4px 16px rgba(236,72,153,0.15)",
                    }}
                  >
                    <DiscordIcon />
                    Buy Now
                    <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── COMMUNITY ──────────────── */}
      <section className="px-6 pb-20 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-10 flex flex-col sm:flex-row items-center gap-8"
            style={{
              background: "rgba(249,168,212,0.03)",
              border: "1px solid rgba(249,168,212,0.1)",
            }}
          >
            {/* Pink corner glow */}
            <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
              style={{ background: "radial-gradient(circle at 100% 0%, rgba(236,72,153,0.08), transparent 65%)" }}
            />
            <div className="absolute bottom-0 left-0 w-60 h-60 pointer-events-none"
              style={{ background: "radial-gradient(circle at 0% 100%, rgba(236,72,153,0.05), transparent 65%)" }}
            />

            <Sparkle className="top-3 right-28 sparkle sparkle-delay-1" />
            <Sparkle className="bottom-4 left-20 sparkle sparkle-delay-2" />

            <div className="flex-1 text-center sm:text-left relative z-10">
              <p className="text-[10px] font-bold tracking-[0.15em] uppercase mb-3"
                style={{ color: "rgba(249,168,212,0.45)" }}
              >
                CheatMoggle Community
              </p>
              <h3 className="text-[24px] font-black text-white tracking-tight mb-2">Join the server</h3>
              <p className="text-[13px] max-w-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                Get updates, support, and talk with other users. We're always online.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <a
                href="https://discord.gg/cheatmoggle"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pink-shimmer flex items-center gap-2.5 font-bold px-7 py-3.5 rounded-xl text-[13px] transition-all duration-200 active:scale-[0.97]"
                style={{
                  background: "linear-gradient(135deg, #f472b6, #ec4899)",
                  color: "#fff",
                  boxShadow: "0 0 24px rgba(236,72,153,0.25)",
                }}
              >
                <DiscordIcon />
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
