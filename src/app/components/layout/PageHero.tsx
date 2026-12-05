import type { ElementType, ReactNode } from "react";
import { Fragment } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../ui/ImageWithFallback";

export type Crumb = { label: string; href?: string };

export const PAGE_HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600";

/**
 * Shared cover-photo page header used across every public page:
 * cover image → breadcrumb → icon + eyebrow → title → subtitle.
 */
export function PageHero({
  title,
  subtitle,
  image,
  icon: Icon,
  eyebrow,
  breadcrumbs = [],
  children,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
  icon?: ElementType;
  eyebrow?: string;
  /** Trail after "Home". The last item is shown as the current page. */
  breadcrumbs?: Crumb[];
  /** Optional extra content under the subtitle (buttons, search, meta). */
  children?: ReactNode;
}) {
  return (
    <section className="relative min-h-[max(420px,60vh)] flex items-end overflow-hidden bg-[#0a1a0e]">
      <div className="absolute inset-0">
        <ImageWithFallback
          src={image || PAGE_HERO_FALLBACK_IMAGE}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a0e]/90 via-[#0a1a0e]/45 to-[#0a1a0e]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a0e]/65 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-32 pb-14 sm:pb-16 w-full">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-white/60 text-sm mb-5">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          {breadcrumbs.map((c, i) => {
            const last = i === breadcrumbs.length - 1;
            return (
              <Fragment key={`${c.label}-${i}`}>
                <ChevronRight size={13} />
                {c.href && !last ? (
                  <Link to={c.href} className="hover:text-white transition-colors">{c.label}</Link>
                ) : (
                  <span className={last ? "text-white" : "text-white/40"}>{c.label}</span>
                )}
              </Fragment>
            );
          })}
        </nav>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          {(Icon || eyebrow) && (
            <div className="flex items-center gap-3 mb-4">
              {Icon && (
                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Icon size={24} className="text-[#4CAF50]" />
                </div>
              )}
              {eyebrow && (
                <span className="text-[#4CAF50] text-sm font-bold uppercase tracking-wider">{eyebrow}</span>
              )}
            </div>
          )}
          <h1
            className="text-white mb-3 leading-[1.1]"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800 }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/75 max-w-2xl leading-relaxed" style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}>
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
