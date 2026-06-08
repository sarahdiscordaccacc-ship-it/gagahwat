import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats, useListSponsors } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey, getListSponsorsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import wumpusImg from "@assets/image_1780922754100.png";

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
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

  const { data: sponsors } = useListSponsors({
    query: { queryKey: getListSponsorsQueryKey() }
  });
  const activeSponsor = sponsors?.find((s) => s.active);

  return (
    <Layout>
      {/* Hero — Core Store style, centered */}
      <section className="relative flex flex-col items-center justify-center min-h-[92vh] px-6 text-center overflow-hidden">

        {/* Subtle radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/[0.015] blur-[120px]" />
        </div>

        {/* Announcement badge */}
        <div className="relative z-10 inline-flex items-center gap-2.5 bg-white/[0.06] border border-white/[0.1] rounded-full px-5 py-2 mb-7 text-[13px] font-semibold text-white tracking-wide animate-in fade-in slide-in-from-bottom-2 duration-500">
          <img src={wumpusImg} alt="" className="w-5 h-5 object-contain" />
          INSTANT DELIVERY · TRUSTED SELLERS
        </div>

        {/* Headline */}
        <h1 className="relative z-10 text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.0] mb-5 text-white animate-in fade-in slide-in-from-bottom-3 duration-600">
          WumpStore
        </h1>

        {/* Subtitle */}
        <p className="relative z-10 text-white/35 text-[15px] max-w-sm mx-auto mb-8 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700">
          Aged accounts, rare badges, clean history —
          the go-to spot for Discord collectors.
        </p>

        {/* CTA buttons */}
        <div className="relative z-10 flex items-center gap-3 justify-center flex-wrap mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <Link
            href="/shop"
            className="inline-flex items-center bg-white text-black font-bold px-7 py-3 rounded-full text-sm hover:bg-white/90 transition-all duration-200 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            Browse Accounts
          </Link>
          <a
            href="#drops"
            className="inline-flex items-center border border-white/20 text-white/55 font-semibold px-7 py-3 rounded-full text-sm hover:border-white/40 hover:text-white/80 transition-all duration-200"
          >
            Latest Drops
          </a>
        </div>

        {/* Wumpus mascot */}
        <div className="relative z-10 mb-10 animate-in fade-in zoom-in-95 duration-700">
          <div className="absolute inset-0 rounded-full bg-white/[0.03] blur-[60px]" />
          <img
            src={wumpusImg}
            alt="Wumpus"
            className="relative w-32 h-32 md:w-40 md:h-40 object-contain animate-float opacity-80"
          />
        </div>

        {/* Stats boxes — Core Store style */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-bottom-6 duration-800">
          <div className="flex items-center gap-3.5 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-3.5 hover:bg-white/[0.06] transition-all duration-200">
            <div className="w-10 h-10 bg-white/[0.07] rounded-xl flex items-center justify-center text-white/60 shrink-0">
              <StarIcon />
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-white leading-none mb-0.5">
                {statsLoading ? "—" : (stats?.rating ?? 4.9)}
              </div>
              <div className="text-[10px] text-white/28 font-semibold tracking-widest uppercase">Feedback Rating</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-3.5 hover:bg-white/[0.06] transition-all duration-200">
            <div className="w-10 h-10 bg-white/[0.07] rounded-xl flex items-center justify-center text-white/60 shrink-0">
              <BagIcon />
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-white leading-none mb-0.5">
                {statsLoading ? "—" : (stats?.sold ?? "100+")}
              </div>
              <div className="text-[10px] text-white/28 font-semibold tracking-widest uppercase">Accounts Sold</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-3.5 hover:bg-white/[0.06] transition-all duration-200">
            <div className="w-10 h-10 bg-white/[0.07] rounded-xl flex items-center justify-center text-white/60 shrink-0">
              <UsersIcon />
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-white leading-none mb-0.5">2k+</div>
              <div className="text-[10px] text-white/28 font-semibold tracking-widest uppercase">Total Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner spotlight — only shown when a sponsor is active */}
      {activeSponsor && (
        <div className="px-6 pb-2">
          <div className="container mx-auto max-w-5xl">
            <a
              href={activeSponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] pl-5 pr-4 py-3.5 hover:bg-white/[0.04] transition-all duration-200 relative overflow-hidden"
            >
              <div className="absolute left-0 top-2 bottom-2 w-[3px] bg-gradient-to-b from-white/40 to-white/10 rounded-full" />
              <div className="flex-1 min-w-0">
                <span className="text-[13px] font-bold text-white group-hover:text-white/90 mr-2">
                  {activeSponsor.name}
                </span>
                <span className="text-white/35 text-[12px]">{activeSponsor.tagline}</span>
              </div>
              <div className="shrink-0 flex items-center gap-1 text-white/25 text-xs font-medium group-hover:text-white/50 transition-colors duration-200">
                Visit <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </a>
          </div>
        </div>
      )}

      {/* Join Socials */}
      <div className="px-6 pb-8">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 hover:bg-white/[0.03] transition-all duration-300">
            <div>
              <p className="text-sm font-semibold text-white mb-0.5">Join our community</p>
              <p className="text-white/30 text-xs">Stay updated on drops and announcements</p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="https://discord.gg/WumpusStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white font-semibold px-4 py-2 rounded-xl text-sm transition-all duration-200"
              >
                <DiscordIcon />
                Discord
              </a>
              <a
                href="https://t.me/WumpusStore"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#229ED9] hover:bg-[#1a8bbf] text-white font-semibold px-4 py-2 rounded-xl text-sm transition-all duration-200"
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
              <div className="inline-flex items-center gap-2 bg-white/[0.05] border border-white/[0.08] rounded-full px-3.5 py-1 text-[11px] font-semibold text-white/50 tracking-widest uppercase mb-3">
                Fresh inventory
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">Here's What We've Got</h2>
              <p className="text-white/30 text-sm mt-1">Price you see is the price you pay.</p>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 border border-white/[0.1] rounded-xl px-5 py-2 text-sm font-medium text-white/35 hover:text-white hover:border-white/25 transition-all duration-200"
            >
              View All
            </Link>
          </div>

          {accountsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[420px] w-full bg-white/[0.04] rounded-2xl" />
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
              className="inline-block border border-white/[0.1] rounded-xl px-8 py-3 w-full text-sm font-medium text-white/40 hover:text-white transition-all duration-200"
            >
              View All Accounts
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
