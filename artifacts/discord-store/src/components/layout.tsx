import { Link, useLocation } from "wouter";
import { ReactNode, useEffect, useState } from "react";
import { Snow } from "./snow";
import catLogoImg from "@assets/image_1781211573145.png";
import dogsushiImg from "@assets/image_1781211854375.png";

function DiscordIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen text-white selection:bg-pink-300 selection:text-black flex flex-col relative"
      style={{ background: "#080610" }}
    >
      {/* Snow (pre-fills screen on load via negative delays) */}
      <Snow />

      {/* ── Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "border-b shadow-[0_1px_30px_rgba(249,168,212,0.06)]"
            : "border-b border-transparent"
        }`}
        style={
          scrolled
            ? {
                background: "rgba(8,6,16,0.88)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderColor: "rgba(249,168,212,0.1)",
              }
            : {
                background: "transparent",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
              }
        }
      >
        <div className="mx-auto px-6 h-[58px] flex items-center max-w-6xl gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="w-7 h-7 rounded-lg overflow-hidden shrink-0 border border-pink-300/20">
              <img
                src={catLogoImg}
                alt="CheatMoggle"
                className="w-full h-full object-cover object-left"
              />
            </div>
            <span className="text-[14px] font-bold tracking-tight">
              <span className="text-white group-hover:text-white transition-colors">Cheat</span>
              <span className="text-pink-300">moggle</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-7 flex-1">
            <Link
              href="/"
              className={`nav-link text-[13px] font-medium pb-0.5 transition-colors ${
                location === "/" ? "text-white active" : "text-white/40 hover:text-white"
              }`}
            >
              Home
            </Link>
            <a
              href="#features"
              className="nav-link text-[13px] font-medium pb-0.5 text-white/40 hover:text-white transition-colors"
            >
              Features
            </a>
          </div>

          {/* Right: Discord join */}
          <a
            href="https://discord.gg/cheatmoggle"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pink-shimmer shrink-0 inline-flex items-center gap-2 border border-pink-300/25 text-pink-300 hover:bg-pink-300/10 font-semibold px-4 py-1.5 rounded-lg text-[12px] transition-all duration-200"
          >
            <DiscordIcon size={13} />
            Join Discord
          </a>
        </div>
      </nav>

      <main className="flex-1 flex flex-col relative z-10">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t py-8 mt-auto" style={{ borderColor: "rgba(249,168,212,0.08)" }}>
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

            {/* Copyright */}
            <p className="text-white/20 text-[12px]">
              © 2026 <span className="text-white/35">Cheat</span><span className="text-pink-300/60">moggle</span>
              <span className="text-white/15">. All Rights Reserved.</span>
            </p>

            {/* Developer credit */}
            <div className="flex items-center gap-3">
              <span className="text-white/15 text-[11px] font-semibold tracking-[0.1em] uppercase">Website Developers</span>
              <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-full pl-1 pr-3 py-1">
                <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-pink-300/20">
                  <img
                    src={dogsushiImg}
                    alt="dogsushi"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="text-[11px] font-semibold text-white/45">dogsushi</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
