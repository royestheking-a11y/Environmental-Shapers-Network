import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Marquee } from "../ui/Marquee";

import { getInitialTestimonials } from "../../pages/admin/sections/TestimonialsView";
import { useFirestoreData } from "../../../lib/useFirestore";

function TestimonialCard({ t }: { t: any }) {
  const rating = Math.max(1, Math.min(5, Number(t?.rating) || 5));
  return (
    <figure className="relative h-full flex flex-col bg-[#F6FBF8] rounded-3xl border border-[#0B5D3F]/10 p-7 overflow-hidden">
      <Quote size={90} className="absolute -top-2 right-4 text-[#0B5D3F]/5 pointer-events-none" />
      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, j) => (
          <Star key={j} size={15} className="text-[#D6A95A]" fill="#D6A95A" />
        ))}
      </div>
      <blockquote className="relative flex-1 text-gray-700 leading-relaxed mb-6">“{t?.quote}”</blockquote>
      <figcaption className="flex items-center gap-4 pt-5 border-t border-[#0B5D3F]/10">
        <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md shrink-0">
          <ImageWithFallback src={t?.avatar} alt={t?.name} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0">
          <div className="font-bold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{t?.name}</div>
          <div className="text-sm text-[#0B5D3F] font-medium">{t?.role}</div>
          <div className="text-xs text-gray-500">{[t?.org, t?.country].filter(Boolean).join(" · ")}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [raw] = useFirestoreData<any[]>("esn_testimonials_admin", getInitialTestimonials());
  const testimonials = Array.isArray(raw) && raw.length > 0 ? raw : getInitialTestimonials();

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 px-4 sm:px-6"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Marquee
          items={testimonials}
          secondsPerItem={9}
          itemClassName="w-[90cqw] sm:w-[50cqw] lg:w-[33.333cqw] px-2.5"
          renderItem={(t: any) => <TestimonialCard t={t} />}
        />
      </div>
    </section>
  );
}
