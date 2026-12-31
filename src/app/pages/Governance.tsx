import { Link } from "react-router";
import { Shield, ClipboardCheck, FileSearch, HeartHandshake, CheckCircle2, FileText, type LucideIcon } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";

const areas: { id: string; icon: LucideIcon; title: string; desc: string; points: string[]; cta?: { label: string; href: string } }[] = [
  {
    id: "internal-audit",
    icon: ClipboardCheck,
    title: "Internal Audit",
    desc: "Internal review helps us check that our programs and spending follow our own rules, and correct problems early.",
    points: ["Review of program and financial records", "Oversight by the Audit & Finance Committee", "Findings used to improve how we work"],
    cta: { label: "Meet the Board", href: "/board" },
  },
  {
    id: "financial-external-audit",
    icon: FileSearch,
    title: "Financial & External Audit",
    desc: "Our accounts are reviewed so supporters can trust how resources are managed.",
    points: ["Annual financial reporting", "Independent, external review of accounts", "Findings reviewed by our leadership"],
  },
  {
    id: "annual-reports",
    icon: FileText,
    title: "Annual Reports",
    desc: "Each year we publish what we did, what it achieved and how our resources were used.",
    points: ["Yearly impact results", "Financial summary", "Open for anyone to read"],
    cta: { label: "View Annual Reports", href: "/reports" },
  },
  {
    id: "safeguarding",
    icon: HeartHandshake,
    title: "Safeguarding",
    desc: "Everyone who takes part in our work, especially children, young people and vulnerable adults, should be safe and treated with dignity.",
    points: ["Respect and dignity for every participant", "No tolerance for abuse, harassment or exploitation", "Concerns can be raised with our team at any time"],
    cta: { label: "Raise a Concern", href: "/contact" },
  },
];

export default function Governance() {
  return (
    <div className="bg-[#F6FBF8]">
      <PageHero
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
        icon={Shield}
        eyebrow="About ESN"
        title="Governance & Good Practice"
        subtitle="How we stay accountable to the communities, partners and donors we work with."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Governance & Good Practice" }]}
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid md:grid-cols-2 gap-6">
        {areas.map((a) => (
          <article key={a.id} id={a.id} className="bg-white rounded-3xl border border-gray-100 p-8 flex flex-col">
            <div className="w-14 h-14 rounded-2xl bg-[#0B5D3F]/10 flex items-center justify-center mb-6">
              <a.icon size={26} className="text-[#0B5D3F]" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{a.title}</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{a.desc}</p>
            <ul className="space-y-3 mb-8 flex-1">
              {a.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="text-[#4CAF50] shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
            {a.cta && (
              <Link to={a.cta.href} className="self-start bg-[#0B5D3F] hover:bg-[#0a5237] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors">
                {a.cta.label}
              </Link>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
