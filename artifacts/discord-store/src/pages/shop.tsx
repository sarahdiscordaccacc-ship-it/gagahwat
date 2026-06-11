import { useState } from "react";
import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useListSponsors } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getListSponsorsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight } from "lucide-react";

const TIERS = [
  { key: "All",                 label: "All" },
  { key: "og",                  label: "OG" },
  { key: "rare",                label: "Rare" },
  { key: "nitro",               label: "Nitro" },
  { key: "early_supporter",     label: "Early Supporter" },
  { key: "hype_squad_events",   label: "HypeSquad Events" },
  { key: "hype_squad_balance",  label: "HypeSquad Balance" },
  { key: "hype_squad_bravery",  label: "HypeSquad Bravery" },
  { key: "hype_squad_brilliance","label": "HypeSquad Brilliance" },
  { key: "bug_hunter",          label: "Bug Hunter" },
  { key: "bug_hunter_gold",     label: "Bug Hunter Gold" },
  { key: "partner",             label: "Partner" },
  { key: "staff",               label: "Discord Staff" },
  { key: "certified_mod",       label: "Certified Mod" },
  { key: "active_developer",    label: "Active Developer" },
  { key: "bot_developer",       label: "Bot Developer" },
  { key: "connections",         label: "Connections" },
  { key: "common",              label: "Common" },
];

export default function Shop() {
  const [activeTier, setActiveTier] = useState("All");

  const queryParams = activeTier === "All" ? undefined : { tier: activeTier };

  const { data: accounts, isLoading } = useListAccounts(queryParams, {
    query: { queryKey: getListAccountsQueryKey(queryParams) }
  });

  const { data: sponsors } = useListSponsors({
    query: { queryKey: getListSponsorsQueryKey() }
  });
  const activeSponsor = sponsors?.find((s) => s.active);

  return (
    <Layout>
      <div className="pt-[90px] pb-24 px-6">
        <div className="container mx-auto max-w-6xl">

          {/* ── Header ── */}
          <div className="mb-10">
            <p className="text-[10px] font-bold text-white/20 tracking-[0.15em] uppercase mb-2">Full inventory</p>
            <h1 className="text-[32px] font-black tracking-tight text-white mb-2">Account Vault</h1>
            <p className="text-[13px] text-white/35 max-w-md leading-relaxed">
              Verified, premium Discord accounts. All sales final — no chargebacks.
            </p>
          </div>

          {/* ── Tier filters ── */}
          <div className="flex gap-2 flex-wrap mb-10">
            {TIERS.map(({ key, label }) => (
              <button
                key={key}
                data-testid={`filter-tier-${key}`}
                onClick={() => setActiveTier(key)}
                className={`px-3.5 py-1.5 rounded-lg text-[11px] font-semibold tracking-wide transition-all duration-200 ${
                  activeTier === key
                    ? "bg-white text-black"
                    : "bg-white/[0.04] text-white/35 border border-white/[0.07] hover:bg-white/[0.07] hover:text-white/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Partner banner ── */}
          {activeSponsor && (
            <div className="mb-8">
              <a
                href={activeSponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] pl-5 pr-5 py-3.5 hover:bg-white/[0.04] transition-all duration-200 relative overflow-hidden"
              >
                <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-gradient-to-b from-white/40 to-white/10 rounded-full" />
                <div className="flex-1 min-w-0 pl-2">
                  <span className="text-[13px] font-bold text-white mr-2">{activeSponsor.name}</span>
                  <span className="text-white/30 text-[12px]">{activeSponsor.tagline}</span>
                </div>
                <div className="shrink-0 flex items-center gap-1 text-white/20 text-[11px] font-medium group-hover:text-white/50 transition-colors">
                  Visit <ArrowUpRight className="w-3 h-3" />
                </div>
              </a>
            </div>
          )}

          {/* ── Grid ── */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="h-[420px] w-full rounded-[20px]" style={{ background: "#0a0a0a" }} />
              ))}
            </div>
          ) : accounts && accounts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {accounts.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          ) : (
            <div className="py-40 text-center border border-white/[0.05] rounded-2xl bg-[#080808]">
              <p className="text-white/20 text-[13px] font-medium mb-1">
                {activeTier === "All" ? "No accounts available" : `No ${TIERS.find(t => t.key === activeTier)?.label} accounts`}
              </p>
              <p className="text-white/15 text-xs">Check back soon for new inventory</p>
            </div>
          )}

          {/* Result count */}
          {!isLoading && accounts && accounts.length > 0 && (
            <p className="text-center text-[11px] text-white/20 mt-8">
              Showing {accounts.length} listing{accounts.length !== 1 ? "s" : ""}
              {activeTier !== "All" && ` in ${TIERS.find(t => t.key === activeTier)?.label}`}
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
}
