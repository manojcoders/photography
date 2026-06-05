import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
const WhatsApp = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1s-.8.9-1 1.1c-.2.2-.4.2-.7.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1.1 2.8 1.2 3c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.5-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.3-1.3c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3C4.1 14.9 3.5 13.5 3.5 12c0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5-3.8 8.5-8.5 8.5z"/>
  </svg>
);
const items = [
  { href: "https://wa.me/919666050637", label: "WhatsApp", Icon: WhatsApp, color: "#25D366", delay: 0.1 },
  { href: "mailto:santu@smilestudios.in", label: "Email", Icon: Mail, color: "var(--gold)", delay: 0.25 },
  { href: "tel:+919666050637", label: "Call", Icon: Phone, color: "var(--gold)", delay: 0.4 },
];
export function FloatingContact() {
  return (
    <div className="fixed right-5 bottom-6 z-50 flex flex-col gap-3">
      {items.map(({ href, label, Icon, color, delay }) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={label}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay, type: "spring", stiffness: 200, damping: 18 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="group relative"
        >
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-40"
            style={{ background: color }}
          />
          <span
            className="relative flex items-center justify-center w-12 h-12 rounded-full text-black shadow-xl"
            style={{ background: color, boxShadow: `0 8px 30px ${color === "var(--gold)" ? "oklch(0.82 0.16 85 / 50%)" : "rgba(37,211,102,0.5)"}` }}
          >
            <Icon size={20} />
          </span>
          <span className="pointer-events-none absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] glass-dark px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            {label}
          </span>
        </motion.a>
      ))}
    </div>
  );
}