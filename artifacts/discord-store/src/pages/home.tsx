import { Layout } from "@/components/layout";
import { Wumpus } from "@/components/wumpus";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: accounts, isLoading: accountsLoading } = useListAccounts(undefined, {
    query: { queryKey: getListAccountsQueryKey() }
  });
  
  const { data: stats, isLoading: statsLoading } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });

  return (
    <Layout>
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <Wumpus className="w-48 h-48 md:w-64 md:h-64 mb-12" />
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-center max-w-5xl leading-[0.9] mb-8">
            THE PREMIUM <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">
              DISCORD DROP
            </span>
          </h1>
          
          <p className="text-white/50 text-lg md:text-xl font-medium tracking-wide max-w-2xl text-center mb-16 px-4">
            Exclusive aged accounts. Verified provenance. Instant delivery.
            The underground standard for digital identity.
          </p>
        </div>

        <div className="w-full max-w-5xl px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-y border-white/10 py-12 animate-in fade-in duration-1000 delay-500 fill-mode-both">
          <div className="flex flex-col items-center text-center">
            {statsLoading ? (
              <Skeleton className="h-12 w-32 mb-2 bg-white/10" />
            ) : (
              <span className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
                {(stats?.totalBuyers || 130000).toLocaleString()}+
              </span>
            )}
            <span className="text-xs font-bold text-white/40 tracking-widest uppercase">Verified Buyers</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-x md:border-white/10">
            {statsLoading ? (
              <Skeleton className="h-12 w-24 mb-2 bg-white/10" />
            ) : (
              <span className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
                {stats?.rating || 4.9}
              </span>
            )}
            <span className="text-xs font-bold text-white/40 tracking-widest uppercase">Average Rating</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-black tracking-tighter mb-2">24/7</span>
            <span className="text-xs font-bold text-white/40 tracking-widest uppercase">Instant Delivery</span>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">LATEST DROPS</h2>
              <p className="text-white/40 text-sm font-bold tracking-widest uppercase">Curated selection of premium accounts</p>
            </div>
            <a href="/shop" className="hidden md:inline-block border border-white/20 px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
              View All
            </a>
          </div>

          {accountsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[400px] w-full bg-[#111]" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accounts?.slice(0, 3).map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}
          
          <div className="mt-12 text-center md:hidden">
            <a href="/shop" className="inline-block border border-white/20 px-8 py-4 w-full text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
              View All
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
