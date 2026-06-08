import { Account } from "@workspace/api-client-react/src/generated/api.schemas";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export function AccountCard({ account }: { account: Account }) {
  const getTierStyle = (tier: string) => {
    switch (tier.toLowerCase()) {
      case "og":
        return "bg-white text-black font-bold uppercase tracking-widest text-xs rounded-none";
      case "rare":
        return "bg-transparent text-white border border-white font-bold uppercase tracking-widest text-xs rounded-none";
      case "common":
        return "bg-[#222] text-[#aaa] font-bold uppercase tracking-widest text-xs rounded-none border border-[#333]";
      case "nitro":
        return "bg-white text-black font-bold uppercase tracking-widest text-xs rounded-none relative overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/50 before:to-transparent before:-translate-x-full before:animate-[shimmer-sweep_2s_infinite]";
      default:
        return "bg-[#222] text-[#aaa] rounded-none";
    }
  };

  return (
    <div className="bg-[#111] border border-white/10 p-6 flex flex-col shimmer-card relative h-full">
      <div className="flex justify-between items-start mb-6">
        <Badge className={getTierStyle(account.tier)}>{account.tier}</Badge>
        {account.memberSince && (
          <span className="text-white/40 text-xs font-mono">EST. {account.memberSince}</span>
        )}
      </div>

      <h3 className="text-xl font-bold mb-2 line-clamp-1">{account.title}</h3>
      {account.description && (
        <p className="text-white/50 text-sm mb-6 line-clamp-2">{account.description}</p>
      )}

      <div className="space-y-2 mb-8 flex-1">
        {account.features.map((feature, i) => (
          <div key={i} className="flex items-center text-sm text-white/70">
            <Check className="w-4 h-4 mr-3 text-white/40" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-white/10 pt-6">
        <div className="flex items-end justify-between mb-6">
          <span className="text-white/40 text-xs font-bold tracking-widest uppercase">Price</span>
          <span className="text-3xl font-black">${account.price.toLocaleString()}</span>
        </div>
        <button
          disabled={account.sold}
          className={`w-full py-4 text-sm font-black uppercase tracking-widest transition-all ${
            account.sold
              ? "bg-[#222] text-[#555] cursor-not-allowed"
              : "bg-white text-black hover:bg-[#eee] shimmer-btn"
          }`}
        >
          {account.sold ? "SOLD OUT" : "PURCHASE"}
        </button>
      </div>
    </div>
  );
}
