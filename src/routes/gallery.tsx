import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import wedding from "@/assets/p-wedding.jpg";
import fashion from "@/assets/p-fashion.jpg";
import wildlife from "@/assets/p-wildlife.jpg";
import nature from "@/assets/p-nature.jpg";
import event from "@/assets/p-event.jpg";
import hero from "@/assets/hero.jpg";

const images = [hero, wedding, fashion, wildlife, nature, event, wedding, fashion, nature, wildlife];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Smile Studios" },
      { name: "description", content: "An infinite cinematic carousel of work by Smile Studios." },
      { property: "og:title", content: "Gallery — Smile Studios" },
      { property: "og:description", content: "Smooth cinematic gallery." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <PageShell>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-gold">Gallery</div>
          <h1 className="font-display text-6xl md:text-7xl mt-4">An <em className="text-gradient-gold not-italic">infinite</em> archive.</h1>
        </div>
      </section>

      {/* Infinite marquee carousel */}
      <section className="relative overflow-hidden py-8">
        <div className="flex gap-6 animate-[marquee_40s_linear_infinite]" style={{ width: "max-content" }}>
          {[...images, ...images].map((src, i) => (
            <button
              key={i}
              onClick={() => setLightbox(src)}
              className="relative shrink-0 w-[280px] md:w-[380px] aspect-[3/4] overflow-hidden glass-dark group"
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-inset ring-[var(--gold)]/60 transition" />
            </button>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      </section>

      {/* Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.05 }}
              onClick={() => setLightbox(src)}
              className={`relative overflow-hidden glass-dark group ${i % 5 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-square"}`}
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition" />
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              src={lightbox} alt="" className="max-h-[90vh] max-w-[90vw] object-contain glow-gold"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}