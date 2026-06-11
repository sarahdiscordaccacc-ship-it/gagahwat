import { Link, useLocation } from "wouter";
import { ReactNode, useEffect, useState } from "react";
import newLogoImg from "@assets/a4a9d3fc-56f9-4d64-be54-9a428011e2a1_1780927457037.jpg";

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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col">

      {/* ── Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-black/85 backdrop-blur-2xl border-b border-white/[0.07] shadow-[0_1px_0_0_rgba(255,255,255,0.04)]"
            : "bg-transparent backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto px-6 h-[60px] flex items-center max-w-6xl gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src={newLogoImg}
              alt="WumpStore"
              className="w-7 h-7 object-cover rounded-full opacity-90 group-hover:opacity-100 transition-opacity"
            />
            <span className="text-[14px] font-semibold tracking-tight text-white/90 group-hover:text-white transition-colors">
              WumpStore
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-7 flex-1">
            {[{ href: "/", label: "Home" }, { href: "/shop", label: "Shop" }].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link text-[13px] font-medium transition-colors pb-0.5 ${
                  location === href ? "text-white active" : "text-white/45 hover:text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://discord.gg/WumpusStore"
              target="_blank"
              rel="noopener noreferrer"
              title="Discord"
              className="flex items-center justify-center w-8 h-8 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.05] transition-all duration-200"
            >
              <DiscordIcon size={14} />
            </a>
            <Link
              href="/shop"
              className="btn-shimmer inline-flex items-center gap-1.5 bg-white text-black text-[12px] font-semibold px-4 py-1.5 rounded-lg hover:bg-white/90 transition-colors duration-200"
            >
              Browse
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.05] py-7 mt-auto">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-6xl">
          <div className="flex items-center gap-2.5">
            <img src={newLogoImg} alt="" className="w-5 h-5 rounded-full opacity-40" />
            <p className="text-white/20 text-[12px]">
              developed by <span className="text-white/35">@deedoj</span> known as <span className="text-white/35">dogsushi</span>
            </p>
          </div>
          <div className="flex items-center gap-6">
            {[
              { href: "https://discord.gg/WumpusStore", label: "Discord" },
              { href: "https://t.me/WumpusStore", label: "Telegram" },
            ].map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/20 text-[12px] hover:text-white/50 transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
