import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const items = [
  "NEXT.JS APP ROUTER",
  "TYPESCRIPT",
  "NODE.JS & EXPRESS",
  "SCALABLE REST APIS",
  "POSTGRESQL & SUPABASE",
  "ZERO-LAG 60FPS MOTION",
  "CLEAN ARCHITECTURE",
];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

export const MarqueeStrip = () => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.5], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-1200, 1200], [6, -6]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    const vf = velocityFactor.get();
    if (vf < -0.1) direction.current = -1;
    else if (vf > 0.1) direction.current = 1;

    const moveBy = direction.current * -3.2 * (delta / 1000) * (1 + Math.min(Math.abs(vf), 4));
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-gold bg-velvet/70 py-3.5 select-none"
    >
      <motion.div style={{ x, skewX }} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="inline-flex items-center gap-8 font-mono text-xs tracking-[0.22em] text-silver"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
