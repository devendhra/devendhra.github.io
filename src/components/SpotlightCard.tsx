import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const GLOW = 400;

interface Props {
  children: ReactNode;
  className?: string;
  lift?: number;
  scale?: number;
  as?: "div" | "article";
}

export const SpotlightCard = ({ children, className = "", lift = 0, scale = 1, as = "div" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 400, damping: 40, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 400, damping: 40, mass: 0.4 });
  const opacity = useMotionValue(0);
  const Comp = as === "article" ? motion.article : motion.div;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - GLOW / 2);
    y.set(e.clientY - r.top - GLOW / 2);
  };

  return (
    <Comp
      ref={ref as never}
      onPointerMove={onMove}
      onPointerEnter={() => opacity.set(1)}
      onPointerLeave={() => opacity.set(0)}
      whileHover={{ y: -lift, scale }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative h-full overflow-hidden rounded-2xl bg-gold/20 p-px will-change-transform"
    >
      <motion.div
        aria-hidden
        style={{
          x,
          y,
          opacity,
          width: GLOW,
          height: GLOW,
          background:
            "radial-gradient(circle closest-side, rgb(var(--c-accent) / 0.95), rgb(var(--c-accent-2) / 0.45) 50%, transparent)",
          transition: "opacity .3s",
        }}
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
      />
      <div className={`relative h-full rounded-[15px] bg-velvet transition-colors duration-300 ${className}`}>
        {children}
      </div>
    </Comp>
  );
};
