import { forwardRef, useEffect, useState, type ComponentType } from "react";
import {
  Leaf, TreePine, Trees, Sprout, Globe2, Globe, Users, UsersRound, Heart, HandHeart,
  Sun, Waves, Droplets, Wind, Mountain, Target, Award, Calendar, Shield, ShieldAlert,
  Snowflake, BookOpen, GraduationCap, Microscope, Bug, Lightbulb, Building2, Recycle,
  Zap, Star, MapPin, Database, Building,
} from "lucide-react";

type AnyIcon = ComponentType<any>;

/**
 * Icons that appear in the default site content. These ship in the main bundle so
 * they render instantly. Any other Lucide icon name typed in the admin panel is
 * fetched on demand as its own tiny chunk instead of bundling the whole library.
 */
const STATIC_ICONS: Record<string, AnyIcon> = {
  Leaf, TreePine, Trees, Sprout, Globe2, Globe, Users, UsersRound, Heart, HandHeart,
  Sun, Waves, Droplets, Wind, Mountain, Target, Award, Calendar, Shield, ShieldAlert,
  Snowflake, BookOpen, GraduationCap, Microscope, Bug, Lightbulb, Building2, Recycle,
  Zap, Star, MapPin, Database, Building,
};

type IconLoaders = Record<string, () => Promise<{ default: AnyIcon }>>;
let loadersPromise: Promise<IconLoaders> | null = null;
/** The name → import() map is itself loaded lazily so it stays out of the main bundle. */
function getLoaders(): Promise<IconLoaders> {
  if (!loadersPromise) {
    loadersPromise = import("lucide-react/dynamicIconImports").then((m) => m.default as unknown as IconLoaders);
  }
  return loadersPromise;
}
const componentCache = new Map<string, AnyIcon>();
const loadedIcons = new Map<string, AnyIcon>();

/** "TreePine" → "tree-pine", "Globe2" → "globe-2", "tree-pine" stays as is */
function toKebab(name: string): string {
  return name
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([a-zA-Z])([0-9])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase();
}

/**
 * Turn an icon name stored in admin data (e.g. "TreePine") into a Lucide icon component.
 * Unknown names fall back to the Leaf icon.
 */
export function resolveIcon(name?: string | null, fallback: AnyIcon = Leaf): AnyIcon {
  if (!name) return fallback;
  const direct = STATIC_ICONS[name];
  if (direct) return direct;
  const cached = componentCache.get(name);
  if (cached) return cached;

  const key = toKebab(name);

  const LazyIcon = forwardRef<SVGSVGElement, any>((props, ref) => {
    const [Comp, setComp] = useState<AnyIcon | null>(() => loadedIcons.get(key) ?? null);

    useEffect(() => {
      if (Comp) return;
      let alive = true;
      getLoaders()
        .then((loaders) => {
          const loader = loaders[key];
          if (!loader) throw new Error(`Unknown icon: ${name}`);
          return loader();
        })
        .then((mod) => {
          loadedIcons.set(key, mod.default);
          if (alive) setComp(() => mod.default);
        })
        .catch(() => {
          if (alive) setComp(() => fallback);
        });
      return () => { alive = false; };
    }, [Comp]);

    if (!Comp) {
      const size = props.size ?? 24;
      return <span aria-hidden className={props.className} style={{ display: "inline-block", width: size, height: size, ...props.style }} />;
    }
    return <Comp ref={ref} {...props} />;
  });
  LazyIcon.displayName = `LazyIcon(${name})`;

  componentCache.set(name, LazyIcon);
  return LazyIcon;
}
