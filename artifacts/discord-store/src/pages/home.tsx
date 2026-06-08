import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import logoImg from "@assets/image_1780922754100.png";

function DiscordIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

export default function Home() {
  const { data: accounts, isLoading: accountsLoading } = useListAccounts(undefined, {
    query: { queryKey: getListAccountsQueryKey() }
  });

  const { data: stats, isLoading: statsLoading } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex flex-col justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-[18%] -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#5865f2]/10 blur-[110px]" />
        </div>

        <div className="relative z-10 container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Text */}
            <div className="flex-1 text-left">
              <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.04] mb-4 text-white">
                Wump<span className="text-[#5865f2]">Store</span>
              </h1>

              <p className="text-white/40 text-base max-w-sm mb-7 leading-relaxed">
                Aged accounts, rare badges, clean history —
                the go-to spot for Discord collectors.
              </p>

              <div className="flex items-center gap-3 flex-wrap">
                <Link
                  href="/shop"
                  className="shimmer-btn inline-flex items-center gap-2 bg-[#5865f2] text-white font-semibold px-6 py-3 rounded-xl text-sm hover:bg-[#4752c4] transition-colors"
                >
                  Browse Accounts
                </Link>
                <a
                  href="#drops"
                  className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white/55 font-medium px-6 py-3 rounded-xl text-sm hover:bg-white/8 transition-colors"
                >
                  Latest Drops
                </a>
              </div>
            </div>

            {/* Wumpus — right side, close */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-[#5865f2]/8 blur-[45px]" />
              <img
                src={logoImg}
                alt="Wumpus"
                className="relative w-44 h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 object-contain animate-float drop-shadow-[0_0_40px_rgba(88,101,242,0.4)]"
              />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 container mx-auto max-w-5xl mt-10">
          <div className="grid grid-cols-3 gap-0 border border-white/8 rounded-2xl overflow-hidden bg-white/[0.02] backdrop-blur-sm w-full max-w-xs">
            <div className="flex flex-col items-center py-4 px-3 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-7 w-12 mb-0.5 bg-white/8 rounded" />
              ) : (
                <span className="text-xl font-bold mb-0.5" data-testid="stat-buyers">2k+</span>
              )}
              <span className="text-[9px] text-white/30 font-medium tracking-wider uppercase">Buyers</span>
            </div>
            <div className="flex flex-col items-center py-4 px-3 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-7 w-10 mb-0.5 bg-white/8 rounded" />
              ) : (
                <span className="text-xl font-bold mb-0.5 text-[#5865f2]" data-testid="stat-rating">
                  {stats?.rating ?? 4.9}
                </span>
              )}
              <span className="text-[9px] text-white/30 font-medium tracking-wider uppercase">Rating</span>
            </div>
            <div className="flex flex-col items-center py-4 px-3 text-center">
              <span className="text-xl font-bold mb-0.5">24/7</span>
              <span className="text-[9px] text-white/30 font-medium tracking-wider uppercase">Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Join Socials — right below hero */}
      <div className="px-6 pb-6">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white mb-0.5">Join our community</p>
              <p className="text-white/35 text-xs">Stay updated on drops and announcements</p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="https://discord.gg/WumpStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <DiscordIcon />
                Discord
              </a>
              <a
                href="https://t.me/WumpStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#229ED9] hover:bg-[#1a8bbf] text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors"
              >
                <TelegramIcon />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Drops */}
      <section id="drops" className="py-14 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#5865f2] text-[11px] font-semibold tracking-widest uppercase mb-1.5">Fresh inventory</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Latest Drops</h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 border border-white/10 rounded-xl px-5 py-2 text-sm font-medium text-white/45 hover:text-white hover:border-white/20 transition-colors"
            >
              View All
            </Link>
          </div>

          {accountsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[420px] w-full bg-white/5 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {accounts?.slice(0, 3).map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}

          <div className="mt-6 text-center md:hidden">
            <Link
              href="/shop"
              className="inline-block border border-white/10 rounded-xl px-8 py-3 w-full text-sm font-medium text-white/50 hover:text-white transition-colors"
            >
              View All Accounts
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
