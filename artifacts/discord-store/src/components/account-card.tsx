import { useState } from "react";
import { Account } from "@workspace/api-client-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BADGE_BASE = "https://raw.githubusercontent.com/Fmasterpro27/Discord-badges/main/assets/profile_badges/";

const BADGE_META: Record<string, { label: string; file: string }> = {
  discordnitro:     { label: "Nitro",              file: "discordnitro.svg" },
  earlysupporter:   { label: "Early Supporter",    file: "earlysupporter.png" },
  discordpartner:   { label: "Partner",            file: "discordpartner.svg" },
  discordstaff:     { label: "Staff",              file: "discordstaff.svg" },
  certifiedmod:     { label: "Certified Mod",      file: "certifiedmod.svg" },
  discordmod:       { label: "Moderator",          file: "discordmod.svg" },
  activedeveloper:  { label: "Active Developer",   file: "activedeveloper.svg" },
  discordbotdev:    { label: "Bot Developer",      file: "discordbotdev.svg" },
  discordbughunter1:{ label: "Bug Hunter",         file: "discordbughunter1.svg" },
  discordbughunter2:{ label: "Bug Hunter Gold",    file: "discordbughunter2.svg" },
  hypesquadevents:  { label: "HypeSquad Events",   file: "hypesquadevents.svg" },
  hypesquadbalance: { label: "HypeSquad Balance",  file: "hypesquadbalance.svg" },
  hypesquadbravery: { label: "HypeSquad Bravery",  file: "hypesquadbravery.svg" },
  hypesquadbrilliance: { label: "HypeSquad Brilliance", file: "hypesquadbrilliance.svg" },
  discordlootbox:   { label: "Loot Box",           file: "discordlootbox.svg" },
  orb:              { label: "Orb",                file: "orb.svg" },
  quest:            { label: "Quest",              file: "quest.png" },
  username:         { label: "Legacy Username",    file: "username.png" },
};

const TIER_STYLE: Record<string, string> = {
  og:                  "bg-white text-black",
  rare:                "bg-transparent text-white border border-white/60",
  nitro:               "bg-[#5865f2] text-white",
  early_supporter:     "bg-[#8954af] text-white",
  hype_squad_events:   "bg-[#e98d28] text-white",
  hype_squad_balance:  "bg-[#46a29f] text-white",
  hype_squad_bravery:  "bg-[#e87082] text-white",
  hype_squad_brilliance:"bg-[#9c5aef] text-white",
  bug_hunter:          "bg-[#4fdc7c] text-black",
  bug_hunter_gold:     "bg-[#f0b232] text-black",
  partner:             "bg-[#3ba4d0] text-white",
  staff:               "bg-[#5b99b8] text-white",
  certified_mod:       "bg-[#47b784] text-white",
  active_developer:    "bg-[#3d8a5e] text-white",
  bot_developer:       "bg-[#4285f4] text-white",
  connections:         "bg-white/10 text-white/70 border border-white/20",
  common:              "bg-white/8 text-white/50 border border-white/15",
};

const TIER_LABEL: Record<string, string> = {
  og: "OG", rare: "Rare", nitro: "Nitro", early_supporter: "Early Supporter",
  hype_squad_events: "HypeSquad Events", hype_squad_balance: "HypeSquad Balance",
  hype_squad_bravery: "HypeSquad Bravery", hype_squad_brilliance: "HypeSquad Brilliance",
  bug_hunter: "Bug Hunter", bug_hunter_gold: "Bug Hunter Gold", partner: "Partner",
  staff: "Discord Staff", certified_mod: "Certified Mod", active_developer: "Active Dev",
  bot_developer: "Bot Developer", connections: "Connections", common: "Common",
};

