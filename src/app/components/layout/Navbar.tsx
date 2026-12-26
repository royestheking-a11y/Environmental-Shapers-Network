import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu, X, ChevronDown, Mountain,
  Users, BookOpen, Calendar, HeartHandshake, HandHeart,
  History, Target, Workflow, Globe2, MapPin, Award, Shield
} from "lucide-react";
const esnLogoWhite = "/logo-white.png";
const esnLogo = "/logo.png";


type NavItem = {
  label: string;
  href: string;
  mega: boolean;
  items?: { label: string; href: string; icon: any; desc: string }[];
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", mega: false },
  {
    label: "About",
    href: "/about",
    mega: true,
    items: [
      { label: "Our History", href: "/about", icon: History, desc: "How we began and our journey so far" },
      { label: "Mission & Vision", href: "/about/mission-vision", icon: Target, desc: "From action to impact" },
      { label: "Methodology", href: "/about/methodology", icon: Workflow, desc: "How we design and deliver impact" },
      { label: "Executive Body", href: "/about/executive-body", icon: Users, desc: "Our founders and board" },
      { label: "Global Body", href: "/about/global-body", icon: Globe2, desc: "International leaders and advisors" },
      { label: "US Body", href: "/about/us-body", icon: MapPin, desc: "Our United States team" },
      { label: "Bangladesh Body", href: "/about/bangladesh-body", icon: MapPin, desc: "Our Bangladesh team" },
      { label: "Awards & Recognition", href: "/awards", icon: Award, desc: "Honours our work has received" },
      { label: "Governance & Good Practice", href: "/about/governance", icon: Shield, desc: "Internal audit, financial & external audit, safeguarding" }
    ]
  },
  { 
    label: "Program", 
    href: "/programs", 
    mega: true,
    items: [
      { label: "All Programs", href: "/programs", icon: Mountain, desc: "Explore all our programs" },
      { label: "Events & Calendar", href: "/events", icon: Calendar, desc: "Upcoming events and calendar" },
      { label: "Research & Policy", href: "/research", icon: BookOpen, desc: "Our research and policy work" }
    ]
  },
  {
    label: "Engagement",
    href: "/volunteer",
    mega: true,
    items: [
      { label: "Volunteer", href: "/volunteer", icon: Users, desc: "Join us as a volunteer" },
      { label: "Campus Chapters", href: "/campus-chapters", icon: BookOpen, desc: "Join or start a campus chapter" },
      { label: "Partner With Us", href: "/partner", icon: HeartHandshake, desc: "Become a partner" }
    ]
  },
  { label: "Impact", href: "/impact", mega: false },
  { label: "Contact", href: "/contact", mega: false },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [location]);

  const navBg = scrolled || !isHomePage
    ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-green-900/5"
    : "bg-transparent";

  const textColor = scrolled || !isHomePage ? "text-[#0B5D3F]" : "text-white";
  const logoSrc = scrolled || !isHomePage ? esnLogo : esnLogoWhite;

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <img src={logoSrc} alt="ESN" className="h-12 w-auto transition-all duration-300" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.mega && setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    to={item.href}
                    className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200
                      ${textColor} hover:bg-[#0B5D3F]/10 hover:text-[#0B5D3F]
                      ${location.pathname === item.href ? "bg-[#0B5D3F]/10 text-[#0B5D3F]" : ""}
                    `}
                  >
                    {item.label}
                    {item.mega && (
                      <ChevronDown size={14} className={`transition-transform duration-200 ${activeMenu === item.label ? "rotate-180" : ""}`} />
                    )}
                  </Link>

                  <AnimatePresence>
                    {item.mega && activeMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute top-full left-0 mt-2 ${(item.items?.length ?? 0) > 6 ? "w-[640px] grid grid-cols-2" : "w-80"} bg-white rounded-2xl shadow-2xl shadow-green-900/15 border border-green-100 overflow-hidden p-2`}
                      >
                        {item.items?.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F6FBF8] transition-all group"
                          >
                            <div className="w-9 h-9 rounded-xl bg-[#0B5D3F]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0B5D3F] transition-colors">
                              <sub.icon size={16} className="text-[#0B5D3F] group-hover:text-white transition-colors" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-gray-900">{sub.label}</div>
                              <div className="text-xs text-gray-500 mt-0.5">{sub.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/donate"
                className="group flex items-center gap-2 bg-gradient-to-r from-[#0B5D3F] to-[#2E7D32] text-white pl-1.5 pr-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-900/25"
              >
                <span className="w-7 h-7 rounded-full bg-white/15 ring-1 ring-white/30 flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                  <HandHeart size={15} strokeWidth={2.25} className="text-white group-hover:text-[#0B5D3F] transition-colors duration-300" />
                </span>
                Support Us
              </Link>

            </div>

            {/* Mobile: hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                className={`p-2 rounded-xl transition-all ${textColor}`}
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-[70] w-full sm:w-[400px] bg-[#0a1f14]/80 backdrop-blur-3xl shadow-2xl flex flex-col border-l border-white/10"
          >
            {/* Ambient glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#4CAF50]/20 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#173B63]/20 rounded-full blur-3xl -z-10" />

            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between h-20 px-4 sm:px-6 shrink-0 border-b border-white/10">
              <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <img src={esnLogoWhite} alt="ESN" className="h-12 w-auto" />
              </Link>
              <button
                className="p-2.5 rounded-xl text-white bg-white/10 hover:bg-white/20 transition-all"
                onClick={() => setMobileOpen(false)}
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile Menu Content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 custom-scrollbar">
              <div className="flex flex-col gap-8">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      to={item.href}
                      onClick={(e) => {
                        if (item.mega) e.preventDefault();
                        else setMobileOpen(false);
                      }}
                      className="flex items-center justify-between text-2xl font-bold text-white group"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {item.label}
                    </Link>

                    {item.mega && item.items && (
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pl-5 border-l-2 border-white/10">
                        {item.items.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-4 py-3 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all group"
                          >
                            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#4CAF50] shadow-inner transition-colors duration-300">
                              <sub.icon size={18} className="text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-bold text-white mb-0.5">{sub.label}</div>
                              <div className="text-xs text-white/50 leading-tight">{sub.desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile Menu Footer */}
            <div className="p-6 shrink-0 border-t border-white/10 bg-white/5 backdrop-blur-lg">
              <Link
                to="/donate"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#4CAF50] hover:bg-[#43a047] text-white py-4 rounded-2xl font-bold text-lg transition-all"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <HandHeart size={20} strokeWidth={2.25} />
                Support Our Mission
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
