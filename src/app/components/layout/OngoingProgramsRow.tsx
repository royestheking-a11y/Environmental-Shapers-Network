import { Link } from "react-router";
import { Activity, MapPin } from "lucide-react";
import { useFirestoreData } from "../../../lib/useFirestore";
import { getInitialProjects, Project } from "../../pages/admin/sections/ProjectsView";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Marquee, FOUR_UP } from "../ui/Marquee";

/** Rolling row of projects marked "Active" in the admin, shown on the About pages. */
export function OngoingProgramsRow() {
  const [projects] = useFirestoreData<Project[]>("esn_projects_admin", getInitialProjects());
  const active = (projects || []).filter((p) => p.status === "Active");
  if (active.length === 0) return null;

  return (
    <section className="py-16 bg-[#F6FBF8]" aria-label="Ongoing programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#4CAF50]/10 text-[#0B5D3F] text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 border border-[#4CAF50]/20">
              <Activity size={13} />
              What We're Doing Now
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A] leading-tight">
              Ongoing <span className="text-[#4CAF50]">Programs</span>
            </h2>
          </div>
          <Link
            to="/programs"
            className="bg-white border border-[#0B5D3F]/20 text-[#0B5D3F] px-6 py-3 rounded-full font-semibold hover:bg-[#0B5D3F] hover:text-white transition-colors"
          >
            All Programs
          </Link>
        </div>
        <Marquee
          items={active}
          itemClassName={FOUR_UP}
          renderItem={(p, isCopy) => (
            <Link
              to={`/projects/${p.id}`}
              tabIndex={isCopy ? -1 : undefined}
              className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#0B5D3F]/25 transition-colors"
            >
              <div className="h-40 overflow-hidden">
                <ImageWithFallback src={p.img} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-[#0B5D3F] mb-2">{p.category}</span>
                <h3 className="text-base font-bold text-gray-900 leading-snug mb-2 group-hover:text-[#0B5D3F] transition-colors" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {p.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">{p.tagline || p.description}</p>
                <span className="mt-auto flex items-center gap-1.5 text-xs text-gray-500"><MapPin size={12} />{p.country}</span>
              </div>
            </Link>
          )}
        />
      </div>
    </section>
  );
}
