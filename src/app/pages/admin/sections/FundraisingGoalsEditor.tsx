import { useEffect, useState } from "react";
import { Target, Plus, Trash2, Save, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { useFirestoreData } from "../../../../lib/useFirestore";
import { logAdminActivity } from "../../../../lib/activityLogger";
import {
  FundraisingGoal,
  FUNDRAISING_GOALS_KEY,
  getInitialFundraisingGoals,
  formatBDT,
} from "../../../../lib/fundraisingGoals";
import { ImageUploadField } from "../../../components/ui/ImageUploadField";

const inputCls = "w-full px-3.5 py-2.5 rounded-xl bg-[#F6FBF8] border border-gray-200 text-sm focus:outline-none focus:border-[#4CAF50]";

function blankGoal(): FundraisingGoal {
  return {
    id: `goal-${Date.now()}`,
    active: true,
    badge: "New Campaign",
    title: "New Fundraising Goal",
    description: "",
    iconName: "Heart",
    color: "#0B5D3F",
    raised: 0,
    target: 100000,
    unitCost: 1000,
    unitLabel: "people",
  };
}

export function FundraisingGoalsEditor() {
  const [stored, setStored] = useFirestoreData<FundraisingGoal[]>(FUNDRAISING_GOALS_KEY, getInitialFundraisingGoals());
  const [goals, setGoals] = useState<FundraisingGoal[]>(stored);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { setGoals(stored); }, [stored]);

  const update = (id: string, patch: Partial<FundraisingGoal>) =>
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...patch } : g)));

  const save = async () => {
    setSaving(true);
    const clean = goals.map((g) => ({
      ...g,
      raised: Math.max(0, Number(g.raised) || 0),
      target: Math.max(1, Number(g.target) || 1),
      unitCost: Math.max(1, Number(g.unitCost) || 1),
    }));
    await setStored(clean);
    await logAdminActivity("Updated Fundraising Goals", "Donations", `Saved ${clean.length} fundraising goal(s).`, "success");
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B5D3F]/10 flex items-center justify-center">
            <Target size={18} className="text-[#0B5D3F]" />
          </div>
          <div>
            <h4 className="font-black text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Fundraising Goals</h4>
            <p className="text-xs text-gray-400">Shown at the top of the Donate page with live progress. Update "Raised" as money comes in.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGoals((p) => [...p, blankGoal()])}
            className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0B5D3F] border border-[#0B5D3F]/20 bg-white px-3.5 py-2 rounded-xl hover:bg-[#F6FBF8] font-semibold"
          >
            <Plus size={14} /> Add Goal
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-1.5 text-xs sm:text-sm text-white bg-[#0B5D3F] px-4 py-2 rounded-xl hover:bg-[#0a5237] font-semibold disabled:opacity-60"
          >
            {saved ? <CheckCircle2 size={14} /> : <Save size={14} />} {saving ? "Saving..." : saved ? "Saved" : "Save Goals"}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {goals.map((g) => {
          const pct = Math.min(100, ((Number(g.raised) || 0) / Math.max(1, Number(g.target) || 1)) * 100);
          return (
            <div key={g.id} className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 ${g.active ? "border-gray-200" : "border-dashed border-gray-300 opacity-70"}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: g.color }} />
                  <span className="font-bold text-gray-900 text-sm truncate">{g.title || "Untitled goal"}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => update(g.id, { active: !g.active })} title={g.active ? "Hide from Donate page" : "Show on Donate page"} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
                    {g.active ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>
                  <button onClick={() => setGoals((p) => p.filter((x) => x.id !== g.id))} title="Delete goal" className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div>
                <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: g.color }} />
                </div>
                <div className="text-[11px] text-gray-500 mt-1">
                  ৳{formatBDT(Number(g.raised) || 0)} of ৳{formatBDT(Number(g.target) || 0)} · {pct.toFixed(1)}% · {formatBDT(Math.floor((Number(g.target) || 0) / Math.max(1, Number(g.unitCost) || 1)))} {g.unitLabel} total
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="col-span-2 text-xs font-semibold text-gray-600">Title
                  <input className={inputCls} value={g.title} onChange={(e) => update(g.id, { title: e.target.value })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Tag
                  <input className={inputCls} value={g.badge} onChange={(e) => update(g.id, { badge: e.target.value })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Icon (lucide name)
                  <input className={inputCls} value={g.iconName} onChange={(e) => update(g.id, { iconName: e.target.value })} placeholder="TreePine, Snowflake, Heart…" />
                </label>
                <label className="col-span-2 text-xs font-semibold text-gray-600">Description
                  <textarea rows={2} className={inputCls} value={g.description} onChange={(e) => update(g.id, { description: e.target.value })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Raised (৳)
                  <input type="number" min={0} className={inputCls} value={g.raised} onChange={(e) => update(g.id, { raised: Number(e.target.value) })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Target (৳)
                  <input type="number" min={1} className={inputCls} value={g.target} onChange={(e) => update(g.id, { target: Number(e.target.value) })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Cost per unit (৳)
                  <input type="number" min={1} className={inputCls} value={g.unitCost} onChange={(e) => update(g.id, { unitCost: Number(e.target.value) })} />
                </label>
                <label className="text-xs font-semibold text-gray-600">Unit name (plural)
                  <input className={inputCls} value={g.unitLabel} onChange={(e) => update(g.id, { unitLabel: e.target.value })} placeholder="trees, families…" />
                </label>
                <label className="text-xs font-semibold text-gray-600">Accent colour
                  <div className="flex items-center gap-2">
                    <input type="color" value={g.color} onChange={(e) => update(g.id, { color: e.target.value })} className="w-10 h-10 rounded-lg border border-gray-200 bg-white" />
                    <input className={inputCls} value={g.color} onChange={(e) => update(g.id, { color: e.target.value })} />
                  </div>
                </label>
                <div className="col-span-2">
                  <ImageUploadField
                    label="Cover photo (optional)"
                    value={g.image || ""}
                    onChange={(url) => update(g.id, { image: url })}
                    folder="fundraising"
                    aspectRatio="wide"
                    compact
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
