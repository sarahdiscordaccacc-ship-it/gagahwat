import { useState } from "react";
import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts } from "@workspace/api-client-react";
import { getListAccountsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const TIERS = ["All", "OG", "Rare", "Common", "Nitro"];

export default function Shop() {
  const [activeTier, setActiveTier] = useState<string>("All");

  const queryParams = activeTier === "All" ? undefined : { tier: activeTier.toLowerCase() };

  const { data: accounts, isLoading } = useListAccounts(queryParams, {
    query: { queryKey: getListAccountsQueryKey(queryParams) }
  });

  return (
    <Layout>
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <header className="mb-14">
          <p className="text-[#5865f2] text-xs font-bold tracking-widest uppercase mb-2">Full inventory</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Account Vault</h1>
          <p className="text-white/45 text-base max-w-xl leading-relaxed">
            Verified, premium Discord accounts. Inventory updates daily. All sales final.
          </p>
        </header>

        {/* Tier filter pills */}
        <div className="flex gap-2 flex-wrap mb-12">
          {TIERS.map((tier) => (
            <button
              key={tier}
              data-testid={`filter-tier-${tier}`}
              onClick={() => setActiveTier(tier)}
              className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${
                activeTier === tier
                  ? "bg-[#5865f2] text-white border border-[#5865f2]"
                  : "bg-white/5 text-white/55 border border-white/10 hover:border-white/25 hover:text-white"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[440px] w-full bg-white/5 rounded-2xl" />
            ))}
          </div>
        ) : accounts && accounts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border border-white/8 rounded-2xl bg-white/[0.02]">
            <p className="text-white/35 text-sm font-medium">No accounts found in this category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
