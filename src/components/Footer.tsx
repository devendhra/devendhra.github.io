import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { AlertCircle, CheckCircle2, Code2, Github, Linkedin, MapPin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { EMAIL, GITHUB, LEETCODE, LINKEDIN } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Magnetic } from "./Magnetic";
import { SpotlightCard } from "./SpotlightCard";

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICE_ID = "service_xfege24";
const OWNER_TEMPLATE_ID = "template_fedq4sq";
const AUTO_REPLY_TEMPLATE_ID = "template_iiwl7aq";
const PUBLIC_KEY = "GyyNr5F7em_VxFkMw";

const social = [
  { icon: Github, href: GITHUB, label: "GitHub" },
  { icon: Linkedin, href: LINKEDIN, label: "LinkedIn" },
  { icon: Code2, href: LEETCODE, label: "LeetCode" },
];

const formatIST = () =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

export const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(-500), { stiffness: 130, damping: 28, mass: 0.6 });
  const y = useSpring(useMotionValue(-500), { stiffness: 130, damping: 28, mass: 0.6 });
  const [time, setTime] = useState(formatIST);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatIST()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - 260);
    y.set(e.clientY - r.top - 260);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    try {
      await emailjs.send(SERVICE_ID, OWNER_TEMPLATE_ID, payload, PUBLIC_KEY);
      await emailjs.send(SERVICE_ID, AUTO_REPLY_TEMPLATE_ID, payload, PUBLIC_KEY);
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer
      id="contact"
      ref={ref}
      onPointerMove={onMove}
      className="relative scroll-mt-20 overflow-hidden border-t border-gold pb-16"
    >
      <motion.div
        aria-hidden
        style={{
          x,
          y,
          background:
            "radial-gradient(circle closest-side, rgb(var(--c-accent) / 0.16), rgb(var(--c-accent-2) / 0.06) 55%, transparent)",
        }}
        className="pointer-events-none absolute left-0 top-0 hidden h-[520px] w-[520px] will-change-transform md:block"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Left: Heading & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease }}
          >
            <p className="section-label">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Get in Touch
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-ivory sm:text-5xl">
              {["Let's", "Build", "Something", "Remarkable"].map((word, i) => (
                <span
                  key={word}
                  className="mr-[0.25em] inline-block overflow-hidden pb-1.5 align-bottom last:mr-0"
                >
                  <motion.span
                    initial={{ y: 36, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease, delay: 0.08 + i * 0.09 }}
                    className={`inline-block will-change-transform ${i >= 2 ? "accent-text" : ""}`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>
            <p className="mt-4 max-w-md text-silver leading-relaxed">
              Have a project in mind, an internship, or a full-stack engineering role to discuss? Send a direct message or connect below.
            </p>

            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-silver">
              <MapPin size={14} className="text-cyan" />
              <span>Chennai, India · {EMAIL}</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <CopyEmailButton className="!border-0 !bg-gradient-to-r !from-gold !to-cyan !text-ink shadow-[0_10px_30px_-8px_rgb(var(--c-accent)/0.55)] hover:opacity-95 [&_span]:!text-ink" />
              </Magnetic>
              {social.map(({ icon: Icon, href, label }) => (
                <Magnetic key={label} strength={0.22}>
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full border border-gold bg-velvet px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:border-cyan hover:text-cyan"
                  >
                    <Icon size={16} /> {label}
                  </motion.a>
                </Magnetic>
              ))}
            </div>
          </motion.div>

          {/* Right: EmailJS Direct Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease, delay: 0.12 }}
          >
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-silver">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        if (status !== "idle") setStatus("idle");
                        setFormData((p) => ({ ...p, name: e.target.value }));
                      }}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-gold bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-cyan focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-silver">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        if (status !== "idle") setStatus("idle");
                        setFormData((p) => ({ ...p, email: e.target.value }));
                      }}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-gold bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-cyan focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-silver">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      if (status !== "idle") setStatus("idle");
                      setFormData((p) => ({ ...p, message: e.target.value }));
                    }}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-xl border border-gold bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-silver/50 focus:border-cyan focus:outline-none transition-colors"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-cyan px-6 py-3.5 text-sm font-bold text-ink shadow-[0_10px_30px_-8px_rgb(var(--c-accent)/0.5)] transition-opacity hover:opacity-95 disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                        className="h-4 w-4 rounded-full border-2 border-ink/30 border-t-ink will-change-transform"
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </motion.button>

                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2 rounded-xl border border-cyan/50 bg-obsidian px-4 py-3 text-xs text-ivory"
                    >
                      <CheckCircle2 size={16} className="shrink-0 text-cyan" />
                      <span>Message sent! An auto-reply confirmation is on its way to your inbox.</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2 rounded-xl border border-gold bg-obsidian px-4 py-3 text-xs text-ivory"
                    >
                      <AlertCircle size={16} className="shrink-0 text-gold" />
                      <span>Failed to send message right now. Please try again or use Copy Email.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-2 border-t border-gold pt-6 font-mono text-xs text-silver/75 sm:flex-row">
          <span>© {new Date().getFullYear()} Devendhra A · Crafted at 60fps</span>
          <span>Chennai, India · {time} IST</span>
        </div>
      </div>
    </footer>
  );
};
