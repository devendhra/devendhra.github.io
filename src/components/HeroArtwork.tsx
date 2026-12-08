import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const HeroArtwork = () => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24, mass: 0.5 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24, mass: 0.5 });
  const shiftX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24, mass: 0.5 });
  const shiftY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24, mass: 0.5 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * 16);
    rotateX.set(-py * 16);
    shiftX.set(px * 18);
    shiftY.set(py * 18);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    shiftX.set(0);
    shiftY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ perspective: 1100 }}
      className="relative mx-auto aspect-square w-full max-w-[440px] select-none"
      aria-hidden
    >
      <div
        className="pointer-events-none absolute inset-6 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--c-accent) / 0.28) 0%, rgb(var(--c-accent-2) / 0.16) 42%, transparent 72%)",
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full will-change-transform"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 will-change-transform"
        >
          <svg viewBox="0 0 400 400" className="h-full w-full">
            <defs>
              <linearGradient id="ringGradA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.7" />
                <stop offset="50%" stopColor="rgb(var(--c-accent-2))" stopOpacity="0.15" />
                <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="178"
              fill="none"
              stroke="url(#ringGradA)"
              strokeWidth="1.2"
              strokeDasharray="8 10"
            />
            <circle cx="200" cy="22" r="5" fill="rgb(var(--c-accent-2))" />
            <circle cx="378" cy="200" r="3.5" fill="rgb(var(--c-accent))" />
          </svg>
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute inset-12 will-change-transform"
        >
          <svg viewBox="0 0 400 400" className="h-full w-full">
            <circle
              cx="200"
              cy="200"
              r="164"
              fill="none"
              stroke="rgb(var(--c-accent-2) / 0.35)"
              strokeWidth="1.2"
            />
            <path
              d="M 200 36 A 164 164 0 0 1 364 200"
              fill="none"
              stroke="rgb(var(--c-accent))"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="36" cy="200" r="4.5" fill="rgb(var(--c-accent))" />
          </svg>
        </motion.div>

        <motion.div
          style={{ x: shiftX, y: shiftY }}
          className="absolute inset-0 will-change-transform"
        >
          <svg viewBox="0 0 440 440" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id="isoTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.95" />
                <stop offset="100%" stopColor="rgb(var(--c-accent-2))" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="isoLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0.65" />
                <stop offset="100%" stopColor="rgb(var(--c-surface))" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="isoRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c-accent-2))" stopOpacity="0.55" />
                <stop offset="100%" stopColor="rgb(var(--c-surface))" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="plateFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(var(--c-surface))" stopOpacity="0.96" />
                <stop offset="100%" stopColor="rgb(var(--c-bg))" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id="beamCore" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="rgb(var(--c-accent))" stopOpacity="0" />
                <stop offset="45%" stopColor="rgb(var(--c-accent-2))" stopOpacity="0.65" />
                <stop offset="100%" stopColor="rgb(var(--c-accent))" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Bottom isometric pedestal */}
            <g>
              <polygon
                points="220,248 336,306 220,364 104,306"
                fill="url(#plateFill)"
                stroke="rgb(var(--c-accent) / 0.6)"
                strokeWidth="1.6"
              />
              <polygon
                points="104,306 220,364 220,382 104,324"
                fill="url(#isoLeft)"
                stroke="rgb(var(--c-accent) / 0.45)"
                strokeWidth="1.2"
              />
              <polygon
                points="336,306 220,364 220,382 336,324"
                fill="url(#isoRight)"
                stroke="rgb(var(--c-accent-2) / 0.45)"
                strokeWidth="1.2"
              />
              <polygon
                points="220,264 306,306 220,348 134,306"
                fill="none"
                stroke="rgb(var(--c-accent-2) / 0.35)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </g>

            {/* Vertical energy core */}
            <rect x="216" y="88" width="8" height="222" fill="url(#beamCore)" rx="4" />

            {/* Middle levitating isometric glass deck */}
            <motion.g
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <polygon
                points="220,186 312,232 220,278 128,232"
                fill="url(#plateFill)"
                stroke="rgb(var(--c-accent-2) / 0.8)"
                strokeWidth="1.6"
              />
              <polygon
                points="128,232 220,278 220,290 128,244"
                fill="rgb(var(--c-accent) / 0.35)"
              />
              <polygon
                points="312,232 220,278 220,290 312,244"
                fill="rgb(var(--c-accent-2) / 0.3)"
              />
              {/* Circuit accents on middle deck */}
              <polyline
                points="166,232 220,205 274,232 220,259 166,232"
                fill="rgb(var(--c-accent) / 0.14)"
                stroke="rgb(var(--c-accent))"
                strokeWidth="1.2"
              />
              <circle cx="166" cy="232" r="3" fill="rgb(var(--c-accent-2))" />
              <circle cx="274" cy="232" r="3" fill="rgb(var(--c-accent-2))" />
              <circle cx="220" cy="259" r="3" fill="rgb(var(--c-accent))" />
            </motion.g>

            {/* Top levitating faceted crystal cube */}
            <motion.g
              animate={{ y: [-12, 4, -12] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <polygon
                points="220,96 276,126 220,156 164,126"
                fill="url(#isoTop)"
                stroke="rgb(var(--c-fg) / 0.55)"
                strokeWidth="1.4"
              />
              <polygon
                points="164,126 220,156 220,216 164,186"
                fill="url(#isoLeft)"
                stroke="rgb(var(--c-accent) / 0.7)"
                strokeWidth="1.4"
              />
              <polygon
                points="276,126 220,156 220,216 276,186"
                fill="url(#isoRight)"
                stroke="rgb(var(--c-accent-2) / 0.7)"
                strokeWidth="1.4"
              />
              {/* Inner glowing diamond core */}
              <polygon
                points="220,114 246,128 220,142 194,128"
                fill="rgb(var(--c-fg) / 0.85)"
              />
            </motion.g>

            {/* Floating satellite prisms */}
            <motion.g
              animate={{ y: [6, -8, 6] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            >
              <polygon
                points="96,154 118,166 96,178 74,166"
                fill="url(#isoTop)"
              />
              <polygon points="74,166 96,178 96,198 74,186" fill="url(#isoLeft)" />
              <polygon points="118,166 96,178 96,198 118,186" fill="url(#isoRight)" />
            </motion.g>

            <motion.g
              animate={{ y: [-7, 9, -7] }}
              transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
            >
              <polygon
                points="344,158 364,169 344,180 324,169"
                fill="url(#isoTop)"
              />
              <polygon points="324,169 344,180 344,198 324,187" fill="url(#isoLeft)" />
              <polygon points="364,169 344,180 344,198 364,187" fill="url(#isoRight)" />
            </motion.g>

            {/* Ambient star sparkles */}
            <motion.g
              animate={{ opacity: [0.35, 1, 0.35], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "326px 96px" }}
            >
              <path
                d="M326 84 L329 93 L338 96 L329 99 L326 108 L323 99 L314 96 L323 93 Z"
                fill="rgb(var(--c-accent-2))"
              />
            </motion.g>

            <motion.g
              animate={{ opacity: [1, 0.3, 1], scale: [1.05, 0.9, 1.05] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "118px 104px" }}
            >
              <path
                d="M118 95 L120 102 L127 104 L120 106 L118 113 L116 106 L109 104 L116 102 Z"
                fill="rgb(var(--c-accent))"
              />
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};
