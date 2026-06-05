import { motion } from "framer-motion";

const cities = [
  { name: "Hyderabad", x: 50, y: 60 },
  { name: "Bengaluru", x: 48, y: 70 },
  { name: "Chennai", x: 56, y: 72 },
  { name: "Mumbai", x: 38, y: 55 },
  { name: "Delhi", x: 48, y: 35 },
  { name: "Kolkata", x: 70, y: 50 },
  { name: "Pune", x: 42, y: 58 },
  { name: "Visakhapatnam", x: 62, y: 60 },
];

export function Globe() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[480px] md:h-[480px] mx-auto" style={{ perspective: 1400 }}>
      <div className="absolute inset-0 rounded-full bg-[var(--gradient-radial-gold)] blur-3xl" />
      <motion.div
        className="absolute inset-0 rounded-full glass-dark"
        animate={{ rotateY: 360 }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
        style={{
          transformStyle: "preserve-3d",
          background:
            "radial-gradient(circle at 30% 30%, oklch(0.25 0.04 60) 0%, oklch(0.08 0 0) 70%)",
          boxShadow:
            "inset -30px -30px 80px rgba(0,0,0,0.8), inset 20px 20px 60px oklch(0.82 0.16 85 / 20%), 0 0 80px oklch(0.82 0.16 85 / 30%)",
        }}
      >
        {/* Meridians */}
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <div
            key={deg}
            className="absolute inset-0 rounded-full border border-[var(--gold)]/15"
            style={{ transform: `rotateY(${deg}deg)` }}
          />
        ))}
        {/* Parallels */}
        {[-60, -30, 0, 30, 60].map((deg) => (
          <div
            key={deg}
            className="absolute left-0 right-0 border-t border-[var(--gold)]/15"
            style={{
              top: `${50 + deg * 0.5}%`,
              transform: `rotateX(80deg)`,
            }}
          />
        ))}
      </motion.div>

      {/* India pins (front overlay, not rotating, glowing) */}
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {cities.map((a, i) =>
            cities.slice(i + 1).map((b, j) => (
              <line
                key={`${i}-${j}`}
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke="oklch(0.82 0.16 85 / 0.25)"
                strokeWidth="0.15"
                strokeDasharray="0.6 0.6"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="-4" dur={`${3 + (i+j)%3}s`} repeatCount="indefinite"/>
              </line>
            ))
          )}
        </svg>
        {cities.map((c) => (
          <div key={c.name} className="absolute group" style={{ left: `${c.x}%`, top: `${c.y}%`, transform: "translate(-50%,-50%)" }}>
            <span className="block w-2 h-2 rounded-full bg-[var(--gold)] glow-gold animate-pulse" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-[0.2em] text-gold whitespace-nowrap opacity-0 group-hover:opacity-100 transition glass-dark px-2 py-1">{c.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}