import { YouthDevelopmentSection } from "../components/home/YouthDevelopmentSection";
import { PageHero } from "../components/layout/PageHero";
import { ArrowRight, CheckCircle, Users, Globe2, BookOpen, MapPin, ChevronRight, TreePine } from "lucide-react";
import { Link } from "react-router";
import { useFirestoreData } from "../../lib/useFirestore";
import { getInitialProjects, Project } from "./admin/sections/ProjectsView";
import { getInitialEvents, ESNEvent } from "./admin/sections/EventsView";
import { ImageWithFallback } from "../components/ui/ImageWithFallback";
import { RollingCarousel } from "../components/ui/RollingCarousel";
import { useMemo } from "react";

export default function YouthEngagement() {
  const [allProjects] = useFirestoreData<Project[]>("esn_projects_admin", getInitialProjects());
  const [allEvents] = useFirestoreData<ESNEvent[]>("esn_events", getInitialEvents());

  const youthProjects = useMemo(() => {
    if (!allProjects) return [];
    return allProjects.filter((p) => {
      const cat = (p.category || "").toLowerCase();
      const slug = (p.programSlug || "").toLowerCase();
      return slug === "youth" || cat.includes("youth") || cat.includes("education");
    });
  }, [allProjects]);

  const youthEvents = useMemo(() => {
    if (!allEvents) return [];
    return allEvents.filter((e) => {
      const slug = (e.programSlug || "").toLowerCase();
      return slug === "youth";
    });
  }, [allEvents]);

  const typeColors: Record<string, string> = { Summit: "#0B5D3F", Campaign: "#4CAF50", Hackathon: "#173B63", Forum: "#1565C0", Delegation: "#E65100", Gala: "#D6A95A" };

  return (
    <div>
      <PageHero
        image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
        icon={Users}
        eyebrow="ESN Programs"
        title="Youth Development"
        subtitle="Empowering the next generation of climate leaders through leadership training, campus chapters, and hands-on environmental action."
        breadcrumbs={[{ label: "Programs", href: "/programs" }, { label: "Youth Development" }]}
      />

      {/* The existing youth stats and initiatives from the homepage */}
      <YouthDevelopmentSection />

      {/* How to Join & How We Work */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-16">
            
            {/* How to Join */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#0A3D2A] text-sm font-bold uppercase tracking-[0.2em]">Getting Started</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A] mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>How to Join</h2>
              
              <div className="space-y-8">
                {[
                  { title: "Sign Up Online", desc: "Fill out our quick registration form to become an official ESN Youth member.", icon: Users },
                  { title: "Attend Onboarding", desc: "Join a virtual orientation session to learn about our values, programs, and global network.", icon: BookOpen },
                  { title: "Connect Locally", desc: "We'll introduce you to your local Campus Chapter or regional youth leader.", icon: Globe2 }
                ].map((step, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="w-14 h-14 rounded-full bg-[#E6F3EB] flex items-center justify-center shrink-0">
                      <step.icon className="text-[#0B5D3F]" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-[#0A3D2A] mb-2">{step.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How We Work */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-[#0A3D2A] text-sm font-bold uppercase tracking-[0.2em]">Our Methodology</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A] mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>How We Work</h2>
              
              <div className="bg-[#F8FCF9] p-8 rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/50">
                <p className="text-gray-600 leading-relaxed mb-8">
                  We empower youth through a structured framework designed to turn passion into measurable impact. When you join, you will operate within these core pillars:
                </p>
                <ul className="space-y-4">
                  {[
                    "Capacity Building & Leadership Training",
                    "Grassroots Campaign Execution",
                    "Policy Advocacy at Local & National Levels",
                    "Cross-border Collaboration & Knowledge Sharing",
                    "Scientific Data Collection & Field Research"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 p-2">
                      <CheckCircle className="text-[#4CAF50] shrink-0 mt-0.5" size={20} />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Active Youth Projects */}
      {youthProjects.length > 0 && (
        <section className="py-20 bg-[#F8FCF9] border-t border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <RollingCarousel
              badge={<span className="text-[#0B5D3F] text-xs font-bold uppercase tracking-[0.2em] block">Field Deployments</span>}
              title="Active Youth Action Projects"
              subtitle="Community-based grassroots projects initiated and led by youth leaders across the globe."
              action={
                <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5D3F] hover:text-[#4CAF50] transition-colors shrink-0">
                  View All Projects <ArrowRight size={15} />
                </Link>
              }
              itemClassName="w-[85vw] sm:w-[320px] md:w-[360px] shrink-0 snap-start"
            >
              {youthProjects.map((p) => (
                <div key={p.id} className="h-full">
                  <Link
                    to={`/projects/${p.id}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#4CAF50]/40 hover:shadow-xl transition-all flex flex-col h-full"
                  >
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={p.img}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full text-white shadow-sm ${
                          p.status === "Active" ? "bg-[#4CAF50]" : "bg-[#D6A95A]"
                        }`}>
                          {p.status}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs">
                        <MapPin size={12} className="text-[#4CAF50]" />
                        <span>{p.country}{p.region ? `, ${p.region}` : ""}</span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-[#0B5D3F] uppercase tracking-wider mb-2">{p.category}</div>
                        <h3 className="font-black text-gray-900 text-lg mb-2 group-hover:text-[#0B5D3F] transition-colors line-clamp-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                          {p.name}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
                          {p.tagline || p.description}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                        <span className="font-bold text-gray-700">{p.impact || `${p.volunteers} Volunteers`}</span>
                        <span className="text-[#0B5D3F] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          View Project <ChevronRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </RollingCarousel>
          </div>
        </section>
      )}

      {/* Active Youth Events */}
      {youthEvents.length > 0 && (
        <section className="py-20 bg-white border-t border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <RollingCarousel
              badge={<span className="text-[#0B5D3F] text-xs font-bold uppercase tracking-[0.2em] block">Programs & Gatherings</span>}
              title="Upcoming Youth Events"
              subtitle="Summits, campaigns, and hackathons hosted and led by ESN youth members."
              action={
                <Link to="/events" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B5D3F] hover:text-[#4CAF50] transition-colors shrink-0">
                  View All Events <ArrowRight size={15} />
                </Link>
              }
              itemClassName="w-[85vw] sm:w-[320px] md:w-[360px] shrink-0 snap-start"
            >
              {youthEvents.map((e) => (
                <div key={e.id} className="h-full">
                  <Link
                    to={`/events/${e.id}`}
                    className="group bg-[#F8FCF9] rounded-2xl overflow-hidden border border-gray-100 hover:border-[#4CAF50]/40 hover:shadow-xl transition-all flex flex-col h-full cursor-pointer p-6"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white shadow-xs" style={{ color: typeColors[e.type] || "#0B5D3F" }}>
                        {e.type}
                      </span>
                      {e.status === "completed" && (
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white backdrop-blur-sm shadow-xs">
                          Concluded
                        </span>
                      )}
                      {e.status === "ongoing" && (
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white backdrop-blur-sm shadow-xs flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live
                        </span>
                      )}
                    </div>

                    {/* Title on Top */}
                    <h3 className="font-black text-gray-900 text-base sm:text-lg mb-2 group-hover:text-[#0B5D3F] transition-colors line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {e.title}
                    </h3>

                    <div className="flex items-center gap-4 text-[11px] font-bold text-gray-500 mb-3">
                      <span className="flex items-center gap-1"><BookOpen size={12} className="text-[#4CAF50]" /> {e.date}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} className="text-[#4CAF50]" /> {e.location}</span>
                    </div>

                    {/* Photo in the Middle */}
                    <div className="relative h-44 rounded-xl overflow-hidden bg-gray-100 my-2">
                      <ImageWithFallback
                        src={e.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1400"}
                        alt={e.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Written Description */}
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed my-2">
                      {e.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#4CAF50]">
                        {e.status === "completed" ? "Concluded Event" : `${e.registered}/${e.capacity} Registered`}
                      </span>
                      <span className="text-[#0B5D3F] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        {e.status === "completed" ? "Event Recap" : "Learn More"} <ChevronRight size={14} />
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </RollingCarousel>
          </div>
        </section>
      )}

      {/* Cross-Link Opportunities: Global Representatives & Audited Impact */}
      <section className="py-20 bg-[#F6FBF8] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#0B5D3F] text-xs font-bold px-4 py-1.5 rounded-full mb-3 uppercase tracking-wider">
              Expand Your Leadership
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Take Your Youth Leadership Further
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#0B5D3F] via-[#0A3D2A] to-[#173B63] p-8 sm:p-10 rounded-3xl text-white flex flex-col justify-between shadow-xl">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                  <Globe2 size={24} className="text-[#4CAF50]" />
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Lead As a Country Representative
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-8">
                  Ready to step onto the global stage? ESN appoints dedicated Country & Regional Representatives across 80+ nations with UN & COP credentialed seats.
                </p>
              </div>
              <Link
                to="/global-representatives"
                className="inline-flex items-center justify-center gap-2 bg-[#4CAF50] hover:bg-[#43a047] text-white px-7 py-3.5 rounded-xl font-bold text-sm transition-all shadow-md self-start"
              >
                Apply as Global Representative <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 flex flex-col justify-between shadow-sm">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E6F3EB] flex items-center justify-center mb-6">
                  <Users size={24} className="text-[#0B5D3F]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0A3D2A] mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Verified Impact & Annual Audits
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-8">
                  Explore real-time data on how youth volunteers and grassroots projects contribute to our global 2.4M+ trees planted and carbon reduction targets.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/impact"
                  className="inline-flex items-center gap-2 bg-[#0A3D2A] hover:bg-[#173B63] text-white px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm"
                >
                  Impact Dashboard <ArrowRight size={14} />
                </Link>
                <Link
                  to="/reports"
                  className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-xl font-bold text-sm transition-all"
                >
                  Audit Reports <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
