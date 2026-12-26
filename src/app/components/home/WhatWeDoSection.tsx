import { Users, Search, Lightbulb, FlaskConical, TrendingUp, type LucideIcon } from "lucide-react";
import { ImageWithFallback } from "../ui/ImageWithFallback";

const PHOTO = { src: "/meeting time.jpeg", alt: "ESN members in discussion at an international meeting" };

const steps: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: "Empathize", desc: "We listen to communities, youth and local practitioners to understand real needs.", icon: Users },
  { title: "Define", desc: "We turn those concerns into research questions and look for root causes.", icon: Search },
  { title: "Ideate", desc: "Communities, scientists and policymakers design practical solutions together.", icon: Lightbulb },
  { title: "Prototype", desc: "We pilot ideas in the field, measure the results and adapt.", icon: FlaskConical },
  { title: "Test & Scale", desc: "We share the evidence, inform policy and scale what works.", icon: TrendingUp },
];

// Desktop geometry: a "C" drawn around a round photo, with the steps sitting on the curve.
const STAGE = { w: 960, h: 620 };
const C = { x: 700, y: 310, r: 270 };
const PHOTO_R = 215;
const ROW_GAP = 116;
const nodes = steps.map((_, i) => {
  const dy = (i - (steps.length - 1) / 2) * ROW_GAP;
  return { x: C.x - Math.sqrt(C.r ** 2 - dy ** 2), y: C.y + dy };
});
const endX = C.x + C.r * Math.cos(Math.PI / 3);
const endDy = C.r * Math.sin(Math.PI / 3);
const cPath = `M ${endX} ${C.y - endDy} A ${C.r} ${C.r} 0 1 0 ${endX} ${C.y + endDy}`;

export function WhatWeDoSection() {
  return (
    <section id="what-we-do" className="py-16 lg:py-24 bg-[#F6FBF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D2A] text-center max-w-3xl mx-auto mb-12 lg:mb-16 leading-tight">
          People at the center of research, <span className="text-[#4CAF50]">evidence at the center of action</span>
        </h2>

        {/* Desktop: C-shaped line around the photo */}
        <div className="hidden lg:block relative mx-auto" style={{ width: STAGE.w, height: STAGE.h }}>
          <svg viewBox={`0 0 ${STAGE.w} ${STAGE.h}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
            <path d={cPath} fill="none" stroke="#4CAF50" strokeWidth={6} strokeLinecap="round" />
          </svg>
          <div
            className="absolute rounded-full overflow-hidden"
            style={{ left: C.x - PHOTO_R, top: C.y - PHOTO_R, width: PHOTO_R * 2, height: PHOTO_R * 2 }}
          >
            <ImageWithFallback src={PHOTO.src} alt={PHOTO.alt} className="w-full h-full object-cover" />
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title}>
                <div
                  className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0B5D3F] border-4 border-[#F6FBF8] text-white flex items-center justify-center"
                  style={{ left: nodes[i].x, top: nodes[i].y }}
                >
                  <s.icon size={24} />
                </div>
                <div className="absolute w-[370px] -translate-x-full -translate-y-1/2 text-right" style={{ left: nodes[i].x - 48, top: nodes[i].y }}>
                  <h3 className="text-xl font-bold text-[#0A3D2A] mb-1">{i + 1}. {s.title}</h3>
                  <p className="text-gray-600 text-[15px] leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile and tablet: photo, then the same steps on a straight line */}
        <div className="lg:hidden max-w-lg mx-auto">
          <div className="w-60 h-60 sm:w-72 sm:h-72 mx-auto mb-10 rounded-full overflow-hidden ring-4 ring-[#4CAF50] ring-offset-8 ring-offset-[#F6FBF8]">
            <ImageWithFallback src={PHOTO.src} alt={PHOTO.alt} className="w-full h-full object-cover" />
          </div>
          <ol className="relative">
            <div className="absolute left-[26px] top-6 bottom-10 w-1 rounded-full bg-[#4CAF50]" aria-hidden="true" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex gap-5 pb-8 last:pb-0">
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#0B5D3F] border-4 border-[#F6FBF8] text-white flex items-center justify-center">
                  <s.icon size={20} />
                </div>
                <div className="pt-2">
                  <h3 className="text-lg font-bold text-[#0A3D2A] mb-1">{i + 1}. {s.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