export const TAG_COLOR_CLASSES: Record<string, string> = {
  white:  "bg-white/[0.07] text-white/60 border-white/[0.12]",
  green:  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  red:    "bg-red-500/10 text-red-400 border-red-500/20",
  sky:    "bg-sky-500/10 text-sky-400 border-sky-500/20",
  amber:  "bg-amber-500/10 text-amber-400 border-amber-500/20",
  pink:   "bg-pink-500/10 text-pink-400 border-pink-500/20",
  blue:   "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

function getTagStyle(tag: string, tagColor?: string | null): string {
  if (tagColor && TAG_COLOR_CLASSES[tagColor]) return TAG_COLOR_CLASSES[tagColor]!;
  const t = tag.toLowerCase();
  if (t.includes("new")) return TAG_COLOR_CLASSES.green!;
  if (t.includes("most") || t.includes("viewed")) return TAG_COLOR_CLASSES.purple!;
  if (t.includes("hot") || t.includes("deal")) return TAG_COLOR_CLASSES.orange!;
  if (t.includes("today") || t.includes("only")) return TAG_COLOR_CLASSES.sky!;
  if (t.includes("limited") || t.includes("stock")) return TAG_COLOR_CLASSES.red!;
  return TAG_COLOR_CLASSES.white!;
}

type ExtendedAccount = Account & { tagColor?: string | null };

export function AccountCard({ account }: { account: Account }) {
  const ext = account as ExtendedAccount;
  const tierKey = account.tier.toLowerCase();
  const tierStyle = TIER_STYLE[tierKey] ?? TIER_STYLE.common;
  const tierLabel = TIER_LABEL[tierKey] ?? account.tier;
  const tag = (account as Account & { tag?: string | null }).tag;

  const images: string[] = (() => {
    const urls = (account as Account & { imageUrls?: string[] }).imageUrls;
    if (urls && urls.length > 0) return urls;
    if (account.imageUrl) return [account.imageUrl];
    return [];
  })();

  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = images[imgIdx];
  const hasMultiple = images.length > 1;

  return (
    <div
      data-testid={`card-account-${account.id}`}
      className="shimmer-card bg-card border border-card-border rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative w-full aspect-[16/9] bg-[#060609] overflow-hidden group">
        {currentImg ? (
          <img src={currentImg} alt={account.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl font-black text-white/[0.04] tracking-tighter select-none">
              {tierLabel.toUpperCase()}
            </span>
          </div>
        )}

        {hasMultiple && (
          <>
            <button
              onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => setImgIdx((i) => (i + 1) % images.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/90 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${i === imgIdx ? "bg-white w-3" : "bg-white/40"}`}
                />
              ))}
            </div>
          </>
        )}

        {account.sold && (
          <div className="absolute inset-0 bg-black/75 flex items-center justify-center">
            <span className="text-white/50 font-bold tracking-widest text-sm uppercase">Sold Out</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-[15px] font-semibold leading-snug">{account.title}</h3>
          {account.memberSince && (
            <span className="text-white/25 text-[11px] font-mono shrink-0 mt-0.5">{account.memberSince}</span>
          )}
        </div>

        {account.description && (
          <p className="text-white/40 text-sm mb-3 leading-relaxed">{account.description}</p>
        )}

        {/* Discord badges */}
        {account.badges && account.badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {account.badges.map((badgeId: string) => {
              const meta = BADGE_META[badgeId];
              if (!meta) return null;
              return (
                <img
                  key={badgeId}
                  src={`${BADGE_BASE}${meta.file}`}
                  alt={meta.label}
                  title={meta.label}
                  className="w-5 h-5 object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              );
            })}
          </div>
        )}

        {/* Features */}
        {account.features.length > 0 && (
          <ul className="space-y-1.5 mb-4 flex-1">
            {account.features.map((f: string, i: number) => (
              <li key={i} className="flex items-center gap-2 text-xs text-white/50">
                <span className="text-white/25 text-base leading-none shrink-0">·</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tag with custom color */}
        {tag && (
          <div className="mb-4">
            <span className={`inline-flex items-center gap-1.5 border text-[11px] font-semibold px-2.5 py-1 rounded-lg ${getTagStyle(tag, ext.tagColor)}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              {tag}
            </span>
          </div>
        )}

        {/* Price + Buy */}
        <div className="mt-auto pt-4 border-t border-white/[0.05]">
          <p className="text-white/25 text-[10px] font-semibold tracking-widest uppercase mb-1">Starting from</p>
          <div className="flex items-center justify-between gap-3">
            <span className="text-2xl font-bold">${account.price.toLocaleString()}</span>
            <button
              disabled={account.sold}
              data-testid={`btn-buy-${account.id}`}
              className={`shrink-0 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                account.sold
                  ? "bg-white/5 text-white/20 cursor-not-allowed"
                  : "bg-white text-black shimmer-btn hover:bg-white/90"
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
