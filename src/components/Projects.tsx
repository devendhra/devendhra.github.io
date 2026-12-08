import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Eye, Github, Sparkles, X } from "lucide-react";
import { projects, GITHUB, type Project, type ProjectCategory } from "@/data/site";
import { SpotlightCard } from "./SpotlightCard";

const ease = [0.22, 1, 0.36, 1] as const;

type Filter = "all" | ProjectCategory;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend & UI" },
];

const FALLBACK_POSTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0E1224"/><stop offset="100%" stop-color="#060813"/></linearGradient><linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#22D3EE"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><circle cx="650" cy="90" r="180" fill="#8B5CF6" opacity="0.14"/><circle cx="150" cy="370" r="170" fill="#22D3EE" opacity="0.12"/><rect x="64" y="64" width="672" height="322" rx="20" fill="none" stroke="url(#a)" stroke-opacity="0.35" stroke-width="2"/><text x="400" y="212" text-anchor="middle" fill="#F8FAFC" font-family="system-ui,sans-serif" font-size="42" font-weight="800">FoodLoop</text><text x="400" y="254" text-anchor="middle" fill="#22D3EE" font-family="monospace" font-size="16" letter-spacing="3">NEXT.JS 16 · TYPESCRIPT · MONGODB · GEOJSON</text></svg>`
  );

const ProjectThumb = ({ src, alt, zoom = true }: { src: string; alt: string; zoom?: boolean }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    onError={(e) => {
      if (e.currentTarget.src !== FALLBACK_POSTER) e.currentTarget.src = FALLBACK_POSTER;
    }}
    className={`h-full w-full object-cover object-top ${
      zoom ? "transition-transform duration-500 ease-out will-change-transform group-hover:scale-105" : ""
    }`}
  />
);

const FlagshipCard = ({ p, onInspect }: { p: Project; onInspect: (p: Project) => void }) => (
  <motion.div
    layout="position"
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, ease }}
    className="md:col-span-2"
  >
    <SpotlightCard as="article" lift={4} className="grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col overflow-hidden border-b border-gold bg-obsidian lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-gold bg-velvet/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gold/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-silver/40" />
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan">
            <Sparkles size={11} /> Featured Build · 01
          </span>
        </div>
        <div className="aspect-[16/9] flex-1 overflow-hidden">
          <ProjectThumb src={p.image} alt={p.name} />
        </div>
      </div>

      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <span className="tag">Flagship Showcase</span>
          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ivory transition-colors group-hover:text-gold">
            {p.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-silver">{p.description}</p>
          {p.highlights && (
            <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-silver">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 pt-4 border-t border-gold">
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold to-cyan px-5 py-2.5 text-xs font-bold text-ink transition-opacity hover:opacity-90"
          >
            Live Demo <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            onClick={() => onInspect(p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-obsidian px-4 py-2.5 text-xs font-semibold text-ivory transition-colors hover:border-cyan hover:text-cyan"
          >
            <Eye size={14} /> Quick Inspect
          </button>
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-silver transition-colors hover:text-ivory"
          >
            <Github size={14} /> Source
          </a>
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

const BentoCard = ({
  p,
  index,
  onInspect,
}: {
  p: Project;
  index: number;
  onInspect: (p: Project) => void;
}) => (
  <motion.div
    layout="position"
    initial={{ opacity: 0, y: 24, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
    transition={{ duration: 0.55, ease, delay: (index % 2) * 0.08 }}
  >
    <SpotlightCard as="article" lift={5} className="flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-gold bg-obsidian">
        <ProjectThumb src={p.image} alt={p.name} />
        <span className="absolute left-3 top-3 rounded-full border border-gold bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] font-bold text-cyan">
          {String(index + 1).padStart(2, "0")}
        </span>
        <button
          type="button"
          aria-label={`Quick inspect ${p.name}`}
          onClick={() => onInspect(p)}
          className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-gold bg-obsidian/90 px-3 py-1 font-mono text-[10px] font-semibold text-ivory opacity-95 transition-transform duration-200 hover:scale-105 hover:text-gold"
        >
          <Eye size={12} /> Inspect
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-ivory transition-colors group-hover:text-gold">
          {p.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-silver">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-gold pt-4 text-sm font-semibold">
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1 text-gold transition-colors hover:text-cyan"
          >
            Launch Live
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-silver transition-colors hover:text-ivory"
          >
            <Github size={15} /> Code
          </a>
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

export const Projects = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [all, setAll] = useState(false);
  const [inspected, setInspected] = useState<Project | null>(null);

  useEffect(() => {
    if (!inspected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspected]);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const shown = filter === "all" && !all ? filtered.slice(0, 7) : filtered;
  const [featured, ...rest] = shown;

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease }}
        className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
      >
        <div>
          <p className="section-label">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Selected Work
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl">
            Engineered for <span className="accent-text">real-world scale</span>
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex self-start rounded-full border border-gold bg-velvet p-1 font-mono text-xs"
        >
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`relative z-10 rounded-full px-3.5 py-1.5 transition-colors ${
                  active ? "font-semibold text-ink" : "text-silver hover:text-ivory"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold to-cyan"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {featured && (
            <FlagshipCard key={`flagship-${featured.name}`} p={featured} onInspect={setInspected} />
          )}
          {rest.map((p, i) => (
            <BentoCard key={p.name} p={p} index={i + 1} onInspect={setInspected} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {filter === "all" && !all && (
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setAll(true)}
            className="rounded-full border border-gold bg-velvet px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-cyan hover:text-cyan"
          >
            Explore all {projects.length} builds
          </motion.button>
        )}
        <motion.a
          href={GITHUB}
          target="_blank"
          rel="noreferrer"
          whileHover={{ y: -2 }}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-gold transition-colors hover:text-cyan"
        >
          <Github size={16} /> View GitHub Archive
        </motion.a>
      </div>

      <AnimatePresence>
        {inspected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={inspected.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setInspected(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-obsidian/85 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold bg-velvet shadow-2xl will-change-transform"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setInspected(null)}
                className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-gold bg-obsidian text-ivory hover:text-gold"
              >
                <X size={16} />
              </button>
              <div className="aspect-[16/9] overflow-hidden border-b border-gold bg-obsidian">
                <ProjectThumb src={inspected.image} alt={inspected.name} zoom={false} />
              </div>
              <div className="p-6">
                <span className="tag uppercase">{inspected.category}</span>
                <h3 className="mt-3 text-2xl font-extrabold text-ivory">{inspected.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{inspected.description}</p>
                {inspected.highlights && (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-silver">
                    {inspected.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  {inspected.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={inspected.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold to-cyan px-5 py-2.5 text-xs font-bold text-ink"
                  >
                    Open Live App <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={inspected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-obsidian px-5 py-2.5 text-xs font-semibold text-ivory hover:text-gold"
                  >
                    <Github size={14} /> View Repository
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
