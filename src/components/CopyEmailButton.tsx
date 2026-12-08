import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { EMAIL } from "@/data/site";

export const CopyEmailButton = ({ label = "Copy Email", className = "" }: { label?: string; className?: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const el = document.createElement("textarea");
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <motion.button
      type="button"
      onClick={copy}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2 rounded-full border border-gold bg-velvet px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-gold/50 ${className}`}
    >
      <span className="relative h-4 w-4">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "check" : "copy"}
            className="absolute inset-0 text-gold"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            {copied ? <Check size={16} strokeWidth={3} /> : <Copy size={16} />}
          </motion.span>
        </AnimatePresence>
      </span>
      {copied ? "Copied!" : label}
    </motion.button>
  );
};
