import { useState } from "react";
import { Link } from "react-router";
import { useSettings } from "../../utils/useSettings";
import { motion } from "motion/react";
import {
  MapPin, Mail, Globe,
  Twitter, Facebook, Instagram, Linkedin, Youtube,
  Leaf, TreePine, Heart
} from "lucide-react";
import { fetchFirestoreData, saveFirestoreData } from "../../../lib/useFirestore";
const esnLogoWhite = "/logo-white.png";

const sdgDetails: Record<number, { title: string; desc: string; color: string }> = {
  6: { title: "Clean Water", desc: "Ensuring availability and sustainable management of water and sanitation for all.", color: "#26BDE2" },
  7: { title: "Clean Energy", desc: "Ensuring access to affordable, reliable, sustainable, and modern energy for all.", color: "#FCC30B" },
  11: { title: "Sustainable Cities", desc: "Making cities and human settlements inclusive, safe, resilient, and sustainable.", color: "#FD9D24" },
  12: { title: "Responsible Consumption", desc: "Ensuring sustainable consumption and production patterns.", color: "#BF8B2E" },
  13: { title: "Climate Action", desc: "Taking urgent action to combat climate change and its impacts.", color: "#3F7E44" },
  14: { title: "Life Below Water", desc: "Conserving and sustainably using the oceans, seas, and marine resources.", color: "#0A97D9" },
  15: { title: "Life on Land", desc: "Protecting, restoring, and promoting sustainable use of terrestrial ecosystems.", color: "#56C02B" },
  17: { title: "Partnerships", desc: "Strengthening the means of implementation for sustainable development.", color: "#19486A" }
};

