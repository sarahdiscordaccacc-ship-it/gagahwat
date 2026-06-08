import { Link } from "wouter";
import { ReactNode } from "react";
import newLogoImg from "@assets/a4a9d3fc-56f9-4d64-be54-9a428011e2a1_1780927457037.jpg";
import { Snow } from "./snow";

function DiscordIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
    </svg>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-white selection:text-black flex flex-col">
      <Snow />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-black/85 backdrop-blur-xl">
        <div className="mx-auto px-5 h-14 flex items-center max-w-6xl gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={newLogoImg}
              alt="WumpStore"
              className="w-8 h-8 object-cover rounded-full"
            />
            <span className="text-[15px] font-bold tracking-tight text-white">
              WumpStore
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex items-center gap-0.5 flex-1">
            <Link href="/" className="text-white/45 hover:text-white text-[13px] font-medium px-3 py-1.5 rounded-lg hover:bg-white/[0.05] transition-all duration-200">
              Home
            </Link>
            <Link href="/shop" className="text-white/45 hover:text-white text-[13px] font-medium px-3 py-1.5 rounded-lg hover:bg-white/[0.05] transition-all duration-200">
              Shop
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://discord.gg/WumpusStore"
              target="_blank"
              rel="noopener noreferrer"
              title="Discord"
              className="flex items-center justify-center w-8 h-8 rounded-lg text-white/35 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
            >
              <DiscordIcon size={15} />
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 bg-[#5865f2] hover:bg-[#4752c4] text-white text-[13px] font-semibold px-4 py-1.5 rounded-lg transition-all duration-200"
            >
              Browse
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col">
        {children}
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-6 mt-auto">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/20 text-sm max-w-6xl">
          <p>developed by <span className="text-white/35">@deedoj</span> known as <span className="text-white/35">dogsushi</span></p>
          <div className="flex items-center gap-5">
            <a href="https://discord.gg/WumpusStore" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors duration-200">Discord</a>
            <a href="https://t.me/WumpusStore" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors duration-200">Telegram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
