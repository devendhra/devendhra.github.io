import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Code2, Github, Linkedin, Sparkles } from "lucide-react";
import { GITHUB, LEETCODE, LINKEDIN } from "@/data/site";
import { Magnetic } from "./Magnetic";
import { CopyEmailButton } from "./CopyEmailButton";
import { HeroArtwork } from "./HeroArtwork";

const ease = [0.22, 1, 0.36, 1] as const;

const ROLES = [
  "Full-Stack Developer",
  "React.js Developer",
  "Next.js Developer",
  "Frontend Engineer",
  "Backend Developer",
];

const stats = [
  { val: "9.01", label: "CGPA (Up to 6th Sem)" },
  { val: "12+", label: "Shipped Apps" },
  { val: "UI → DB", label: "Full Ownership" },
];

const profiles = [
  { icon: Github, label: "GitHub", href: GITHUB },
  { icon: Linkedin, label: "LinkedIn", href: LINKEDIN },
  { icon: Code2, label: "LeetCode", href: LEETCODE },
];

export const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(-600), { stiffness: 120, damping: 25, mass: 0.6 });
  const y = useSpring(useMotionValue(-600), { stiffness: 120, damping: 25, mass: 0.6 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - 320);
    y.set(e.clientY - r.top - 320);
  };

  return (
    <section id="top" ref={ref} onPointerMove={onMove} className="relative overflow-hidden">
      <motion.div
        aria-hidden
        style={{
          x,
          y,
          background:
            "radial-gradient(circle closest-side, rgb(var(--c-accent) / 0.16), rgb(var(--c-accent-2) / 0.06) 55%, transparent)",
        }}
        className="pointer-events-none absolute left-0 top-0 hidden h-[640px] w-[640px] will-change-transform md:block"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-gold bg-velvet px-4 py-2 font-mono text-xs text-ivory"
          >
            <span className="relative flex h-2 w-2">
              <motion.span
                className="absolute inset-0 rounded-full bg-cyan will-change-transform"
                animate={{ scale: [1, 2.6], opacity: [0.8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
              <span className="relative h-2 w-2 rounded-full bg-cyan" />
            </span>
            Available for Full-Stack Roles
          </motion.div>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-ivory sm:text-5xl lg:text-[3.35rem]">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.1 }}
              className="block"
            >
              Hi, I'm Devendhra
            </motion.span>
            <span
              className="relative mt-1.5 flex h-[1.25em] items-center overflow-hidden"
              style={{ perspective: 700 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIdx]}
                  initial={{ y: "95%", rotateX: -45, opacity: 0 }}
                  animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                  exit={{ y: "-95%", rotateX: 45, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="accent-text inline-block origin-center whitespace-nowrap pb-1 will-change-transform"
                >
                  {ROLES[roleIdx]}.
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <div className="mt-3 flex items-center gap-2">
            {ROLES.map((role, i) => {
              const active = i === roleIdx;
              return (
                <button
                  key={role}
                  type="button"
                  aria-label={`Show role: ${role}`}
                  onClick={() => setRoleIdx(i)}
                  className="group py-1"
                >
                  <span
                    className={`block h-1.5 w-6 origin-left rounded-full transition-transform duration-300 will-change-transform ${
                      active
                        ? "scale-x-100 bg-gradient-to-r from-gold to-cyan"
                        : "scale-x-[0.35] bg-silver/40 group-hover:scale-x-50 group-hover:bg-silver"
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-1 inline-flex items-center gap-1 font-mono text-[11px] text-silver">
              <Sparkles size={11} className="text-gold" /> Auto-cycling
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.35 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
          >
            Engineering fast, scalable web applications with{" "}
            <span className="font-semibold text-ivory">Next.js, React &amp; TypeScript</span> on the frontend and{" "}
            <span className="font-semibold text-ivory">Node.js, Supabase &amp; PostgreSQL</span> on the backend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.5 }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-cyan px-6 py-3 text-sm font-bold text-ink shadow-[0_10px_30px_-8px_rgb(var(--c-accent)/0.55)] transition-opacity hover:opacity-95"
              >
                Explore Selected Work
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <CopyEmailButton />
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.58 }}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            {profiles.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-velvet px-3.5 py-1.5 font-mono text-xs text-silver transition-colors hover:border-cyan hover:text-cyan"
              >
                <Icon size={13} /> {label}
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.65 }}
            className="mt-7 grid max-w-md grid-cols-3 gap-4 border-t border-gold pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-lg font-extrabold text-ivory sm:text-xl">{s.val}</div>
                <div className="font-mono text-[11px] text-silver">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
        >
          <HeroArtwork />
        </motion.div>
      </div>
    </section>
  );
};
