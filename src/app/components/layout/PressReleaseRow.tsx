import { Link } from "react-router";
import { Calendar, Newspaper } from "lucide-react";
import { useFirestoreData } from "../../../lib/useFirestore";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Marquee, FOUR_UP } from "../ui/Marquee";

const fallbackNews = [
  {
    id: 1,
    title: "ESN Launches Largest Mangrove Restoration Project in South Asia",
    excerpt: "A landmark initiative across Bangladesh and Myanmar targets 50,000 hectares of degraded coastal mangroves over five years.",
    image: "https://images.unsplash.com/photo-1656740978447-d61858ee2f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    date: "July 22, 2026",
    readTime: "5 min read",
    category: "Projects",
    featured: true,
  },
  {
    id: 2,
    title: "Youth Climate Delegates from ESN Speak at UN General Assembly",
    excerpt: "12 youth leaders from ESN Campus Chapters addressed world leaders on intergenerational climate justice.",
    image: "https://images.unsplash.com/photo-1616680214084-22670de1bc82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    date: "July 18, 2026",
    readTime: "4 min read",
    category: "Policy",
    featured: false,
  },
  {
    id: 3,
    title: "New Research: Nature-Based Solutions Can Deliver 30% of Climate Mitigation",
    excerpt: "ESN researchers publish landmark study in Nature Climate Change highlighting the potential of ecosystem-based approaches.",
    image: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=600",
    date: "July 10, 2026",
    readTime: "8 min read",
    category: "Research",
    featured: false,
  },
];

/** Rolling row of every published news item / press release, shown at the bottom of all public pages. */
export function PressReleaseRow() {
  const [cmsContent] = useFirestoreData<any[]>("esn_cms_content", fallbackNews);
  const published = (cmsContent || []).filter((n: any) => n.status === "Published" || !n.status);
  const news = [...(published.length > 0 ? published : fallbackNews)].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <section className="py-16 bg-white" aria-label="Press releases">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#4CAF50]/10 text-[#0B5D3F] text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 border border-[#4CAF50]/20">
              <Newspaper size={13} />
              Latest News
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A] leading-tight">
              Press <span className="text-[#4CAF50]">Releases</span>
            </h2>
          </div>
          <Link
            to="/media-center"
            className="bg-[#F6FBF8] border border-[#0B5D3F]/20 text-[#0B5D3F] px-6 py-3 rounded-full font-semibold hover:bg-[#0B5D3F] hover:text-white transition-colors"
          >
            All News
          </Link>
        </div>
        <Marquee
          items={news}
          itemClassName={FOUR_UP}
          renderItem={(n: any, isCopy) => (
            <Link
              to={`/news/${n.id}`}
              tabIndex={isCopy ? -1 : undefined}
              className="group h-full flex flex-col bg-[#F6FBF8] rounded-2xl overflow-hidden border border-gray-100 hover:border-[#0B5D3F]/25 transition-colors"
            >
              <div className="h-40 overflow-hidden">
                <ImageWithFallback src={n.image || fallbackNews[0].image} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-[#0B5D3F] mb-2">{n.category}</span>
                <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-3 mb-4 group-hover:text-[#0B5D3F] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {n.title}
                </h3>
                <span className="mt-auto flex items-center gap-1.5 text-xs text-gray-500"><Calendar size={12} />{n.date}</span>
              </div>
            </Link>
          )}
        />
      </div>
    </section>
  );
}
