import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import logoImg from "@assets/image_1780922754100.png";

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
      <section className="relative min-h-[88vh] flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#5865f2]/8 blur-[120px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-6 duration-900">
          <img
            src={logoImg}
            alt="Wumpus"
            className="w-40 h-40 md:w-52 md:h-52 object-contain animate-float mb-8 drop-shadow-[0_0_40px_rgba(88,101,242,0.35)]"
          />

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-center max-w-4xl leading-[1] mb-5">
            The Premium<br />
            <span className="text-[#5865f2]">Discord</span> Drop
          </h1>

          <p className="text-white/45 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            Exclusive aged accounts. Verified provenance. Instant delivery.
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/shop"
              className="shimmer-btn inline-flex items-center gap-2 bg-[#5865f2] text-white font-semibold px-7 py-3.5 rounded-xl text-sm hover:bg-[#4752c4] transition-colors"
            >
              Browse Accounts
            </Link>
            <a
              href="#drops"
              className="inline-flex items-center gap-2 bg-white/8 border border-white/12 text-white/80 font-medium px-7 py-3.5 rounded-xl text-sm hover:bg-white/12 transition-colors"
            >
              Latest Drops
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          data-testid="stats-bar"
          className="relative z-10 w-full max-w-2xl mt-16 grid grid-cols-3 gap-0 border border-white/10 rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-sm"
        >
          <div className="flex flex-col items-center py-6 px-4 text-center border-r border-white/10">
            {statsLoading ? (
              <Skeleton className="h-9 w-28 mb-1 bg-white/8 rounded" />
            ) : (
              <span className="text-3xl font-bold mb-1" data-testid="stat-buyers">
                {(stats?.totalBuyers ?? 130842).toLocaleString()}+
              </span>
            )}
            <span className="text-[11px] text-white/40 font-medium tracking-wider uppercase">Verified Buyers</span>
          </div>
          <div className="flex flex-col items-center py-6 px-4 text-center border-r border-white/10">
            {statsLoading ? (
              <Skeleton className="h-9 w-16 mb-1 bg-white/8 rounded" />
            ) : (
              <span className="text-3xl font-bold mb-1 text-[#5865f2]" data-testid="stat-rating">
                {stats?.rating ?? 4.9}
              </span>
            )}
            <span className="text-[11px] text-white/40 font-medium tracking-wider uppercase">Avg. Rating</span>
          </div>
          <div className="flex flex-col items-center py-6 px-4 text-center">
            <span className="text-3xl font-bold mb-1">24/7</span>
            <span className="text-[11px] text-white/40 font-medium tracking-wider uppercase">Instant Delivery</span>
          </div>
        </div>
      </section>

      {/* Latest Drops */}
      <section id="drops" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#5865f2] text-xs font-bold tracking-widest uppercase mb-2">Fresh inventory</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Latest Drops</h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 border border-white/15 rounded-xl px-6 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:border-white/30 transition-colors"
            >
              View All
            </Link>
          </div>

          {accountsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[420px] w-full bg-white/5 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {accounts?.slice(0, 3).map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Link
              href="/shop"
              className="inline-block border border-white/15 rounded-xl px-8 py-3.5 w-full text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              View All Accounts
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
