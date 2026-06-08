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
      <section className="relative min-h-[85vh] flex flex-col justify-center px-6 overflow-hidden">
        {/* Ambient glow — shifted right toward Wumpus */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-[20%] -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#5865f2]/10 blur-[140px]" />
        </div>

        <div className="relative z-10 container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Text — left aligned */}
            <div className="flex-1 text-left">
              <p className="text-[#5865f2] text-sm font-medium mb-5 tracking-wide">
                Trusted by 130k+ buyers ·{" "}
                <span className="text-white/35">Instant delivery</span>
              </p>

              <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.04] mb-5 text-white">
                Wump<span className="text-[#5865f2]">Store</span>
              </h1>

              <p className="text-white/45 text-base md:text-lg max-w-md mb-8 leading-relaxed">
                Aged accounts, rare badges, clean history.
                The go-to spot for Discord collectors.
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
                  className="inline-flex items-center gap-2 bg-white/6 border border-white/10 text-white/65 font-medium px-6 py-3 rounded-xl text-sm hover:bg-white/10 transition-colors"
                >
                  Latest Drops
                </a>
              </div>
            </div>

            {/* Wumpus — positioned to the corner side */}
            <div className="relative flex-shrink-0 self-end md:self-center pb-0 md:pb-0">
              <div className="absolute inset-0 rounded-full bg-[#5865f2]/12 blur-[60px] scale-90" />
              <img
                src={logoImg}
                alt="Wumpus"
                className="relative w-52 h-52 md:w-64 md:h-64 lg:w-80 lg:h-80 object-contain animate-float drop-shadow-[0_0_50px_rgba(88,101,242,0.35)]"
              />
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          data-testid="stats-bar"
          className="relative z-10 container mx-auto max-w-6xl mt-14"
        >
          <div className="grid grid-cols-3 gap-0 border border-white/8 rounded-2xl overflow-hidden bg-white/[0.025] backdrop-blur-sm w-full max-w-lg">
            <div className="flex flex-col items-center py-5 px-4 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-8 w-16 mb-1 bg-white/8 rounded" />
              ) : (
                <span className="text-2xl font-bold mb-0.5" data-testid="stat-buyers">
                  130k+
                </span>
              )}
              <span className="text-[10px] text-white/35 font-medium tracking-wider uppercase">Verified Buyers</span>
            </div>
            <div className="flex flex-col items-center py-5 px-4 text-center border-r border-white/8">
              {statsLoading ? (
                <Skeleton className="h-8 w-12 mb-1 bg-white/8 rounded" />
              ) : (
                <span className="text-2xl font-bold mb-0.5 text-[#5865f2]" data-testid="stat-rating">
                  {stats?.rating ?? 4.9}
                </span>
              )}
              <span className="text-[10px] text-white/35 font-medium tracking-wider uppercase">Avg Rating</span>
            </div>
            <div className="flex flex-col items-center py-5 px-4 text-center">
              <span className="text-2xl font-bold mb-0.5">24/7</span>
              <span className="text-[10px] text-white/35 font-medium tracking-wider uppercase">Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Drops */}
      <section id="drops" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#5865f2] text-xs font-semibold tracking-widest uppercase mb-2">Fresh inventory</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Latest Drops</h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 border border-white/12 rounded-xl px-5 py-2.5 text-sm font-medium text-white/55 hover:text-white hover:border-white/25 transition-colors"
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

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/shop"
              className="inline-block border border-white/12 rounded-xl px-8 py-3.5 w-full text-sm font-medium text-white/60 hover:text-white transition-colors"
            >
              View All Accounts
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
