import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HeartHandshake, Globe2, ArrowRight } from "lucide-react";

const rightImages = [
  "/Climate Reality Leadership Corps Training | Representing Bangladesh.jpeg",
  "/canada journey.jpeg",
];

import { getInitialHeroSlides, DEFAULT_HERO_IMAGES, getInitialHeroCollageCards, HeroCollageCard } from "../../pages/admin/sections/HeroAdminView";
import { defaultGlobalRepsSettings, GlobalRepsSettings } from "../../pages/admin/sections/GlobalRepsAdminView";
import { useFirestoreData } from "../../../lib/useFirestore";

const defaultSlides = [
  {
    tag: "Global Environmental Action",
    heading: "Taking Small Strides to\nPreserve Our Planet",
    sub: "Ecology, as a field of science, investigates the interconnections between living organisms and their surroundings, encompassing both the physical and chemical aspects.",
  },
  {
    tag: "Nature-Based Solutions",
    heading: "Together We Restore,\nProtect & Innovate",
    sub: "From reforestation to marine conservation, ESN leads science-driven environmental action across 80+ countries, shaping a sustainable future for generations to come.",
  },
  {
    tag: "Youth Climate Leadership",
    heading: "Shaping the Leaders\nof Tomorrow Today",
    sub: "Our youth programs empower the next generation of environmental advocates with the knowledge, tools, and networks to drive meaningful change globally.",
  },
];

