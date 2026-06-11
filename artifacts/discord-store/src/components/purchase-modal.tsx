import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { Account } from "@workspace/api-client-react";
import { useEffect } from "react";

function DiscordIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

interface Props {
  account: Account;
  onClose: () => void;
}

export function PurchaseModal({ account, onClose }: Props) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />

      {/* Panel */}
      <div
        className="modal-panel relative z-10 w-full max-w-sm bg-[#0e0e0e] border border-white/[0.1] rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header strip */}
        {(account as Account & { imageUrl?: string | null }).imageUrl && (
          <div className="relative w-full h-24 overflow-hidden">
            <img
              src={(account as Account & { imageUrl?: string | null }).imageUrl!}
              alt=""
              className="w-full h-full object-cover opacity-30 blur-sm scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0e0e0e]" />
          </div>
        )}

        <div className="p-7">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-7 h-7 flex items-center justify-center rounded-full bg-white/[0.06] text-white/40 hover:text-white/80 hover:bg-white/[0.1] transition-all duration-200"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          {/* Info */}
          <p className="text-[10px] font-semibold text-white/30 tracking-[0.12em] uppercase mb-1.5">Purchase</p>
          <h3 className="text-[19px] font-bold text-white leading-tight mb-0.5">{account.title}</h3>
          <p className="text-2xl font-black text-white mb-5">
            ${account.price.toLocaleString()}
            <span className="text-sm font-normal text-white/30 ml-1.5">USD</span>
          </p>

          <p className="text-[13px] text-white/40 leading-relaxed mb-6">
            Contact us on Discord or Telegram to complete your purchase. Please mention the listing name below.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-5">
            <a
              href="https://discord.gg/WumpusStore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer flex items-center justify-center gap-2.5 bg-[#5865f2] hover:bg-[#4752c4] text-white font-semibold py-3.5 rounded-xl text-[13px] transition-colors duration-200"
            >
              <DiscordIcon />
              Contact on Discord
            </a>
            <a
              href="https://t.me/WumpusStore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer flex items-center justify-center gap-2.5 bg-white/[0.05] hover:bg-white/[0.08] text-[#38bdf8] border border-[#38bdf8]/20 font-semibold py-3.5 rounded-xl text-[13px] transition-colors duration-200"
            >
              <TelegramIcon />
              Contact on Telegram
            </a>
          </div>

          {/* Mention note */}
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3">
            <p className="text-[11px] text-white/25 mb-0.5">Mention this listing:</p>
            <p className="text-[12px] text-white/60 font-medium">"{account.title}"</p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
