import { Account } from "@workspace/api-client-react/src/generated/api.schemas";
import { Check } from "lucide-react";

const TIER_META: Record<string, { label: string; style: string }> = {
  og: {
    label: "OG",
    style: "bg-white text-black font-bold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full",
  },
  rare: {
    label: "RARE",
    style: "bg-transparent text-white border border-white/60 font-bold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full",
  },
  nitro: {
    label: "NITRO",
    style: "bg-[#5865f2] text-white font-bold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full",
  },
  common: {
    label: "COMMON",
    style: "bg-white/10 text-white/60 font-bold text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full",
  },
};

export function AccountCard({ account }: { account: Account }) {
  const tier = TIER_META[account.tier.toLowerCase()] ?? TIER_META.common;

  return (
    <div
      data-testid={`card-account-${account.id}`}
      className="shimmer-card bg-[#111] border border-white/10 rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Image area */}
      <div className="relative w-full aspect-[16/9] bg-[#0d0d0d] overflow-hidden">
        {account.imageUrl ? (
          <img
            src={account.imageUrl}
            alt={account.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl font-black text-white/5 tracking-tighter select-none">
              {account.tier.toUpperCase()}
            </span>
          </div>
        )}
        {/* Tier badge over image */}
        <div className="absolute top-3 left-3">
          <span className={tier.style}>{tier.label}</span>
        </div>
        {account.sold && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <span className="text-white/60 font-bold tracking-widest text-sm uppercase">Sold Out</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-bold leading-snug">{account.title}</h3>
          {account.memberSince && (
            <span className="text-white/35 text-xs font-mono shrink-0 mt-0.5">
              {account.memberSince}
            </span>
          )}
        </div>

        {account.description && (
          <p className="text-white/50 text-sm mb-4 leading-relaxed">{account.description}</p>
        )}

        {account.features.length > 0 && (
          <ul className="space-y-1.5 mb-5 flex-1">
            {account.features.map((f, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-white/65">
                <Check className="w-3 h-3 text-[#5865f2] shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-4 border-t border-white/8">
          <p className="text-white/35 text-[10px] font-bold tracking-widest uppercase mb-1">
            Starting from
          </p>
          <div className="flex items-center justify-between gap-3">
            <span className="text-2xl font-bold">
              ${account.price.toLocaleString()}
            </span>
            <button
              disabled={account.sold}
              data-testid={`btn-buy-${account.id}`}
              className={`shrink-0 px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                account.sold
                  ? "bg-white/8 text-white/25 cursor-not-allowed"
                  : "bg-white text-black shimmer-btn"
              }`}
            >
              {account.sold ? "Sold Out" : "Purchase"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