// Circular spinning text badge
function SpinningBadge() {
  const text = "Save The Environment • Save The Environment • ";
  const chars = text.split("");
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const charAngle = 360 / chars.length;

  return (
    <div className="w-40 h-40 relative animate-[spin_12s_linear_infinite]">
      <svg viewBox="0 0 130 130" className="w-full h-full absolute inset-0">
        <circle cx="65" cy="65" r={radius} fill="none" />
        {chars.map((char, i) => {
          const angle = i * charAngle - 90;
          const rad = (angle * Math.PI) / 180;
          const x = 65 + radius * Math.cos(rad);
          const y = 65 + radius * Math.sin(rad);
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${angle + 90}, ${x}, ${y})`}
              fontSize="7.5"
              fontWeight="600"
              fill="white"
              letterSpacing="0.5"
            >
              {char}
            </text>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full bg-[#4CAF50] flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6 2 2 8 2 14s4 8 10 8 10-6 10-8S18 2 12 2z" fill="white" />
            <line x1="12" y1="22" x2="12" y2="12" stroke="white" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function getHeroCardConfig(card: HeroCollageCard, index: number) {
  const pos = card.position || (index === 0 ? "top-right" : index === 1 ? "bottom-left" : index === 2 ? "center" : "extra");

  if (pos === "top-right" || (index === 0 && !card.position)) {
    return {
      className: "absolute top-8 right-0 w-60 h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-[1]",
      rotation: card.rotation !== undefined ? card.rotation : -4,
      delay: 0.2,
      hasGradient: true,
    };
  }
  if (pos === "bottom-left" || (index === 1 && !card.position)) {
    return {
      className: "absolute bottom-8 left-0 w-56 h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-[2]",
      rotation: card.rotation !== undefined ? card.rotation : 4,
      delay: 0.4,
      hasGradient: true,
    };
  }
  if (pos === "center" || (index === 2 && !card.position)) {
    return {
      className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-56 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-10",
      rotation: card.rotation !== undefined ? card.rotation : 0,
      delay: 0.6,
      hasGradient: false,
    };
  }
  if (pos === "top-left" || index === 3) {
    return {
      className: "absolute top-4 left-6 w-48 h-56 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-[3]",
      rotation: card.rotation !== undefined ? card.rotation : -2,
      delay: 0.5,
      hasGradient: true,
    };
  }
  return {
    className: "absolute bottom-4 right-10 w-48 h-56 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 z-[3]",
    rotation: card.rotation !== undefined ? card.rotation : 2,
    delay: 0.7,
    hasGradient: true,
  };
}

export function HeroSection() {
  const [slides, setSlides, loading] = useFirestoreData<any[]>("esn_hero_admin", getInitialHeroSlides());
  const [collageCards] = useFirestoreData<HeroCollageCard[]>(
    "esn_hero_collage",
    getInitialHeroCollageCards()
  );
  const [repsSettings] = useFirestoreData<GlobalRepsSettings>(
    "esn_global_representatives_settings",
    defaultGlobalRepsSettings
  );
  const [countryRepsList] = useFirestoreData<any[]>("esn_country_representatives", []);
  const [slide, setSlide] = useState(0);

  const activeReps = repsSettings || defaultGlobalRepsSettings;
  const repsStat = (activeReps.stats || defaultGlobalRepsSettings.stats).find((s: any) =>
    s.label?.toLowerCase().includes("rep")
  ) || { val: "80+", label: "Country Reps" };
  const nationsStat = (activeReps.stats || defaultGlobalRepsSettings.stats).find((s: any) =>
    s.label?.toLowerCase().includes("nation") || s.label?.toLowerCase().includes("countr")
  ) || { val: "80+", label: "Active Nations" };
  const actualRepsCount = (countryRepsList && countryRepsList.length > 0) ? `${countryRepsList.length}` : null;
  const repsCount = actualRepsCount || repsStat.val || "80+";
  const nationsCount = actualRepsCount || (nationsStat.val === "190+" ? "80+" : nationsStat.val) || "80+";

  useEffect(() => {
    if (slides.length === 0) return;
    const t = setInterval(() => {
      setSlide((p) => (p + 1) % slides.length);
    }, 8000);
    return () => clearInterval(t);
  }, [slides]);

  const currentSlide = slides[slide] || slides[0] || defaultSlides[0];

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center bg-[#0a1a0e]">
      {/* Full BG image with dynamic slide crossfade */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={currentSlide?.image || currentSlide?.id || slide}
            src={currentSlide?.image || DEFAULT_HERO_IMAGES[currentSlide?.id] || "/Commonwealth Secretariat at COP27.jpeg"}
            alt="Hero Background"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
            {...{ fetchpriority: "high" }}
            decoding="async"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a0e]/85 via-[#0a1a0e]/60 to-[#0a1a0e]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1a0e]/40 via-transparent to-[#0a1a0e]/70" />
      </div>

      {/* Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-160px)]">
          {/* LEFT: Text Column */}
          <div className="flex flex-col justify-center">

            {/* Tag pill */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`tag-${slide}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-[#4CAF50]/20 border border-[#4CAF50]/40 text-[#4CAF50] text-sm font-semibold px-4 py-2 rounded-full mb-7 w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                {currentSlide.tag}
              </motion.div>
            </AnimatePresence>

            {/* Main heading */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={`h-${slide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="text-white mb-6 leading-tight"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                  fontWeight: 800,
                  whiteSpace: "pre-line",
                }}
              >
                {currentSlide.heading}
              </motion.h1>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`p-${slide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-white/65 leading-relaxed mb-10 max-w-lg"
                style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)" }}
              >
                {currentSlide.sub}
              </motion.p>
            </AnimatePresence>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="flex items-center justify-center h-[52px] gap-2.5 bg-[#4CAF50] hover:bg-[#43a047] border border-transparent text-white px-8 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-green-500/40 group"
              >
                Learn More
              </Link>
              <Link
                to="/donate"
                className="flex items-center justify-center h-[52px] gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white px-8 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 backdrop-blur-md group"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                  <HeartHandshake size={12} className="text-white" />
                </div>
                Support Us
              </Link>
            </motion.div>

            {/* Slide indicators */}
            <div className="flex items-center gap-2 mt-12">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`transition-all duration-400 rounded-full ${i === slide ? "w-8 h-2 bg-[#4CAF50]" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Image collage */}
          <div className="hidden lg:flex relative h-[520px] items-center justify-center">
            {collageCards && collageCards.length > 0 ? (
              collageCards.map((card, idx) => {
                const config = getHeroCardConfig(card, idx);
                return (
                  <motion.div
                    key={card.id || idx}
                    initial={{ opacity: 0, scale: 0.9, rotate: config.rotation }}
                    animate={{ opacity: 1, scale: 1, rotate: config.rotation }}
                    whileHover={{ scale: 1.04, rotate: config.rotation, zIndex: 30 }}
                    transition={{ delay: config.delay, duration: 0.8 }}
                    className={config.className}
                    style={{ rotate: config.rotation }}
                  >
                    <img
                      src={card.image || "/meeting time.jpeg"}
                      alt={card.title || `Hero Visual Card ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      decoding="async"
                    />
                    {config.hasGradient && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B5D3F]/35 to-transparent pointer-events-none" />
                    )}
                    {card.title && (
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 pointer-events-none">
                        <span className="inline-block text-[10px] font-semibold text-white/95 bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-full truncate max-w-full border border-white/10 shadow-sm">
                          {card.title}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })
            ) : null}

            {/* Spinning badge — moved to empty bottom-right area */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute bottom-0 right-0 z-20 w-40 h-40 bg-[#0B5D3F]/80 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-[#4CAF50]/40 shadow-2xl"
            >
              <SpinningBadge />
            </motion.div>
          </div>
        </div>

        {/* Bottom scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
