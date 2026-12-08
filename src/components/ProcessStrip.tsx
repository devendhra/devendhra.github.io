import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Cpu, Layers, Rocket } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const steps = [
  {
    num: "01",
    icon: Compass,
    title: "System Blueprint",
    short: "Schema & Contracts",
    detail:
      "Designing normalized SQL schemas, clean REST contracts, and state boundaries before writing a single component.",
    deliverable: "Typed DTOs · ER Schema · Route Map",
  },
  {
    num: "02",
    icon: Layers,
    title: "60fps Interface",
    short: "Next.js & Motion",
    detail:
      "Crafting accessible, responsive Next.js & TypeScript interfaces with GPU-composited spring physics and zero layout shift.",
    deliverable: "App Router · Tailwind · Framer Motion",
  },
  {
    num: "03",
    icon: Cpu,
    title: "Resilient Backend",
    short: "Node.js & Supabase",
    detail:
      "Implementing JWT/RBAC security, indexed database queries, and real-time event flows with Node.js, Express, Drizzle ORM, and Supabase.",
    deliverable: "JWT Auth · PostgreSQL · Supabase",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Edge Ship & Scale",
    short: "CI/CD & Telemetry",
    detail:
      "Containerizing services with Docker and shipping zero-downtime builds to Vercel with automated checks and fast global delivery.",
    deliverable: "Docker · GitHub CI · Vercel Edge",
  },
];

export const ProcessStrip = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease }}
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="section-label">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Engineering Pattern
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ivory sm:text-4xl">
            How an idea becomes <span className="accent-text">production software</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-silver">Click or hover any stage</span>
      </motion.div>

      <div className="mb-6 h-1 overflow-hidden rounded-full bg-velvet">
        <motion.div
          animate={{ scaleX: (active + 1) / steps.length }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          style={{ transformOrigin: "0% 50%" }}
          className="h-full rounded-full bg-gradient-to-r from-gold to-cyan will-change-transform"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const isSelected = active === i;
          return (
            <motion.button
              key={s.num}
              type="button"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
              className="relative rounded-2xl border border-gold bg-velvet p-5 text-left transition-colors"
            >
              {isSelected && (
                <motion.span
                  layoutId="process-active"
                  className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-cyan bg-gold/5"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <div className="relative flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold bg-obsidian text-gold">
                  <Icon size={18} />
                </span>
                <span className="font-mono text-xs font-bold text-cyan">{s.num}</span>
              </div>
              <h3 className="relative mt-4 text-base font-bold text-ivory">{s.title}</h3>
              <p className="relative mt-1 font-mono text-xs text-silver">{s.short}</p>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-gold bg-velvet p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={steps[active].num}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease }}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
          >
            <div>
              <span className="font-mono text-xs text-gold">
                Stage {steps[active].num} — {steps[active].title}
              </span>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ivory/90 sm:text-base">
                {steps[active].detail}
              </p>
            </div>
            <span className="tag shrink-0 self-start sm:self-center">
              {steps[active].deliverable}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
