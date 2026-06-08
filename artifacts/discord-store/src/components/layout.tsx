import { Link } from "wouter";
import { ReactNode } from "react";
import logoImg from "@assets/image_1780922754100.png";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[#5865f2] selection:text-white flex flex-col">
      <nav className="sticky top-0 z-50 w-full border-b border-white/8 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img src={logoImg} alt="WumpStore logo" className="w-8 h-8 object-contain" />
            <span className="text-lg font-bold tracking-tight">
              Wump<span className="text-[#5865f2]">Store</span>
            </span>
          </Link>
          <div className="flex items-center gap-7 text-sm font-medium">
            <Link href="/" className="text-white/70 hover:text-white transition-colors">Home</Link>
            <Link href="/shop" className="text-white/70 hover:text-white transition-colors">Shop</Link>
            <Link
              href="/admin"
              className="text-xs font-bold tracking-wide px-4 py-2 rounded-lg bg-white/8 border border-white/10 hover:bg-white/12 transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>
      </nav>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <footer className="border-t border-white/8 py-10 mt-auto">
        <div className="container mx-auto px-6 text-center text-white/30 text-sm font-medium">
          <p>© {new Date().getFullYear()} WumpStore — The underground standard for digital identity.</p>
        </div>
      </footer>
    </div>
  );
}
