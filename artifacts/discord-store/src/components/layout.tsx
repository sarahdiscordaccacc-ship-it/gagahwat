import { Link } from "wouter";
import { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black flex flex-col">
      <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tighter">
            WUMPSTORE
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium tracking-wide">
            <Link href="/" className="hover:text-white/70 transition-colors">HOME</Link>
            <Link href="/shop" className="hover:text-white/70 transition-colors">SHOP</Link>
            <Link href="/admin" className="hover:text-white/70 transition-colors text-white/50">ADMIN</Link>
          </div>
        </div>
      </nav>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <footer className="border-t border-white/10 py-12 mt-auto">
        <div className="container mx-auto px-4 text-center text-white/40 text-sm font-medium">
          <p>© {new Date().getFullYear()} WUMPSTORE. THE UNDERGROUND.</p>
        </div>
      </footer>
    </div>
  );
}
