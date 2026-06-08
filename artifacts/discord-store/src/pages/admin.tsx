import { useState, useRef } from "react";
import { Layout } from "@/components/layout";
import {
  useListAccounts,
  useCreateAccount,
  useUpdateAccount,
  useDeleteAccount,
  getListAccountsQueryKey,
  getGetStatsQueryKey,
  Account,
  AccountInput,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, Edit2, Plus, X, ImagePlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BADGE_BASE = "https://raw.githubusercontent.com/Fmasterpro27/Discord-badges/main/assets/profile_badges/";

const ALL_BADGES = [
  { id: "discordnitro",        label: "Nitro",               file: "discordnitro.svg" },
  { id: "earlysupporter",      label: "Early Supporter",     file: "earlysupporter.png" },
  { id: "discordpartner",      label: "Partner",             file: "discordpartner.svg" },
  { id: "discordstaff",        label: "Staff",               file: "discordstaff.svg" },
  { id: "certifiedmod",        label: "Certified Mod",       file: "certifiedmod.svg" },
  { id: "discordmod",          label: "Moderator",           file: "discordmod.svg" },
  { id: "activedeveloper",     label: "Active Developer",    file: "activedeveloper.svg" },
  { id: "discordbotdev",       label: "Bot Developer",       file: "discordbotdev.svg" },
  { id: "discordbughunter1",   label: "Bug Hunter",          file: "discordbughunter1.svg" },
  { id: "discordbughunter2",   label: "Bug Hunter Gold",     file: "discordbughunter2.svg" },
  { id: "hypesquadevents",     label: "HypeSquad Events",    file: "hypesquadevents.svg" },
  { id: "hypesquadbalance",    label: "HypeSquad Balance",   file: "hypesquadbalance.svg" },
  { id: "hypesquadbravery",    label: "HypeSquad Bravery",   file: "hypesquadbravery.svg" },
  { id: "hypesquadbrilliance", label: "HypeSquad Brilliance",file: "hypesquadbrilliance.svg" },
  { id: "discordlootbox",      label: "Loot Box",            file: "discordlootbox.svg" },
  { id: "orb",                 label: "Orb",                 file: "orb.svg" },
  { id: "quest",               label: "Quest",               file: "quest.png" },
  { id: "username",            label: "Legacy Username",     file: "username.png" },
];

const TIERS = [
  { value: "common",              label: "Common" },
  { value: "rare",                label: "Rare" },
  { value: "og",                  label: "OG" },
  { value: "nitro",               label: "Nitro" },
  { value: "early_supporter",     label: "Early Supporter" },
  { value: "hype_squad_events",   label: "HypeSquad Events" },
  { value: "hype_squad_balance",  label: "HypeSquad Balance" },
  { value: "hype_squad_bravery",  label: "HypeSquad Bravery" },
  { value: "hype_squad_brilliance","label": "HypeSquad Brilliance" },
  { value: "bug_hunter",          label: "Bug Hunter" },
  { value: "bug_hunter_gold",     label: "Bug Hunter Gold" },
  { value: "partner",             label: "Partner" },
  { value: "staff",               label: "Discord Staff" },
  { value: "certified_mod",       label: "Certified Mod" },
  { value: "active_developer",    label: "Active Developer" },
  { value: "bot_developer",       label: "Bot Developer" },
  { value: "connections",         label: "Connections" },
];

const PRESET_TAGS = ["NEW!", "Most Viewed", "Hot Deal", "Today Only", "Limited Stock"];

const TAG_COLOR_OPTIONS = [
  { value: "white",  label: "White",  dot: "bg-white/60",     classes: "bg-white/[0.07] text-white/60 border-white/[0.12]" },
  { value: "green",  label: "Green",  dot: "bg-emerald-400",  classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  { value: "purple", label: "Purple", dot: "bg-purple-400",   classes: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
  { value: "orange", label: "Orange", dot: "bg-orange-400",   classes: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  { value: "red",    label: "Red",    dot: "bg-red-400",      classes: "bg-red-500/10 text-red-400 border-red-500/20" },
  { value: "sky",    label: "Blue",   dot: "bg-sky-400",      classes: "bg-sky-500/10 text-sky-400 border-sky-500/20" },
  { value: "amber",  label: "Yellow", dot: "bg-amber-400",    classes: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
  { value: "pink",   label: "Pink",   dot: "bg-pink-400",     classes: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
];

type FormState = AccountInput & { imageUrl?: string; badges?: string[]; tag?: string; tagColor?: string };

const INITIAL_FORM: FormState = {
  title: "",
  description: "",
  price: 0,
  tier: "common",
  features: [""],
  memberSince: "",
  imageUrl: "",
  badges: [],
  tag: "",
  tagColor: "",
};

export default function Admin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: accounts, isLoading } = useListAccounts(undefined, {
    query: { queryKey: getListAccountsQueryKey() }
  });

  const createMut = useCreateAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
        setFormState(INITIAL_FORM);
        setImagePreview("");
        toast({ title: "Listing created" });
      },
      onError: (err) => {
        console.error("Create error:", err);
        toast({ title: "Failed to create listing", variant: "destructive" });
      }
    }
  });

  const updateMut = useUpdateAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        setEditingId(null);
        setFormState(INITIAL_FORM);
        setImagePreview("");
        toast({ title: "Listing updated" });
      },
      onError: () => toast({ title: "Failed to update listing", variant: "destructive" })
    }
  });

  const deleteMut = useDeleteAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
        toast({ title: "Listing deleted" });
      }
    }
  });

  const handleImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      setImagePreview(dataUrl);
      setFormState((prev) => ({ ...prev, imageUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const toggleBadge = (badgeId: string) => {
    setFormState((prev) => {
      const current = prev.badges ?? [];
      const next = current.includes(badgeId)
        ? current.filter((b) => b !== badgeId)
        : [...current, badgeId];
      return { ...prev, badges: next };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedForm: FormState = {
      ...formState,
      features: formState.features.filter((f: string) => f.trim() !== ""),
    };
    if (editingId !== null) {
      updateMut.mutate({ id: editingId, data: cleanedForm });
    } else {
      createMut.mutate({ data: cleanedForm });
    }
  };

  const editAccount = (acc: Account) => {
    setEditingId(acc.id);
    const img = acc.imageUrl ?? "";
    setImagePreview(img);
    setFormState({
      title: acc.title,
      description: acc.description ?? "",
      price: acc.price,
      tier: acc.tier,
      features: acc.features.length ? acc.features : [""],
      memberSince: acc.memberSince ?? "",
      imageUrl: img,
      badges: (acc as Account & { badges?: string[] }).badges ?? [],
      tag: (acc as Account & { tag?: string | null }).tag ?? "",
      tagColor: (acc as Account & { tagColor?: string | null }).tagColor ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFeatureChange = (index: number, val: string) => {
    const newF = [...formState.features];
    newF[index] = val;
    setFormState({ ...formState, features: newF });
  };

  const addFeature = () =>
    setFormState({ ...formState, features: [...formState.features, ""] });

  const removeFeature = (index: number) => {
    const newF = formState.features.filter((_: string, i: number) => i !== index);
    if (newF.length === 0) newF.push("");
    setFormState({ ...formState, features: newF });
  };

  const toggleSold = (acc: Account) => {
    updateMut.mutate({ id: acc.id, data: { sold: !acc.sold } });
  };

  const selectedBadges = formState.badges ?? [];

  return (
    <Layout>
      <div className="container mx-auto px-6 py-16 max-w-6xl">
        <header className="mb-10">
          <p className="text-[#5865f2] text-xs font-bold tracking-widest uppercase mb-2">Secure Terminal</p>
          <h1 className="text-4xl font-bold tracking-tight">Admin Panel</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-[#0a0a0a] border border-white/[0.07] rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-semibold">
                  {editingId !== null ? "Edit Listing" : "New Listing"}
                </h2>
                {editingId !== null && (
                  <button
                    onClick={() => { setEditingId(null); setFormState(INITIAL_FORM); setImagePreview(""); }}
                    className="text-xs bg-white/[0.06] hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Image */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-2 tracking-wider uppercase">Card Image</label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-video bg-white/[0.02] border border-dashed border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-[#5865f2]/50 transition-colors flex items-center justify-center relative"
                  >
                    {imagePreview ? (
                      <>
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setImagePreview(""); setFormState((p) => ({ ...p, imageUrl: "" })); }}
                          className="absolute top-2 right-2 bg-black/80 hover:bg-black rounded-full p-1"
                        >
                          <X className="w-3 h-3 text-white" />
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-1.5 text-white/20">
                        <ImagePlus className="w-6 h-6" />
                        <span className="text-xs">Click to upload</span>
                      </div>
                    )}
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageFile(f); }} />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-1 tracking-wider uppercase">Title</label>
                  <input required type="text" data-testid="input-title"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-1 tracking-wider uppercase">
                    Description <span className="normal-case font-normal text-white/25">(emojis ok)</span>
                  </label>
                  <textarea data-testid="input-description"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors h-20 resize-none"
                    placeholder="Describe the account..."
                    value={formState.description}
                    onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  />
                </div>

                {/* Price + Tier */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-white/40 mb-1 tracking-wider uppercase">Price ($)</label>
                    <input required type="number" min="0" step="0.01" data-testid="input-price"
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                      value={formState.price}
                      onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-white/40 mb-1 tracking-wider uppercase">Tier</label>
                    <select data-testid="select-tier"
                      className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                      value={formState.tier}
                      onChange={(e) => setFormState({ ...formState, tier: e.target.value })}
                    >
                      {TIERS.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Year */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-1 tracking-wider uppercase">Est. Year</label>
                  <input type="text" placeholder="e.g. 2016"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                    value={formState.memberSince ?? ""}
                    onChange={(e) => setFormState({ ...formState, memberSince: e.target.value })}
                  />
                </div>

                {/* Discord Badges picker */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-2 tracking-wider uppercase">
                    Discord Badges <span className="normal-case font-normal text-white/25">({selectedBadges.length} selected)</span>
                  </label>
                  <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-3">
                    <div className="grid grid-cols-6 gap-2">
                      {ALL_BADGES.map((badge) => {
                        const isSelected = selectedBadges.includes(badge.id);
                        return (
                          <button
                            key={badge.id}
                            type="button"
                            title={badge.label}
                            onClick={() => toggleBadge(badge.id)}
                            className={`relative flex items-center justify-center w-full aspect-square rounded-lg transition-all ${
                              isSelected
                                ? "bg-[#5865f2]/20 ring-1 ring-[#5865f2]"
                                : "bg-white/[0.03] hover:bg-white/[0.07]"
                            }`}
                          >
                            <img
                              src={`${BADGE_BASE}${badge.file}`}
                              alt={badge.label}
                              className="w-6 h-6 object-contain"
                              onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0.2"; }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Tag */}
                <div>
                  <label className="block text-[11px] font-semibold text-white/40 mb-2 tracking-wider uppercase">
                    Promo Tag <span className="normal-case font-normal text-white/25">(optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {PRESET_TAGS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setFormState((p) => ({ ...p, tag: p.tag === t ? "" : t }))}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                          formState.tag === t
                            ? "bg-[#5865f2]/20 border-[#5865f2]/50 text-white"
                            : "bg-white/[0.03] border-white/[0.08] text-white/50 hover:text-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Or type a custom tag…"
                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-2.5 text-sm focus:border-white/30 outline-none transition-colors"
                    value={formState.tag ?? ""}
                    onChange={(e) => setFormState({ ...formState, tag: e.target.value })}
                  />

                  {/* Color swatches — only when tag is set */}
                  {formState.tag && (
                    <div className="mt-3">
                      <p className="text-[10px] font-semibold text-white/30 mb-2 tracking-wider uppercase">Tag Color</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        {TAG_COLOR_OPTIONS.map((c) => (
                          <button
                            key={c.value}
                            type="button"
                            title={c.label}
                            onClick={() => setFormState((p) => ({ ...p, tagColor: p.tagColor === c.value ? "" : c.value }))}
                            className={`w-6 h-6 rounded-full ${c.dot} transition-all duration-150 ${
                              formState.tagColor === c.value
                                ? "ring-2 ring-white/70 ring-offset-1 ring-offset-black scale-110"
                                : "opacity-50 hover:opacity-90 hover:scale-105"
                            }`}
                          />
                        ))}
                      </div>
                      {/* Live preview */}
                      {(formState.tagColor || formState.tag) && (
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-[10px] text-white/25 uppercase tracking-wider">Preview:</span>
                          <span className={`inline-flex items-center gap-1.5 border text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                            TAG_COLOR_OPTIONS.find((c) => c.value === formState.tagColor)?.classes ??
                            "bg-white/[0.07] text-white/60 border-white/[0.12]"
                          }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                            {formState.tag}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Features */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-[11px] font-semibold text-white/40 tracking-wider uppercase">Features</label>
                    <button type="button" onClick={addFeature}
                      className="flex items-center gap-1 text-xs text-[#5865f2] hover:text-[#7983f5] transition-colors">
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  <div className="space-y-2">
                    {formState.features.map((feat: string, i: number) => (
                      <div key={i} className="flex gap-2">
                        <input type="text"
                          className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-lg p-2.5 text-sm focus:border-[#5865f2] outline-none transition-colors"
                          placeholder={`Feature ${i + 1}`}
                          value={feat}
                          onChange={(e) => handleFeatureChange(i, e.target.value)}
                        />
                        <button type="button" onClick={() => removeFeature(i)}
                          className="bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] rounded-lg p-2.5 transition-colors">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit"
                  disabled={createMut.isPending || updateMut.isPending}
                  data-testid="btn-submit"
                  className="w-full bg-[#5865f2] hover:bg-[#4752c4] disabled:opacity-50 text-white font-semibold rounded-xl p-3.5 text-sm transition-colors mt-2"
                >
                  {createMut.isPending || updateMut.isPending
                    ? "Saving..."
                    : editingId !== null ? "Save Changes" : "Add Listing"}
                </button>
              </form>
            </div>
          </div>

          {/* Table */}
          <div className="lg:col-span-3">
            <div className="border border-white/[0.07] rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.03] border-b border-white/[0.07]">
                  <tr>
                    <th className="p-4 text-[11px] font-semibold text-white/35 tracking-wider">Account</th>
                    <th className="p-4 text-[11px] font-semibold text-white/35 tracking-wider">Price</th>
                    <th className="p-4 text-[11px] font-semibold text-white/35 tracking-wider">Status</th>
                    <th className="p-4 text-[11px] font-semibold text-white/35 tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {isLoading ? (
                    <tr><td colSpan={4} className="p-10 text-center text-white/20 text-sm">Loading...</td></tr>
                  ) : !accounts?.length ? (
                    <tr><td colSpan={4} className="p-10 text-center text-white/20 text-sm">No listings yet.</td></tr>
                  ) : (
                    accounts.map((acc) => (
                      <tr key={acc.id} data-testid={`row-account-${acc.id}`} className="hover:bg-white/[0.015] transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {acc.imageUrl && (
                              <img src={acc.imageUrl} alt={acc.title}
                                className="w-9 h-9 rounded-lg object-cover bg-white/5 shrink-0" />
                            )}
                            <div>
                              <div className="font-medium text-sm leading-snug">{acc.title}</div>
                              <div className="text-[11px] text-white/30 mt-0.5 uppercase tracking-wide">
                                {acc.tier}{acc.memberSince ? ` · ${acc.memberSince}` : ""}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-sm text-white/80">${acc.price}</td>
                        <td className="p-4">
                          <button onClick={() => toggleSold(acc)}
                            className={`text-xs px-3 py-1.5 font-medium rounded-full border transition-colors ${
                              acc.sold
                                ? "border-red-500/30 text-red-400/80 bg-red-500/[0.06]"
                                : "border-green-500/30 text-green-400/80 bg-green-500/[0.06]"
                            }`}>
                            {acc.sold ? "Sold" : "Active"}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => editAccount(acc)}
                              className="p-2 border border-white/[0.08] rounded-lg hover:bg-white hover:text-black hover:border-white transition-colors">
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => { if (confirm("Delete this listing?")) deleteMut.mutate({ id: acc.id }); }}
                              className="p-2 border border-white/[0.08] rounded-lg hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors text-white/35">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
