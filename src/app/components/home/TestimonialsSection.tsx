import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../ui/ImageWithFallback";

import { getInitialTestimonials } from "../../pages/admin/sections/TestimonialsView";
import { useFirestoreData } from "../../../lib/useFirestore";

const AUTO_PLAY_MS = 6000;

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [raw] = useFirestoreData<any[]>("esn_testimonials_admin", getInitialTestimonials());
  const testimonials = Array.isArray(raw) && raw.length > 0 ? raw : getInitialTestimonials();
  const count = testimonials.length;

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((to: number, dir: number) => {
    setDirection(dir);
    setCurrent(((to % count) + count) % count);
  }, [count]);
  const next = useCallback(() => go(current + 1, 1), [go, current]);
  const prev = useCallback(() => go(current - 1, -1), [go, current]);

  useEffect(() => {
    if (current >= count) setCurrent(0);
  }, [count, current]);

  useEffect(() => {
    if (paused || count < 2 || !inView) return;
    const t = setTimeout(next, AUTO_PLAY_MS);
    return () => clearTimeout(t);
  }, [paused, count, inView, next]);

  if (count === 0) return null;
  const t = testimonials[Math.min(current, count - 1)];
  const rating = Math.max(1, Math.min(5, Number(t?.rating) || 5));

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-0 w-80 h-80 bg-[#0B5D3F]/3 rounded-full translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4CAF50]/3 rounded-full -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#D6A95A]/15 text-[#B8893A] text-sm font-semibold px-5 py-2 rounded-full mb-5">
            <Star size={14} fill="currentColor" />
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B5D3F] mb-4">
            Voices from Our <span className="text-[#4CAF50]">Global Network</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            What partners, volunteers, researchers, and governments say about working with ESN.
          </p>
        </motion.div>

        {/* Single-card carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative"
        >
          <div className="relative bg-[#F6FBF8] rounded-[2rem] border border-[#0B5D3F]/10 shadow-xl shadow-[#0B5D3F]/5 overflow-hidden">
            <Quote size={140} className="absolute -top-4 right-6 text-[#0B5D3F]/5 pointer-events-none" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={t?.id ?? current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) next();
                  else if (info.offset.x > 60) prev();
                }}
                className="relative grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center p-8 sm:p-10 md:p-14 cursor-grab active:cursor-grabbing"
              >
                {/* Author photo */}
                <div className="flex md:flex-col items-center gap-4 md:gap-5 md:text-center">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-2 rounded-[1.75rem] bg-gradient-to-br from-[#4CAF50]/30 to-[#D6A95A]/30 rotate-3" />
                    <div className="relative w-20 h-20 md:w-40 md:h-40 rounded-3xl overflow-hidden border-4 border-white shadow-lg">
                      <ImageWithFallback src={t?.avatar} alt={t?.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="md:hidden">
                    <div className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{t?.name}</div>
                    <div className="text-sm text-[#0B5D3F] font-medium">{t?.role}</div>
                    <div className="text-xs text-gray-400">{[t?.org, t?.country].filter(Boolean).join(" · ")}</div>
                  </div>
                </div>

                {/* Quote */}
                <div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(rating)].map((_, j) => (
                      <Star key={j} size={16} className="text-[#D6A95A]" fill="#D6A95A" />
                    ))}
                  </div>
                  <blockquote
                    className="text-gray-800 text-lg md:text-xl leading-relaxed font-medium mb-8"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    “{t?.quote}”
                  </blockquote>
                  <div className="hidden md:flex items-center gap-4 pt-6 border-t border-[#0B5D3F]/10">
                    <div className="w-1 h-10 rounded-full bg-[#4CAF50]" />
                    <div>
                      <div className="font-bold text-gray-900 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{t?.name}</div>
                      <div className="text-sm text-gray-500">
                        <span className="text-[#0B5D3F] font-semibold">{t?.role}</span>
                        {(t?.org || t?.country) && <> · {[t?.org, t?.country].filter(Boolean).join(" · ")}</>}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Auto-play progress */}
            {count > 1 && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#0B5D3F]/5">
                <motion.div
                  key={`${current}-${paused}`}
                  className="h-full bg-[#4CAF50]"
                  initial={{ width: "0%" }}
                  animate={{ width: paused || !inView ? "0%" : "100%" }}
                  transition={{ duration: paused || !inView ? 0 : AUTO_PLAY_MS / 1000, ease: "linear" }}
                />
              </div>
            )}
          </div>

          {/* Controls */}
          {count > 1 && (
            <div className="flex items-center justify-center gap-5 mt-8">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:bg-[#0B5D3F] hover:text-white hover:border-[#0B5D3F] transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((item, i) => (
                  <button
                    key={item?.id ?? i}
                    onClick={() => go(i, i > current ? 1 : -1)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-[#0B5D3F]" : "w-2 bg-gray-300 hover:bg-gray-400"}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-600 hover:bg-[#0B5D3F] hover:text-white hover:border-[#0B5D3F] transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
