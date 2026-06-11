import { Link, useLocation } from "wouter";
import { ReactNode, useEffect, useState } from "react";
import { Snow } from "./snow";
import catLogoImg from "@assets/image_1781211573145.png";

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
      <Snow />

      {/* ── Navbar (xeno.now style) ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out"
        style={
          scrolled
            ? {
                background: "rgba(8,6,16,0.9)",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                borderBottom: "1px solid rgba(249,168,212,0.09)",
                boxShadow: "0 2px 40px rgba(249,168,212,0.05)",
              }
            : {
                background: "rgba(8,6,16,0.55)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                borderBottom: "1px solid rgba(255,255,255,0.04)",
              }
        }
      >
        {/* Line grid in nav (xeno.now) */}
        <div className="nav-grid-overlay" />

        <div className="relative z-10 mx-auto px-6 h-[58px] flex items-center max-w-6xl">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group mr-10">
            <div
              className="w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(249,168,212,0.15)",
              }}
            >
              <img
                src={catLogoImg}
                alt="CheatMoggle"
                className="w-[200%] object-cover object-left"
                style={{ marginLeft: "-50%" }}
              />
            </div>
            <span className="text-[14px] font-bold tracking-tight">
              <span className="text-white">Cheat</span>
              <span style={{ color: "#f9a8d4" }}>moggle</span>
            </span>
          </Link>

          {/* Nav links — centered */}
          <div className="flex items-center gap-8 flex-1">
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
            <a
              href="#product"
              className="nav-link text-[13px] font-medium pb-0.5 text-white/40 hover:text-white transition-colors"
            >
              Buy
            </a>
          </div>

          {/* Join Discord — pill like reference image */}
          <a
            href="https://discord.gg/cheatmoggle"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pink-shimmer shrink-0 inline-flex items-center gap-2 font-semibold px-5 py-2 text-[12px] transition-all duration-200 active:scale-95"
            style={{
              background: "rgba(249,168,212,0.07)",
              border: "1px solid rgba(249,168,212,0.22)",
              borderRadius: 999,
              color: "#f9a8d4",
            }}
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
      <footer
        className="relative z-10 py-6 mt-auto"
        style={{ borderTop: "1px solid rgba(249,168,212,0.06)" }}
      >
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <p style={{ color: "rgba(255,255,255,0.15)", fontSize: 12 }}>
            © 2026{" "}
            <span style={{ color: "rgba(255,255,255,0.3)" }}>Cheat</span>
            <span style={{ color: "rgba(249,168,212,0.5)" }}>moggle</span>
            <span style={{ color: "rgba(255,255,255,0.1)" }}>. All Rights Reserved.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
