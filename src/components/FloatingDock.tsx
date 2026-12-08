import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp, Briefcase, Cpu, Layers, Mail, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const dockItems = [
  { icon: Briefcase, label: "Work", href: "#work" },
  { icon: Layers, label: "Process", href: "#process" },
  { icon: Cpu, label: "Stack", href: "#stack" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export const FloatingDock = () => {
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 360;
    if (next !== visible) setVisible(next);
  });

  return (
    <motion.aside
      aria-label="Quick navigation dock"
      initial={false}
      animate={{ y: visible ? 0 : 96, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={`fixed inset-x-0 bottom-5 z-40 mx-auto flex w-max items-center gap-1 rounded-full border border-gold bg-velvet/95 p-1.5 shadow-[0_12px_40px_-8px_rgb(var(--c-accent)/0.35)] will-change-transform ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {dockItems.map(({ icon: Icon, label, href }) => (
        <motion.a
          key={href}
          href={href}
          aria-label={label}
          title={label}
          whileHover={{ y: -4, scale: 1.15 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 20 }}
          className="grid h-9 w-9 place-items-center rounded-full text-silver transition-colors hover:bg-obsidian hover:text-gold"
        >
          <Icon size={16} />
        </motion.a>
      ))}

      <span className="mx-0.5 h-5 w-px bg-gold/25" aria-hidden />

      <motion.button
        type="button"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        whileHover={{ y: -4, rotate: 20, scale: 1.15 }}
        whileTap={{ scale: 0.92 }}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
        }}
        className="grid h-9 w-9 place-items-center rounded-full text-gold transition-colors hover:bg-obsidian"
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </motion.button>

      <motion.a
        href="#top"
        aria-label="Back to top"
        title="Back to top"
        whileHover={{ y: -4, scale: 1.15 }}
        whileTap={{ scale: 0.92 }}
        className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink"
      >
        <ArrowUp size={16} />
      </motion.a>
    </motion.aside>
  );
};
