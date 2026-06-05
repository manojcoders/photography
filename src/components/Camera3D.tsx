import { motion } from "framer-motion";

/** Pure-CSS 3D camera badge — continuously rotates */
export function Camera3D() {
  return (
    <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px]" style={{ perspective: 1200 }}>
      <div className="absolute inset-0 rounded-full bg-[var(--gradient-radial-gold)] blur-2xl" />
      <motion.div
        className="absolute inset-0"
        animate={{ rotateY: 360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Rotating rings */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-[var(--gold)]/40"
            style={{
              transform: `rotateX(${70 + i * 8}deg) rotateZ(${i * 30}deg)`,
            }}
          />
        ))}
        {/* Camera body */}
        <div
          className="absolute left-1/2 top-1/2 w-44 h-32 md:w-56 md:h-40 -translate-x-1/2 -translate-y-1/2 rounded-xl glass-dark glow-gold flex items-center justify-center"
          style={{ transform: "translate(-50%,-50%) translateZ(40px)" }}
        >
          <div className="absolute top-2 right-3 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <div className="absolute top-2 left-3 text-[10px] uppercase tracking-[0.3em] text-gold">Smile</div>
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-[var(--gold)]/60 flex items-center justify-center">
            <div className="absolute inset-2 rounded-full border border-[var(--gold)]/40" />
            <div className="absolute inset-5 rounded-full bg-gradient-to-br from-[var(--gold)] to-[var(--gold-deep)] glow-gold" />
            <div className="absolute inset-7 rounded-full bg-black" />
            <div className="absolute inset-9 rounded-full bg-[var(--gold)]/20" />
          </div>
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-3 bg-[var(--gold)]/30 rounded-t-md border-x border-t border-[var(--gold)]/40" />
        </div>
      </motion.div>
    </div>
  );
}