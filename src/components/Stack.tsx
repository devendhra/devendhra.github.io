import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Eye,
  GraduationCap,
  Layout,
  Server,
  Workflow,
  X,
} from "lucide-react";
import { certifications, type Certification } from "@/data/site";
import { SpotlightCard } from "./SpotlightCard";

const ease = [0.22, 1, 0.36, 1] as const;

const categories = [
  {
    id: "frontend",
    icon: Layout,
    title: "Frontend Craft",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "shadcn/ui"],
  },
  {
    id: "backend",
    icon: Server,
    title: "Backend & Databases",
    items: ["Node.js", "Express.js", "MongoDB", "Supabase", "PostgreSQL", "Drizzle ORM", "Auth.js", "Zod", "TanStack Query"],
  },
  {
    id: "devops",
    icon: Workflow,
    title: "DevOps & Tooling",
    items: ["Git & GitHub", "Docker", "Vercel", "CI/CD", "Figma"],
  },
];

const reveal = {
  initial: { opacity: 0, y: 28, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.2 },
};

export const Stack = () => {
  const [focused, setFocused] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCert]);

  return (
    <section id="stack" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <motion.div {...reveal} transition={{ duration: 0.7, ease }} className="mb-10">
        <p className="section-label">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> Stack, Education &amp; Credentials
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl">
          Tools, <span className="accent-text">experience &amp; certifications</span>
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {categories.map(({ id, icon: Icon, title, items }, i) => {
          const dimmed = focused !== null && focused !== id;
          return (
            <motion.div
              key={title}
              {...reveal}
              animate={dimmed ? { opacity: 0.55, scale: 0.98 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease, delay: i * 0.08 }}
              onMouseEnter={() => setFocused(id)}
              onMouseLeave={() => setFocused(null)}
            >
              <SpotlightCard scale={1.03} className="h-full p-6">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 18 }}
                  className="mb-4 inline-flex rounded-xl border border-gold bg-obsidian p-2.5 text-gold"
                >
                  <Icon size={22} />
                </motion.div>
                <h3 className="mb-4 text-lg font-bold text-ivory">{title}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ y: -3, scale: 1.07 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      className="tag cursor-default hover:border-cyan hover:text-cyan"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}

        {/* Experience Card */}
        <motion.div className="md:col-span-2" {...reveal} transition={{ duration: 0.7, ease }}>
          <SpotlightCard scale={1.01} className="flex h-full flex-col justify-center gap-4 p-6 sm:flex-row sm:items-center">
            <div className="inline-flex shrink-0 self-start rounded-xl border border-gold bg-obsidian p-3 text-cyan sm:self-center">
              <Briefcase size={24} />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-bold text-ivory">Full-Stack Developer Intern</h3>
                <span className="tag">Webzenith Solutions · Remote</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-silver">
                Building responsive React interfaces, integrating Supabase for real-time data and implementing secure authentication in production-level workflows.
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Education & CGPA Card */}
        <motion.div {...reveal} transition={{ duration: 0.7, ease, delay: 0.1 }}>
          <SpotlightCard scale={1.02} className="flex h-full flex-col justify-between gap-4 p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex rounded-xl border border-gold bg-obsidian p-2.5 text-gold">
                <GraduationCap size={22} />
              </div>
              <span className="tag">CGPA 9.01 · Up to 6th Sem</span>
            </div>
            <div>
              <h3 className="font-bold text-ivory">B.E. Computer Science &amp; Engg.</h3>
              <p className="mt-1 text-xs text-silver">S.A. Engineering College · Class of 2027</p>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Certifications & Achievements Row */}
      <motion.div {...reveal} transition={{ duration: 0.7, ease }} className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
            Certifications &amp; Achievements
          </h3>
          <span className="font-mono text-[11px] text-silver">Click to view certificate</span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div key={cert.title} {...reveal} transition={{ duration: 0.6, ease, delay: i * 0.08 }}>
              <SpotlightCard lift={4} className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-xl border border-gold bg-obsidian p-2.5 text-cyan">
                      <Award size={20} />
                    </span>
                    <span className="tag">{cert.badge}</span>
                  </div>
                  <h4 className="text-base font-bold text-ivory">{cert.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-silver">{cert.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gold pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-gold transition-colors hover:text-cyan"
                  >
                    <Eye size={14} /> View Certificate
                  </button>
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${cert.title} PDF in new tab`}
                    className="text-silver transition-colors hover:text-ivory"
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-obsidian/85 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gold bg-velvet shadow-2xl will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-gold px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <Award size={18} className="text-gold" />
                  <h4 className="text-sm font-bold text-ivory sm:text-base">{activeCert.title}</h4>
                  <span className="tag hidden sm:inline-flex">{activeCert.badge}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold text-ink"
                  >
                    Open PDF <ArrowUpRight size={13} />
                  </a>
                  <button
                    type="button"
                    aria-label="Close certificate viewer"
                    onClick={() => setActiveCert(null)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-gold bg-obsidian text-ivory hover:text-gold"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              <iframe
                src={activeCert.certificateUrl}
                title={activeCert.title}
                className="h-full w-full flex-1 bg-obsidian"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
