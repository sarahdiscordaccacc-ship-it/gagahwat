import { useEffect, useRef, useState } from "react";
import { Layout } from "@/components/layout";
import { AccountCard } from "@/components/account-card";
import { useListAccounts, useGetStats, useListSponsors } from "@workspace/api-client-react";
import { getListAccountsQueryKey, getGetStatsQueryKey, getListSponsorsQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap, Star } from "lucide-react";
import wumpusLogoImg from "@assets/a4a9d3fc-56f9-4d64-be54-9a428011e2a1_1780927457037.jpg";

function DiscordIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function useCountUp(target: number, duration = 1400) {
  const [val, setVal] = useState(0);
  const ref = useRef<boolean>(false);

  useEffect(() => {
    if (ref.current || target === 0) return;
    ref.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(tick);
      else setVal(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);

  return val;
}

export default function Home() {
  const { data: accounts, isLoading: accountsLoading } = useListAccounts(undefined, {
    query: { queryKey: getListAccountsQueryKey() }
  });

  const { data: stats } = useGetStats({
    query: { queryKey: getGetStatsQueryKey() }
  });

  const { data: sponsors } = useListSponsors({
    query: { queryKey: getListSponsorsQueryKey() }
  });
  const activeSponsor = sponsors?.find((s) => s.active);

  const soldCount = useCountUp(stats?.sold ?? 0);

  return (
    <Layout>

      {/* ──────────────── HERO ──────────────── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen pt-24 pb-20 px-6 text-center overflow-hidden">

        {/* Dot grid background */}
        <div className="absolute inset-0 hero-grid opacity-100 pointer-events-none" />

        {/* Top radial fade (black at edges) */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 40%, black 100%)"
          }}
        />

        {/* Subtle top center glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 70%)" }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2.5 bg-white/[0.05] border border-white/[0.1] rounded-full px-5 py-2 mb-8 text-[11px] font-semibold text-white/50 tracking-[0.08em] uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-white/40" />
            Verified Seller · Instant Delivery
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 text-[clamp(52px,10vw,96px)] font-black tracking-[-0.04em] leading-[1] text-white mb-5">
            WumpStore
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up delay-200 text-[15px] text-white/35 max-w-[380px] leading-relaxed mb-9">
            Premium Discord accounts — aged, verified, and
            ready to transfer. Find exactly what you need.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-up delay-300 flex items-center gap-3 justify-center flex-wrap mb-14">
            <Link
              href="/shop"
              className="btn-shimmer inline-flex items-center gap-2 bg-white text-black font-bold px-7 py-3 rounded-xl text-[13px] hover:bg-white/90 transition-colors duration-200"
            >
              Browse Accounts
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://discord.gg/WumpusStore"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/[0.12] text-white/40 font-semibold px-7 py-3 rounded-xl text-[13px] hover:border-white/25 hover:text-white/70 transition-all duration-200"
            >
              <DiscordIcon />
              Join Discord
            </a>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up delay-400 flex items-center gap-8 sm:gap-12 flex-wrap justify-center">
            {[
              { value: `${stats?.rating ?? "4.9"}`, label: "Rating", icon: <Star className="w-3.5 h-3.5" /> },
              { value: stats?.sold ? `${soldCount}+` : "100+", label: "Accounts Sold", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
              { value: "2k+", label: "Customers", icon: <Zap className="w-3.5 h-3.5" /> },
            ].map(({ value, label, icon }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1.5 text-white/20 mb-1">{icon}</div>
                <span className="text-2xl font-black text-white tracking-tight">{value}</span>
                <span className="text-[10px] font-semibold text-white/25 tracking-[0.1em] uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── PARTNER SPOTLIGHT ──────────────── */}
      {activeSponsor && (
        <div className="px-6 pb-4">
          <div className="container mx-auto max-w-5xl">
            <a
              href={activeSponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] pl-5 pr-5 py-3.5 hover:bg-white/[0.04] transition-all duration-200 relative overflow-hidden"
            >
              <div className="absolute left-0 top-3 bottom-3 w-[2px] bg-gradient-to-b from-white/40 to-white/10 rounded-full" />
              <div className="flex-1 min-w-0 pl-2">
                <span className="text-[13px] font-bold text-white group-hover:text-white/90 mr-2">{activeSponsor.name}</span>
                <span className="text-white/30 text-[12px]">{activeSponsor.tagline}</span>
              </div>
              <div className="shrink-0 flex items-center gap-1 text-white/20 text-[11px] font-medium group-hover:text-white/50 transition-colors">
                Visit <ArrowUpRight className="w-3 h-3" />
              </div>
            </a>
          </div>
        </div>
      )}

      {/* ──────────────── FEATURES / WHY US ──────────────── */}
      <section className="px-6 py-16">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: <ShieldCheck className="w-5 h-5" />,
                title: "Verified Accounts",
                desc: "Every account is manually checked before listing. No bans, no flags.",
              },
              {
                icon: <Zap className="w-5 h-5" />,
                title: "Instant Delivery",
                desc: "Once payment is confirmed, you get the credentials within minutes.",
              },
              {
                icon: <Star className="w-5 h-5" />,
                title: "Trusted Reputation",
                desc: "4.9 stars across 2k+ satisfied customers. Your trust is everything.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#080808] border border-[#1a1a1a] rounded-2xl p-6 hover:border-white/[0.1] transition-colors duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-white/[0.05] flex items-center justify-center text-white/40 mb-4">
                  {icon}
                </div>
                <h3 className="text-[14px] font-semibold text-white mb-1.5">{title}</h3>
                <p className="text-[12px] text-white/35 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── FEATURED LISTINGS ──────────────── */}
      <section id="drops" className="px-6 pb-20">
        <div className="container mx-auto max-w-5xl">

          {/* Section header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[10px] font-bold text-white/20 tracking-[0.15em] uppercase mb-2">Fresh inventory</p>
              <h2 className="text-[26px] font-black tracking-tight text-white">Latest Drops</h2>
              <p className="text-[13px] text-white/30 mt-1">Price you see is the price you pay. No hidden fees.</p>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-1.5 text-[12px] text-white/25 hover:text-white/60 transition-colors duration-200"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {accountsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[420px] w-full rounded-[20px]" style={{ background: "#0a0a0a" }} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {accounts?.slice(0, 3).map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}

          <div className="mt-6 md:hidden">
            <Link
              href="/shop"
              className="flex items-center justify-center gap-2 w-full border border-white/[0.08] rounded-xl py-3 text-[13px] text-white/35 hover:text-white/60 hover:border-white/[0.14] transition-all duration-200"
            >
              View All Accounts <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────────── COMMUNITY ──────────────── */}
      <section className="px-6 pb-20">
        <div className="container mx-auto max-w-5xl">
          <div className="relative overflow-hidden bg-[#080808] border border-[#1c1c1c] rounded-3xl px-8 py-10 flex flex-col sm:flex-row items-center gap-8">

            {/* Subtle bg glow */}
            <div className="absolute right-0 top-0 w-72 h-72 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 100% 0%, rgba(88,101,242,0.06) 0%, transparent 70%)" }}
            />

            <div className="flex-1 text-center sm:text-left relative z-10">
              <div className="flex items-center gap-2 justify-center sm:justify-start mb-3">
                <img src={wumpusLogoImg} alt="" className="w-6 h-6 rounded-full opacity-60" />
                <span className="text-[10px] font-bold text-white/25 tracking-[0.12em] uppercase">WumpStore Community</span>
              </div>
              <h3 className="text-[22px] font-black text-white tracking-tight mb-2">Join our community</h3>
              <p className="text-[13px] text-white/35 max-w-sm">
                Get notified on new drops, price drops, and exclusive deals first.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 relative z-10 shrink-0">
              <a
                href="https://discord.gg/WumpusStore"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white font-semibold px-6 py-3 rounded-xl text-[13px] transition-colors duration-200"
              >
                <DiscordIcon />
                Discord
              </a>
              <a
                href="https://t.me/WumpusStore"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer flex items-center gap-2 bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.08] text-white/60 hover:text-white font-semibold px-6 py-3 rounded-xl text-[13px] transition-all duration-200"
              >
                <TelegramIcon />
                Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
