import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, animate } from "motion/react";
import { ArrowRight, Heart, Sparkles, Target } from "lucide-react";
import { useFirestoreData } from "../../../lib/useFirestore";
import {
  FundraisingGoal,
  FUNDRAISING_GOALS_KEY,
  getInitialFundraisingGoals,
  formatBDT,
  toLakhWords,
} from "../../../lib/fundraisingGoals";
import { resolveIcon } from "../../pages/admin/sections/ProgramsView";
import { ImageWithFallback } from "../ui/ImageWithFallback";

const QUICK_AMOUNTS = [500, 1000, 5000, 10000];
const GRID_CELLS = 50;

function CountUp({ value, start }: { value: number; start: boolean }) {
  const [display, setDisplay] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(prev.current, value, {
      duration: prev.current === 0 ? 1.6 : 0.5,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, start]);
  return <>{formatBDT(display)}</>;
}

function GoalCard({
  goal,
  recent,
  onDonate,
  index,
}: {
  goal: FundraisingGoal;
  recent: { donor: string; amount: number; date: string }[];
  onDonate: (goal: FundraisingGoal, amount: number) => void;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sim, setSim] = useState(1000);
  const [customSim, setCustomSim] = useState("");
  const Icon = resolveIcon(goal.iconName);

  const target = Math.max(1, goal.target);
  const raised = Math.min(goal.raised, target);
  const simAmount = customSim ? Math.max(0, parseInt(customSim, 10) || 0) : sim;
  const remaining = Math.max(0, target - raised);
  const simCapped = Math.min(simAmount, remaining);

  const basePct = (raised / target) * 100;
  const simPct = (simCapped / target) * 100;
  const afterPct = basePct + simPct;

  const totalUnits = Math.floor(target / goal.unitCost);
  const fundedUnits = Math.floor(raised / goal.unitCost);
  const simUnits = Math.floor(simAmount / goal.unitCost);
  const unitsPerCell = Math.max(1, Math.round(totalUnits / GRID_CELLS));

  const fundedCells = Math.floor((basePct / 100) * GRID_CELLS);
  const simCells = Math.floor((afterPct / 100) * GRID_CELLS) - fundedCells;

  const milestones = [25, 50, 75];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-[#0B5D3F]/5 overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="relative h-36 sm:h-40 overflow-hidden" style={{ backgroundColor: goal.color }}>
        {goal.image ? (
          <ImageWithFallback src={goal.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 85% 70%, white 0, transparent 35%)" }} />
        )}
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${goal.color}E6 0%, ${goal.color}99 55%, #0a1a0e99 100%)` }} />
        <div className="relative h-full p-6 flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
              <Target size={11} /> {goal.badge}
            </span>
            <h3 className="text-white text-xl sm:text-2xl font-black leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {goal.title}
            </h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Icon size={28} className="text-white" />
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-7 flex flex-col gap-6 flex-1">
        <p className="text-gray-600 text-sm leading-relaxed">{goal.description}</p>

        {/* Big numbers */}
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="text-3xl sm:text-4xl font-black tracking-tight" style={{ color: goal.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              ৳<CountUp value={raised} start={inView} />
            </div>
            <div className="text-sm text-gray-500 mt-1">
              raised of <span className="font-bold text-gray-800">৳{formatBDT(target)}</span> goal · {toLakhWords(raised)} of {toLakhWords(target)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {basePct.toFixed(basePct >= 99.95 ? 0 : 1)}%
            </div>
            <div className="text-xs text-gray-400">funded</div>
          </div>
        </div>

        {/* Progress bar with simulated contribution */}
        <div>
          <div className="relative h-5 rounded-full bg-gray-100 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ background: `linear-gradient(90deg, ${goal.color}CC, ${goal.color})` }}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${basePct}%` : 0 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
            />
            <motion.div
              className="absolute inset-y-0 rounded-r-full"
              style={{
                left: `${basePct}%`,
                backgroundImage: `repeating-linear-gradient(45deg, ${goal.color}55 0 6px, ${goal.color}22 6px 12px)`,
                boxShadow: `inset 0 0 0 2px ${goal.color}66`,
              }}
              initial={{ width: 0 }}
              animate={{ width: inView ? `${simPct}%` : 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: inView ? 0.2 : 0 }}
            />
            {milestones.map((m) => (
              <div key={m} className="absolute inset-y-0 w-px bg-white/80" style={{ left: `${m}%` }} />
            ))}
          </div>
          <div className="relative h-5 mt-1.5 text-[10px] font-semibold text-gray-400">
            {milestones.map((m) => (
              <span key={m} className="absolute -translate-x-1/2" style={{ left: `${m}%` }}>{m}%</span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-[#F6FBF8] p-3">
            <div className="font-black text-gray-900 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{formatBDT(fundedUnits)}</div>
            <div className="text-[11px] text-gray-500 capitalize">{goal.unitLabel} funded</div>
          </div>
          <div className="rounded-2xl bg-[#F6FBF8] p-3">
            <div className="font-black text-gray-900 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{formatBDT(totalUnits)}</div>
            <div className="text-[11px] text-gray-500 capitalize">{goal.unitLabel} goal</div>
          </div>
          <div className="rounded-2xl p-3" style={{ backgroundColor: `${goal.color}12` }}>
            <div className="font-black text-lg" style={{ color: goal.color, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>৳{formatBDT(remaining)}</div>
            <div className="text-[11px] text-gray-500">still needed</div>
          </div>
        </div>

        {/* Unit grid */}
        <div>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: GRID_CELLS }, (_, i) => {
              const funded = i < fundedCells;
              const simulated = !funded && i < fundedCells + simCells;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={inView ? { opacity: 1, scale: simulated ? [1, 1.15, 1] : 1 } : {}}
                  transition={{ delay: inView ? i * 0.012 : 0, duration: simulated ? 0.6 : 0.3, repeat: simulated ? Infinity : 0, repeatDelay: 0.8 }}
                  className="aspect-square rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: funded ? goal.color : simulated ? `${goal.color}30` : "#F1F5F2",
                    boxShadow: simulated ? `inset 0 0 0 1.5px ${goal.color}` : undefined,
                  }}
                >
                  <Icon size={12} style={{ color: funded ? "white" : simulated ? goal.color : "#CBD5D0" }} />
                </motion.div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-3 mt-2.5 text-[11px] text-gray-400 flex-wrap">
            <span>Each square = {formatBDT(unitsPerCell)} {goal.unitLabel}</span>
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: goal.color }} /> Funded</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: `${goal.color}30`, boxShadow: `inset 0 0 0 1px ${goal.color}` }} /> Your gift</span>
            </span>
          </div>
        </div>

        {/* Simulator */}
        <div className="rounded-2xl border border-dashed p-4 sm:p-5" style={{ borderColor: `${goal.color}55`, backgroundColor: `${goal.color}08` }}>
          <div className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
            <Sparkles size={15} style={{ color: goal.color }} /> See what your gift does
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {QUICK_AMOUNTS.map((a) => {
              const on = !customSim && sim === a;
              return (
                <button
                  key={a}
                  onClick={() => { setSim(a); setCustomSim(""); }}
                  className="px-3.5 py-2 rounded-xl text-sm font-bold border transition-all"
                  style={on ? { backgroundColor: goal.color, borderColor: goal.color, color: "white" } : { backgroundColor: "white", borderColor: "#E5E7EB", color: "#374151" }}
                >
                  ৳{formatBDT(a)}
                </button>
              );
            })}
            <div className="relative flex-1 min-w-[110px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">৳</span>
              <input
                type="number"
                min={0}
                inputMode="numeric"
                value={customSim}
                onChange={(e) => setCustomSim(e.target.value)}
                placeholder="Other"
                className="w-full pl-7 pr-3 py-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold focus:outline-none"
                style={{ outlineColor: goal.color }}
              />
            </div>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed">
            {simAmount > 0 ? (
              <>
                Your <strong>৳{formatBDT(simAmount)}</strong> {simUnits > 0 ? <>covers <strong style={{ color: goal.color }}>{formatBDT(simUnits)} {simUnits === 1 ? goal.unitLabel.replace(/s$/, "").replace(/ie$/, "y") : goal.unitLabel}</strong></> : <>brings us closer</>} and moves this goal from{" "}
                <strong>{basePct.toFixed(1)}%</strong> to <strong style={{ color: goal.color }}>{Math.min(100, afterPct).toFixed(1)}%</strong>.
                {simAmount >= remaining && remaining > 0 && <> That would <strong>complete the goal</strong>! 🎉</>}
              </>
            ) : (
              <>Pick an amount to preview its impact.</>
            )}
          </p>
        </div>

        {/* Recent real donations to this goal */}
        {recent.length > 0 && (
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Recent supporters</div>
            {recent.map((r, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-gray-700">
                  <Heart size={13} style={{ color: goal.color }} fill="currentColor" /> {r.donor}
                </span>
                <span className="text-gray-400 text-xs">৳{formatBDT(r.amount)} · {r.date}</span>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => onDonate(goal, simAmount > 0 ? simAmount : 1000)}
          className="mt-auto w-full flex items-center justify-center gap-2 text-white py-4 rounded-2xl font-bold transition-all hover:brightness-110 hover:-translate-y-0.5 shadow-lg"
          style={{ backgroundColor: goal.color, boxShadow: `0 12px 24px -10px ${goal.color}` }}
        >
          Support with ৳{formatBDT(simAmount > 0 ? simAmount : 1000)} <ArrowRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}

export function DonationGoals({ onDonate }: { onDonate: (goal: FundraisingGoal, amount: number) => void }) {
  const [goalsData] = useFirestoreData<FundraisingGoal[]>(FUNDRAISING_GOALS_KEY, getInitialFundraisingGoals());
  const [donations] = useFirestoreData<any[]>("esn_donations", []);

  const goals = (goalsData && goalsData.length > 0 ? goalsData : getInitialFundraisingGoals()).filter((g) => g.active);

  const recentByGoal = useMemo(() => {
    const map: Record<string, { donor: string; amount: number; date: string }[]> = {};
    for (const g of goals) {
      map[g.id] = (Array.isArray(donations) ? donations : [])
        .filter((d) => d && d.project === g.title && d.status !== "Failed" && (d.currency || "BDT") === "BDT")
        .slice(0, 3)
        .map((d) => ({ donor: d.donor || "Anonymous", amount: Number(d.amount) || 0, date: d.date || "" }));
    }
    return map;
  }, [goals, donations]);

  if (goals.length === 0) return null;

  return (
    <section className="pt-16 pb-4 bg-[#F6FBF8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#4CAF50]/10 text-[#0B5D3F] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-[#4CAF50]/20">
            <Target size={13} /> Active Fundraising Goals
          </div>
          <h2 className="text-[#0A3D2A] mb-3 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 900 }}>
            Help Us Cross the Finish Line
          </h2>
          <p className="text-gray-600">
            See exactly how close we are — and preview how far your support moves each goal before you give.
          </p>
        </div>

        <div className={`grid gap-6 lg:gap-8 ${goals.length > 1 ? "lg:grid-cols-2" : "max-w-2xl mx-auto"}`}>
          {goals.map((g, i) => (
            <GoalCard key={g.id} goal={g} recent={recentByGoal[g.id] || []} onDonate={onDonate} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
