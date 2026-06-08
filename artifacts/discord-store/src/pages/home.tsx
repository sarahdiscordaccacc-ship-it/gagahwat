import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import logoImg from "@assets/image_1780922754100.png";

function DiscordIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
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
      <section className="relative min-h-[82vh] flex flex-col justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-[#5865f2]/12 blur-[120px]" />
        </div>

        <div className="relative z-10 container mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Text */}
            <div className="flex-1 text-left">
              <div className="inline-flex items-center gap-2 bg-[#5865f2]/10 border border-[#5865f2]/20 rounded-full px-3 py-1 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5865f2] animate-pulse" />
                <span className="text-[#5865f2] text-xs font-medium">2k+ happy buyers</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.04] mb-4 text-white">
                Wump<span className="text-[#5865f2]">Store</span>
              </h1>

              <p className="text-white/45 text-base max-w-sm mb-7 leading-relaxed">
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
                  className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 font-medium px-6 py-3 rounded-xl text-sm hover:bg-white/8 transition-colors"
                >
                  Latest Drops
                </a>
              </div>
            </div>

            {/* Wumpus — close to text */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-[#5865f2]/10 blur-[50px]" />
              <img
                src={logoImg}
                alt="Wumpus"
                className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 object-contain animate-float drop-shadow-[0_0_40px_rgba(88,101,242,0.4)]"
              />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 container mx-auto max-w-5xl mt-12">
          <div className="grid grid-cols-3 gap-0 border border-white/8 rounded-2xl overflow-hidden bg-white/[0.025] backdrop-blur-sm w-full max-w-sm">
            <div className="flex flex-col items-center py-4 px-3 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-7 w-12 mb-0.5 bg-white/8 rounded" />
              ) : (
                <span className="text-xl font-bold mb-0.5" data-testid="stat-buyers">2k+</span>
              )}
              <span className="text-[9px] text-white/35 font-medium tracking-wider uppercase">Buyers</span>
            </div>
            <div className="flex flex-col items-center py-4 px-3 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-7 w-10 mb-0.5 bg-white/8 rounded" />
              ) : (
                <span className="text-xl font-bold mb-0.5 text-[#5865f2]" data-testid="stat-rating">
                  {stats?.rating ?? 4.9}
                </span>
              )}
              <span className="text-[9px] text-white/35 font-medium tracking-wider uppercase">Rating</span>
            </div>
            <div className="flex flex-col items-center py-4 px-3 text-center">
              <span className="text-xl font-bold mb-0.5">24/7</span>
              <span className="text-[9px] text-white/35 font-medium tracking-wider uppercase">Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Join Socials */}
      <section className="px-6 pb-4">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white mb-0.5">Join our community</p>
              <p className="text-white/40 text-xs">Stay updated on new drops and announcements</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://discord.gg/WumpStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white font-medium px-4 py-2 rounded-xl text-sm transition-colors"
              >
                <DiscordIcon />
                Discord
              </a>
              <a
                href="https://t.me/WumpStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#229ED9] hover:bg-[#1a8bbf] text-white font-medium px-4 py-2 rounded-xl text-sm transition-colors"
              >
                <TelegramIcon />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Drops */}
      <section id="drops" className="py-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[#5865f2] text-xs font-semibold tracking-widest uppercase mb-1.5">Fresh inventory</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Latest Drops</h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 border border-white/10 rounded-xl px-5 py-2 text-sm font-medium text-white/50 hover:text-white hover:border-white/20 transition-colors"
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
              className="inline-block border border-white/10 rounded-xl px-8 py-3 w-full text-sm font-medium text-white/55 hover:text-white transition-colors"
            >
              View All Accounts
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
