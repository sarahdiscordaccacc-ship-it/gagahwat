import { useState } from "react";
import { Account } from "@workspace/api-client-react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { PurchaseModal } from "./purchase-modal";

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

const TIER_LABEL: Record<string, string> = {
  og: "OG", rare: "Rare", nitro: "Nitro", early_supporter: "Early Supporter",
  hype_squad_events: "HypeSquad Events", hype_squad_balance: "HypeSquad Balance",
  hype_squad_bravery: "HypeSquad Bravery", hype_squad_brilliance: "HypeSquad Brilliance",
  bug_hunter: "Bug Hunter", bug_hunter_gold: "Bug Hunter Gold", partner: "Partner",
  staff: "Discord Staff", certified_mod: "Certified Mod", active_developer: "Active Dev",
  bot_developer: "Bot Developer", connections: "Connections", common: "Common",
};

export const TAG_COLOR_CLASSES: Record<string, string> = {
  white:  "tag-white",
  green:  "tag-green",
  purple: "tag-purple",
  orange: "tag-orange",
  red:    "tag-red",
  sky:    "tag-sky",
  amber:  "tag-amber",
  pink:   "tag-pink",
  blue:   "tag-sky",
};

function getTagClass(tag: string, tagColor?: string | null): string {
  if (tagColor && TAG_COLOR_CLASSES[tagColor]) return TAG_COLOR_CLASSES[tagColor]!;
  const t = tag.toLowerCase();
  if (t.includes("new")) return "tag-green";
  if (t.includes("most") || t.includes("viewed")) return "tag-purple";
  if (t.includes("hot") || t.includes("deal")) return "tag-orange";
  if (t.includes("today") || t.includes("only")) return "tag-sky";
  if (t.includes("limited") || t.includes("stock")) return "tag-red";
  return "tag-white";
}

type ExtAccount = Account & { tag?: string | null; tagColor?: string | null; imageUrls?: string[] };

export function AccountCard({ account }: { account: Account }) {
  const ext = account as ExtAccount;
  const tag = ext.tag;
  const tierKey = account.tier.toLowerCase();
  const tierLabel = TIER_LABEL[tierKey] ?? account.tier;

  const images: string[] = (() => {
    if (ext.imageUrls && ext.imageUrls.length > 0) return ext.imageUrls;
    if (account.imageUrl) return [account.imageUrl];
    return [];
  })();

  const [imgIdx, setImgIdx] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const hasMultiple = images.length > 1;

  return (
    <>
      <div className="store-card flex flex-col h-full" data-testid={`card-account-${account.id}`}>

        {/* ── Image ── */}
        <div className="relative w-full aspect-[16/9] bg-[#0a0a0a] overflow-hidden group">
          {images[imgIdx] ? (
            <img src={images[imgIdx]!} alt={account.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-4xl font-black text-white/[0.03] tracking-tighter select-none uppercase">
                {tierLabel}
              </span>
            </div>
          )}

          {/* Tier badge */}
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-bold tracking-wider uppercase bg-black/70 backdrop-blur-sm text-white/60 border border-white/[0.12] px-2.5 py-1 rounded-md">
              {tierLabel}
            </span>
          </div>

          {/* Sold overlay */}
          {account.sold && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
              <span className="text-white/40 font-bold tracking-[0.2em] text-xs uppercase">Sold Out</span>
            </div>
          )}

          {/* Multi-image nav */}
          {hasMultiple && !account.sold && (
            <>
              <button
                onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/90"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/90"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIdx(i)}
                    className={`h-1 rounded-full transition-all duration-200 ${i === imgIdx ? "bg-white w-4" : "bg-white/35 w-1.5"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── Body ── */}
        <div className="flex flex-col flex-1 p-5">

          {/* Title row */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <h3 className="text-[14px] font-semibold text-white leading-snug line-clamp-2 flex-1">
              {account.title}
            </h3>
            {account.memberSince && (
              <span className="text-[10px] font-mono text-white/20 shrink-0 mt-0.5">{account.memberSince}</span>
            )}
          </div>

          {/* Description */}
          {account.description && (
            <p className="text-[12px] text-white/35 leading-relaxed mb-3 line-clamp-2">{account.description}</p>
          )}

          {/* Badges */}
          {account.badges && account.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {account.badges.map((id: string) => {
                const meta = BADGE_META[id];
                if (!meta) return null;
                return (
                  <img
                    key={id}
                    src={`${BADGE_BASE}${meta.file}`}
                    alt={meta.label}
                    title={meta.label}
                    className="w-[18px] h-[18px] object-contain"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                );
              })}
            </div>
          )}

          {/* Features */}
          {account.features.length > 0 && (
            <ul className="space-y-1 mb-3.5 flex-1">
              {account.features.slice(0, 4).map((f: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-[12px] text-white/40">
                  <span className="w-1 h-1 rounded-full bg-white/20 shrink-0" />
                  {f}
                </li>
              ))}
              {account.features.length > 4 && (
                <li className="text-[11px] text-white/20">+{account.features.length - 4} more</li>
              )}
            </ul>
          )}

          {/* Tag */}
          {tag && (
            <div className="mb-4">
              <span className={`inline-flex items-center gap-1.5 border text-[10px] font-bold tracking-wide px-2.5 py-1 rounded-md uppercase ${getTagClass(tag, ext.tagColor)}`}>
                <span className="w-1 h-1 rounded-full bg-current" />
                {tag}
              </span>
            </div>
          )}

          {/* Price + CTA */}
          <div className="mt-auto pt-4 border-t border-white/[0.05] flex items-center justify-between gap-3">
            <div>
              <p className="text-[9px] text-white/20 font-semibold tracking-[0.1em] uppercase mb-0.5">Price</p>
              <p className="text-[20px] font-black text-white leading-none">
                ${account.price.toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => !account.sold && setShowModal(true)}
              disabled={account.sold}
              data-testid={`btn-buy-${account.id}`}
              className={`btn-shimmer flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-semibold transition-all duration-200 ${
                account.sold
                  ? "bg-white/[0.04] text-white/20 cursor-not-allowed"
                  : "bg-white text-black hover:bg-white/90"
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              {account.sold ? "Sold" : "Purchase"}
            </button>
          </div>
        </div>
      </div>

      {showModal && <PurchaseModal account={account} onClose={() => setShowModal(false)} />}
    </>
  );
}
