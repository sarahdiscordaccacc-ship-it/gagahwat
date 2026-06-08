import { useState } from "react";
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
import { Trash2, Edit2, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const INITIAL_FORM: AccountInput = {
  title: "",
  description: "",
  price: 0,
  tier: "common",
  features: [""],
  memberSince: ""
};

export default function Admin() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formState, setFormState] = useState<AccountInput>(INITIAL_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data: accounts, isLoading } = useListAccounts(undefined, {
    query: { queryKey: getListAccountsQueryKey() }
  });

  const createMut = useCreateAccount({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAccountsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
        setFormState(INITIAL_FORM);
        toast({ title: "Account created successfully" });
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
        toast({ title: "Account updated successfully" });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedForm = {
      ...formState,
      features: formState.features.filter(f => f.trim() !== "")
    };

    if (editingId) {
      updateMut.mutate({ id: editingId, data: cleanedForm });
    } else {
      createMut.mutate({ data: cleanedForm });
    }
  };

  const editAccount = (acc: Account) => {
    setEditingId(acc.id);
    setFormState({
      title: acc.title,
      description: acc.description || "",
      price: acc.price,
      tier: acc.tier,
      features: acc.features.length ? acc.features : [""],
      memberSince: acc.memberSince || ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeatureChange = (index: number, val: string) => {
    const newF = [...formState.features];
    newF[index] = val;
    setFormState({ ...formState, features: newF });
  };
  
  const addFeature = () => {
    setFormState({ ...formState, features: [...formState.features, ""] });
  };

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
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter mb-2">SYSTEM.ADMIN</h1>
          <p className="text-white/40 font-mono text-sm">SECURE TERMINAL ACTIVE</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-[#0a0a0a] border border-white/10 p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 flex items-center justify-between">
                {editingId ? "EDIT RECORD" : "NEW RECORD"}
                {editingId && (
                  <button 
                    onClick={() => { setEditingId(null); setFormState(INITIAL_FORM); }}
                    className="text-xs bg-white/10 px-2 py-1 hover:bg-white/20"
                  >
                    CANCEL
                  </button>
                )}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/50 mb-1">TITLE</label>
                  <input 
                    required
                    type="text"
                    className="w-full bg-black border border-white/10 p-3 text-sm focus:border-white outline-none transition-colors"
                    value={formState.title}
                    onChange={e => setFormState({...formState, title: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/50 mb-1">DESCRIPTION</label>
                  <textarea 
                    className="w-full bg-black border border-white/10 p-3 text-sm focus:border-white outline-none transition-colors h-24 resize-none"
                    value={formState.description}
                    onChange={e => setFormState({...formState, description: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-white/50 mb-1">PRICE ($)</label>
                    <input 
                      required
                      type="number"
                      min="0"
                      className="w-full bg-black border border-white/10 p-3 text-sm focus:border-white outline-none transition-colors"
                      value={formState.price}
                      onChange={e => setFormState({...formState, price: Number(e.target.value)})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-widest text-white/50 mb-1">TIER</label>
                    <select 
                      className="w-full bg-black border border-white/10 p-3 text-sm focus:border-white outline-none transition-colors"
                      value={formState.tier}
                      onChange={e => setFormState({...formState, tier: e.target.value})}
                    >
                      <option value="common">COMMON</option>
                      <option value="rare">RARE</option>
                      <option value="og">OG</option>
                      <option value="nitro">NITRO</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/50 mb-1">EST. YEAR</label>
                  <input 
                    type="text"
                    placeholder="e.g. 2016"
                    className="w-full bg-black border border-white/10 p-3 text-sm focus:border-white outline-none transition-colors"
                    value={formState.memberSince || ""}
                    onChange={e => setFormState({...formState, memberSince: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-widest text-white/50 mb-2 flex justify-between items-center">
                    FEATURES
                    <button type="button" onClick={addFeature} className="text-white hover:text-white/70">
                      <Plus className="w-4 h-4" />
                    </button>
                  </label>
                  <div className="space-y-2">
                    {formState.features.map((feat, i) => (
                      <div key={i} className="flex gap-2">
                        <input 
                          type="text"
                          className="flex-1 bg-black border border-white/10 p-2 text-sm focus:border-white outline-none transition-colors"
                          value={feat}
                          onChange={e => handleFeatureChange(i, e.target.value)}
                        />
                        <button 
                          type="button" 
                          onClick={() => removeFeature(i)}
                          className="bg-white/5 hover:bg-white/10 border border-white/10 p-2"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={createMut.isPending || updateMut.isPending}
                  className="w-full bg-white text-black font-black uppercase tracking-widest p-4 text-sm hover:bg-[#eee] transition-colors mt-8"
                >
                  {createMut.isPending || updateMut.isPending ? "PROCESSING..." : editingId ? "SAVE CHANGES" : "ADD TO DATABASE"}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="border border-white/10 overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] border-b border-white/10">
                  <tr>
                    <th className="p-4 font-bold text-white/50 tracking-widest text-xs">ID</th>
                    <th className="p-4 font-bold text-white/50 tracking-widest text-xs">ACCOUNT</th>
                    <th className="p-4 font-bold text-white/50 tracking-widest text-xs">PRICE</th>
                    <th className="p-4 font-bold text-white/50 tracking-widest text-xs">STATUS</th>
                    <th className="p-4 font-bold text-white/50 tracking-widest text-xs text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {isLoading ? (
                    <tr><td colSpan={5} className="p-8 text-center text-white/30">Loading database...</td></tr>
                  ) : accounts?.length === 0 ? (
                    <tr><td colSpan={5} className="p-8 text-center text-white/30">No records found.</td></tr>
                  ) : (
                    accounts?.map(acc => (
                      <tr key={acc.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 font-mono text-white/40">#{acc.id}</td>
                        <td className="p-4">
                          <div className="font-bold">{acc.title}</div>
                          <div className="text-xs text-white/40 uppercase mt-1">{acc.tier} • {acc.memberSince || 'N/A'}</div>
                        </td>
                        <td className="p-4 font-mono">${acc.price}</td>
                        <td className="p-4">
                          <button 
                            onClick={() => toggleSold(acc)}
                            className={`text-xs px-2 py-1 font-bold tracking-widest uppercase border ${acc.sold ? 'border-red-500/50 text-red-500' : 'border-green-500/50 text-green-500'}`}
                          >
                            {acc.sold ? 'SOLD' : 'ACTIVE'}
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => editAccount(acc)}
                              className="p-2 border border-white/10 hover:bg-white hover:text-black transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if(confirm('Permanently delete this record?')) deleteMut.mutate({id: acc.id})
                              }}
                              className="p-2 border border-white/10 hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors text-white/50"
                            >
                              <Trash2 className="w-4 h-4" />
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
