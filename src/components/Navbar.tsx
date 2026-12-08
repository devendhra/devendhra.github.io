import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { RESUME, triggerResumeDownload } from "@/data/site";
import { useTheme } from "./ThemeProvider";

const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 px-4 pt-3"
    >
      <motion.div
        aria-hidden
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-gold via-cyan to-gold will-change-transform"
      />
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-gold bg-velvet/95 px-4 shadow-[0_8px_32px_-12px_rgb(var(--c-accent)/0.25)] transition-colors duration-300 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5 font-bold tracking-tight text-ivory">
          <motion.span
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-gold to-cyan font-mono text-xs font-extrabold text-ink"
          >
            D
          </motion.span>
          <span>
            devendhra<span className="text-gold">.me</span>
          </span>
        </a>

        <div
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={() => setHovered(l.href)}
              className="relative rounded-full px-3.5 py-1.5 text-sm font-medium text-silver transition-colors hover:text-ivory"
            >
              {hovered === l.href && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 -z-10 rounded-full border border-gold bg-obsidian"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-gold bg-obsidian px-3 font-mono text-xs font-medium text-ivory transition-colors hover:border-cyan"
          >
            <span className="relative h-4 w-4">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 450, damping: 24 }}
                  className="absolute inset-0 grid place-items-center text-gold"
                >
                  {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="hidden sm:inline">{theme === "dark" ? "Dark" : "Light"}</span>
          </motion.button>

          <motion.a
            href={RESUME}
            target="_blank"
            rel="noreferrer"
            onClick={triggerResumeDownload}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ink transition-opacity hover:opacity-90 sm:text-sm"
          >
            Resume
          </motion.a>
        </div>
      </nav>
    </motion.header>
  );
};
