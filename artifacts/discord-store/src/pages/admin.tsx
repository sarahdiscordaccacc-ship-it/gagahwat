import { useState, useRef } from "react";
import { Layout } from "@/components/layout";
import {
  useListAccounts,
  useCreateAccount,
  useUpdateAccount,
  useDeleteAccount,
  getListAccountsQueryKey,
  getGetStatsQueryKey
} from "@workspace/api-client-react";
import { AccountInput, Account } from "@workspace/api-client-react/src/generated/api.schemas";
import { useQueryClient } from "@tanstack/react-query";
import { Trash2, Edit2, Plus, X, ImagePlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_FORM: AccountInput & { imageUrl?: string } = {
  title: "",
  description: "",
  price: 0,
  tier: "common",
  features: [""],
  memberSince: "",
  imageUrl: ""
};

export default function Admin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formState, setFormState] = useState<AccountInput & { imageUrl?: string }>(INITIAL_FORM);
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
        toast({ title: "Account created" });
      },
      onError: () => toast({ title: "Failed to create account", variant: "destructive" })
    }
  });

  const updateMut = useUpdateAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        setEditingId(null);
        setFormState(INITIAL_FORM);
        setImagePreview("");
        toast({ title: "Account updated" });
      },
      onError: () => toast({ title: "Failed to update account", variant: "destructive" })
    }
  });

  const deleteMut = useDeleteAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
        toast({ title: "Account deleted" });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedForm = {
      ...formState,
      features: formState.features.filter((f) => f.trim() !== "")
    };

    if (editingId) {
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
      description: acc.description || "",
      price: acc.price,
      tier: acc.tier,
      features: acc.features.length ? acc.features : [""],
      memberSince: acc.memberSince || "",
      imageUrl: img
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
    const newF = formState.features.filter((_, i) => i !== index);
    if (newF.length === 0) newF.push("");
    setFormState({ ...formState, features: newF });
  };

  const toggleSold = (acc: Account) => {
    updateMut.mutate({ id: acc.id, data: { sold: !acc.sold } });
  };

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
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-bold">
                  {editingId ? "Edit Listing" : "New Listing"}
                </h2>
                {editingId && (
                  <button
                    onClick={() => { setEditingId(null); setFormState(INITIAL_FORM); setImagePreview(""); }}
                    className="text-xs bg-white/8 hover:bg-white/12 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Image upload */}
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-2 tracking-wide uppercase">
                    Card Image
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-video bg-white/[0.03] border border-dashed border-white/15 rounded-xl overflow-hidden cursor-pointer hover:border-[#5865f2]/60 transition-colors flex items-center justify-center relative"
                  >
                    {imagePreview ? (
                      <>
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setImagePreview(""); setFormState((p) => ({ ...p, imageUrl: "" })); }}
                          className="absolute top-2 right-2 bg-black/70 hover:bg-black rounded-full p-1"
                        >
                          <X className="w-3.5 h-3.5 text-white" />
                        </button>
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-white/30">
                        <ImagePlus className="w-7 h-7" />
                        <span className="text-xs">Click to upload image</span>
                      </div>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageFile(file);
                    }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1 tracking-wide uppercase">Title</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    data-testid="input-title"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1 tracking-wide uppercase">
                    Description <span className="normal-case font-normal text-white/30">(emojis supported)</span>
                  </label>
                  <textarea
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors h-24 resize-none"
                    placeholder="e.g. 🔥 Ultra rare OG account with early badges..."
                    value={formState.description}
                    onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                    data-testid="input-description"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-1 tracking-wide uppercase">Price ($)</label>
                    <input
                      required
                      type="number"
                      min="0"
                      step="0.01"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                      value={formState.price}
                      onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })}
                      data-testid="input-price"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-1 tracking-wide uppercase">Tier</label>
                    <select
                      className="w-full bg-white/[0.04] border border-white/10 rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                      value={formState.tier}
                      onChange={(e) => setFormState({ ...formState, tier: e.target.value })}
                      data-testid="select-tier"
                    >
                      <option value="common">Common</option>
                      <option value="rare">Rare</option>
                      <option value="og">OG</option>
                      <option value="nitro">Nitro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1 tracking-wide uppercase">Est. Year</label>
                  <input
                    type="text"
                    placeholder="e.g. 2016"
                    className="w-full bg-white/[0.04] border border-white/10 rounded-lg p-3 text-sm focus:border-[#5865f2] outline-none transition-colors"
                    value={formState.memberSince || ""}
                    onChange={(e) => setFormState({ ...formState, memberSince: e.target.value })}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-semibold text-white/50 tracking-wide uppercase">Features</label>
                    <button
                      type="button"
                      onClick={addFeature}
                      className="flex items-center gap-1 text-xs text-[#5865f2] hover:text-[#7983f5] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                  <div className="space-y-2">
                    {formState.features.map((feat, i) => (
                      <div key={i} className="flex gap-2">
                        <input
                          type="text"
                          className="flex-1 bg-white/[0.04] border border-white/10 rounded-lg p-2.5 text-sm focus:border-[#5865f2] outline-none transition-colors"
                          placeholder={`Feature ${i + 1}`}
                          value={feat}
                          onChange={(e) => handleFeatureChange(i, e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => removeFeature(i)}
                          className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2.5"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={createMut.isPending || updateMut.isPending}
                  data-testid="btn-submit"
                  className="w-full bg-[#5865f2] hover:bg-[#4752c4] text-white font-semibold rounded-xl p-3.5 text-sm transition-colors mt-2 disabled:opacity-50"
                >
                  {createMut.isPending || updateMut.isPending
                    ? "Saving..."
                    : editingId
                    ? "Save Changes"
                    : "Add Listing"}
                </button>
              </form>
            </div>
          </div>

          {/* Listings table */}
          <div className="lg:col-span-3">
            <div className="border border-white/10 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/[0.03] border-b border-white/10">
                  <tr>
                    <th className="p-4 font-semibold text-white/40 text-xs tracking-wide">Account</th>
                    <th className="p-4 font-semibold text-white/40 text-xs tracking-wide">Price</th>
                    <th className="p-4 font-semibold text-white/40 text-xs tracking-wide">Status</th>
                    <th className="p-4 font-semibold text-white/40 text-xs tracking-wide text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {isLoading ? (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-white/25 text-sm">
                        Loading...
                      </td>
                    </tr>
                  ) : accounts?.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-10 text-center text-white/25 text-sm">
                        No listings yet. Add one above.
                      </td>
                    </tr>
                  ) : (
                    accounts?.map((acc) => (
                      <tr key={acc.id} data-testid={`row-account-${acc.id}`} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {acc.imageUrl && (
                              <img
                                src={acc.imageUrl}
                                alt={acc.title}
                                className="w-10 h-10 rounded-lg object-cover bg-white/5 shrink-0"
                              />
                            )}
                            <div>
                              <div className="font-medium text-sm leading-snug">{acc.title}</div>
                              <div className="text-xs text-white/35 mt-0.5 uppercase tracking-wide">
                                {acc.tier} {acc.memberSince ? `· ${acc.memberSince}` : ""}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-sm">${acc.price}</td>
                        <td className="p-4">
                          <button
                            onClick={() => toggleSold(acc)}
                            className={`text-xs px-3 py-1.5 font-semibold rounded-full border transition-colors ${
                              acc.sold
                                ? "border-red-500/40 text-red-400 bg-red-500/5"
                                : "border-green-500/40 text-green-400 bg-green-500/5"
                            }`}
                          >
                            {acc.sold ? "Sold" : "Active"}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => editAccount(acc)}
                              className="p-2 border border-white/10 rounded-lg hover:bg-white hover:text-black hover:border-white transition-colors"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm("Permanently delete this listing?"))
                                  deleteMut.mutate({ id: acc.id });
                              }}
                              className="p-2 border border-white/10 rounded-lg hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors text-white/40"
                            >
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
