import { useState } from "react";
import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts } from "@workspace/api-client-react";
import { getListAccountsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const TIERS = [
  { key: "All",                label: "All" },
  { key: "og",                 label: "OG" },
  { key: "rare",               label: "Rare" },
  { key: "nitro",              label: "Nitro" },
  { key: "early_supporter",    label: "Early Supporter" },
  { key: "hype_squad_events",  label: "HypeSquad Events" },
  { key: "hype_squad_balance", label: "HypeSquad Balance" },
  { key: "hype_squad_bravery", label: "HypeSquad Bravery" },
  { key: "hype_squad_brilliance", label: "HypeSquad Brilliance" },
  { key: "bug_hunter",         label: "Bug Hunter" },
  { key: "bug_hunter_gold",    label: "Bug Hunter Gold" },
  { key: "partner",            label: "Partner" },
  { key: "staff",              label: "Discord Staff" },
  { key: "certified_mod",      label: "Certified Mod" },
  { key: "active_developer",   label: "Active Developer" },
  { key: "bot_developer",      label: "Bot Developer" },
  { key: "connections",        label: "Connections" },
  { key: "common",             label: "Common" },
];

export default function Shop() {
  const [activeTier, setActiveTier] = useState<string>("All");

  const queryParams = activeTier === "All" ? undefined : { tier: activeTier };

  const { data: accounts, isLoading } = useListAccounts(queryParams, {
    query: { queryKey: getListAccountsQueryKey(queryParams) }
  });

  return (
    <Layout>
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <header className="mb-12">
          <p className="text-[#5865f2] text-xs font-bold tracking-widest uppercase mb-2">Full inventory</p>
          <h1 className="text-4xl font-bold tracking-tight mb-3">Account Vault</h1>
          <p className="text-white/40 text-sm max-w-xl leading-relaxed">
            Verified, premium Discord accounts. All sales final.
          </p>
        </header>

        <div className="flex gap-2 flex-wrap mb-10">
          {TIERS.map(({ key, label }) => (
            <button
              key={key}
              data-testid={`filter-tier-${key}`}
              onClick={() => setActiveTier(key)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all border ${
                activeTier === key
                  ? "bg-[#5865f2] text-white border-[#5865f2]"
                  : "bg-white/[0.04] text-white/45 border-white/8 hover:border-white/20 hover:text-white/80"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[440px] w-full bg-white/[0.04] rounded-2xl" />
            ))}
          </div>
        ) : accounts && accounts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border border-white/[0.06] rounded-2xl bg-white/[0.01]">
            <p className="text-white/25 text-sm">No accounts found in this category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