function SDGIcon({ sdg }: { sdg: number }) {
  const [open, setOpen] = useState(false);
  const detail = sdgDetails[sdg];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        style={{ backgroundColor: detail?.color }}
        className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold text-white transition-all duration-300 hover:scale-110 hover:brightness-110 ${
          open ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a1f14] scale-110" : ""
        }`}
      >
        {sdg}
      </button>

      {/* Popover */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, y: 0, scale: 1, pointerEvents: "auto" } : { opacity: 0, y: 10, scale: 0.95, pointerEvents: "none" }}
        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-4 rounded-xl bg-white text-gray-900 shadow-2xl origin-bottom z-50"
      >
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-black text-white px-2 py-0.5 rounded-full" style={{ backgroundColor: detail?.color }}>
              SDG {sdg}
            </span>
          </div>
          <h5 className="font-bold text-sm mb-1">{detail?.title}</h5>
          <p className="text-xs text-gray-600 leading-relaxed">{detail?.desc}</p>
        </div>
      </motion.div>
    </div>
  );
}

// Pages that are not reachable from the Navbar. Links already in the Navbar are intentionally left out.
const footerLinks: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "About ESN",
    links: [
      { label: "Our Team", href: "/our-team" },
      { label: "Board & Governance", href: "/board" },
      { label: "Annual Reports", href: "/reports" },
      { label: "Awards & Recognition", href: "/awards" },
    ],
  },
  {
    title: "Our Work",
    links: [
      { label: "Thematic Focus Areas", href: "/thematic-areas" },
      { label: "Community Projects", href: "/projects" },
      { label: "Knowledge Hub", href: "/knowledge-hub" },
      { label: "Media Center", href: "/media-center" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Global Representatives", href: "/global-representatives" },
      { label: "Membership", href: "/membership" },
      { label: "Career Opportunities", href: "/careers" },
    ],
  },
];

export function Footer() {
  const settings = useSettings();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const socials = [
    { icon: Facebook, href: settings.facebookUrl || "https://facebook.com/EnvironmentalShapersNetwork", label: "Facebook" },
    { icon: Instagram, href: settings.instagramUrl || "https://instagram.com/esnglobal", label: "Instagram" },
    { icon: Linkedin, href: settings.linkedinUrl || "https://linkedin.com/company/environmental-shapers-network", label: "LinkedIn" },
    { icon: Twitter, href: settings.twitterUrl || "https://twitter.com/esnglobal", label: "Twitter" },
    { icon: Youtube, href: settings.youtubeUrl || "https://youtube.com/@esnglobal", label: "YouTube" },
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubmitting(true);
    try {
      const currentSubs = await fetchFirestoreData<any[]>("esn_subscribers", []);
      const newSub = {
        id: Date.now(),
        email: email.trim().toLowerCase(),
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        source: "Footer Newsletter",
        status: "Active"
      };
      await saveFirestoreData("esn_subscribers", [newSub, ...currentSubs.filter(s => s.email !== newSub.email)]);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };
  
  return (
    <footer className="relative text-white overflow-hidden bg-[#F6FBF8]">
      {/* Mountains */}
      <div className="leading-none -mb-px">
        <svg viewBox="0 0 1440 120" className="w-full h-16 sm:h-20 lg:h-24 block" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,80 L120,40 L240,70 L360,20 L480,60 L600,10 L720,50 L840,25 L960,55 L1080,15 L1200,45 L1320,30 L1440,60 L1440,120 L0,120 Z"
            fill="#0a1f14"
          />
        </svg>
      </div>

      <div className="relative bg-[#0a1f14]">
      {/* Newsletter Section */}
      <div className="relative pt-10 sm:pt-12 lg:pt-14 pb-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf size={18} className="text-[#4CAF50]" />
                <span className="text-[#4CAF50] text-sm font-semibold uppercase tracking-widest">Stay Connected</span>
              </div>
              <h3 className="text-white mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Join Our Green Movement
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Get the latest updates on environmental campaigns, research insights, and volunteer opportunities from across the globe.
              </p>
            </div>
            <div>
              {subscribed ? (
                <div className="bg-[#4CAF50]/20 border border-[#4CAF50] text-white px-6 py-4 rounded-2xl flex items-center gap-3">
                  <Heart size={20} className="text-[#4CAF50]" />
                  <div>
                    <div className="font-bold text-sm">Welcome to Environmental Shapers Network!</div>
                    <div className="text-xs text-gray-300">You are now subscribed to our global newsletter.</div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-5 py-3.5 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#4CAF50] transition-colors duration-200"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#4CAF50] hover:bg-[#43a047] text-white px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 whitespace-nowrap disabled:opacity-50"
                  >
                    {submitting ? "Subscribing..." : <>Subscribe</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] gap-10 lg:gap-14 items-start">
          {/* Brand Column */}
          <div>
            <img src={esnLogoWhite} alt="ESN" className="h-14 w-auto mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              {settings.siteName} is a global platform for environmental action, innovation, and collaboration. {settings.tagline}
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#4CAF50] flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start lg:items-center gap-3 text-sm text-gray-400">
                <MapPin size={15} className="text-[#4CAF50] shrink-0 mt-0.5 lg:mt-0" />
                <span className="lg:whitespace-nowrap">{settings.officeLocation || "Dhaka, Bangladesh & California, United States of America"}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={15} className="text-[#4CAF50] shrink-0" />
                <span>{settings.contactEmail || "enviro.sn@gmail.com"}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Globe size={15} className="text-[#4CAF50] shrink-0" />
                <span>www.esnglobal.org</span>
              </div>
            </div>
          </div>

          {/* Organization Info */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Organization
            </h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400 bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-gray-500">Organization:</span>
                <span className="text-white font-medium text-left sm:text-right">{settings.siteName || "Environmental Shapers Network"}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-gray-500">Charity ID:</span>
                <span className="text-white font-medium text-left sm:text-right">S-121367</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-gray-500">User ID:</span>
                <span className="text-white font-medium text-left sm:text-right">enviro.sn@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page Links & Payment Banner */}
        <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-gray-400 hover:text-[#4CAF50] text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Secured Online Payment Banner */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Secured Online Payment
            </h4>
            <div className="rounded-xl overflow-hidden shadow-lg bg-white">
              <img
                src="/payment-banner.webp"
                alt="Secured Online Payment Gateways - SSLCOMMERZ, Visa, MasterCard, AMEX, bKash, Rocket, Nagad"
                className="w-full h-auto block object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* SDG Logos */}
        <div className="mt-16 pt-10 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="text-xs text-gray-500 uppercase tracking-widest whitespace-nowrap">Aligned with</span>
              <div className="flex flex-wrap gap-2">
                {[13, 14, 15, 6, 7, 11, 12, 17].map((sdg) => (
                  <SDGIcon key={sdg} sdg={sdg} />
                ))}
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">UN SDGs</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <TreePine size={14} className="text-[#4CAF50]" />
              <span>2,400,000+ trees planted globally</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-gray-500 hover:text-[#4CAF50] text-xs transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-[#4CAF50] text-xs transition-colors">Terms of Service</Link>
            <Link to="/cookie-policy" className="text-gray-500 hover:text-[#4CAF50] text-xs transition-colors">Cookie Policy</Link>
            <Link to="/accessibility" className="text-gray-500 hover:text-[#4CAF50] text-xs transition-colors">Accessibility</Link>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            Developed by <a href="https://www.rizqara.tech" target="_blank" rel="noopener noreferrer" className="text-[#4CAF50] hover:underline font-bold transition-all hover:text-[#43a047]">Rizqara Tech</a>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
