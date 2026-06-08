import { useState } from "react";
import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts } from "@workspace/api-client-react";
import { getListAccountsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const TIERS = ["ALL", "OG", "RARE", "COMMON", "NITRO"];

export default function Shop() {
  const [activeTier, setActiveTier] = useState<string>("ALL");
  
  const queryParams = activeTier === "ALL" ? undefined : { tier: activeTier.toLowerCase() };
  
  const { data: accounts, isLoading } = useListAccounts(queryParams, {
    query: { queryKey: getListAccountsQueryKey(queryParams) }
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16">
        <header className="mb-16 border-b border-white/10 pb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">VAULT</h1>
          <p className="text-white/50 text-lg max-w-xl">
            Browse our complete collection of verified, premium Discord accounts. 
            Inventory updates daily. All sales final.
          </p>
        </header>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          <aside className="w-full md:w-64 shrink-0 md:sticky md:top-24">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white/40 mb-6">Filter by Tier</h3>
            <div className="flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-none">
              {TIERS.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setActiveTier(tier)}
                  className={`px-6 py-3 text-xs font-bold tracking-widest uppercase whitespace-nowrap text-left border transition-all ${
                    activeTier === tier
                      ? "bg-white text-black border-white"
                      : "bg-transparent text-white/50 border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </aside>

          <main className="flex-1 w-full">
            {isLoading ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-[450px] w-full bg-[#111]" />
                ))}
              </div>
            ) : accounts && accounts.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {accounts.map((account) => (
                  <AccountCard key={account.id} account={account} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center border border-white/10 bg-[#0a0a0a]">
                <p className="text-white/40 font-mono text-sm uppercase tracking-widest">
                  NO ACCOUNTS FOUND IN THIS CATEGORY.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </Layout>
  );
}
