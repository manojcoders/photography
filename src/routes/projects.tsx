import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import wedding from "@/assets/p-wedding.jpg";
import fashion from "@/assets/p-fashion.jpg";
import wildlife from "@/assets/p-wildlife.jpg";
import nature from "@/assets/p-nature.jpg";
import event from "@/assets/p-event.jpg";

type Cat = "All" | "Wedding" | "Fashion" | "Wildlife" | "Nature" | "Events";

const projects = [
  { id: 1, title: "The Royal Vows", cat: "Wedding", img: wedding, loc: "Udaipur", year: 2024 },
  { id: 2, title: "Midnight Couture", cat: "Fashion", img: fashion, loc: "Mumbai", year: 2024 },
  { id: 3, title: "The Stalker", cat: "Wildlife", img: wildlife, loc: "Ranthambore", year: 2023 },
  { id: 4, title: "Above the Clouds", cat: "Nature", img: nature, loc: "Himalayas", year: 2023 },
  { id: 5, title: "Festival of Light", cat: "Events", img: event, loc: "Hyderabad", year: 2024 },
  { id: 6, title: "Golden Hour", cat: "Wedding", img: wedding, loc: "Goa", year: 2024 },
  { id: 7, title: "Editorial Noir", cat: "Fashion", img: fashion, loc: "Delhi", year: 2023 },
  { id: 8, title: "Wild Bengal", cat: "Wildlife", img: wildlife, loc: "Sundarbans", year: 2022 },
] as const;

const cats: Cat[] = ["All", "Wedding", "Fashion", "Wildlife", "Nature", "Events"];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Smile Studios" },
      { name: "description", content: "A masonry portfolio of weddings, fashion, wildlife and editorial work by Smile Studios." },
      { property: "og:title", content: "Projects — Smile Studios" },
      { property: "og:description", content: "Cinematic photography across India." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

function Projects() {
  const [active, setActive] = useState<Cat>("All");
  const [open, setOpen] = useState<(typeof projects)[number] | null>(null);
  const list = projects.filter((p) => active === "All" || p.cat === active);

  return (
    <PageShell>
      <section className="pt-40 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Portfolio</div>
          <h1 className="font-display text-6xl md:text-7xl">Selected <em className="text-gradient-gold not-italic">Works</em>.</h1>
          <p className="mt-6 text-muted-foreground max-w-xl">A living archive of the moments we've been entrusted with.</p>

          <div className="mt-12 flex flex-wrap gap-3">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 text-xs uppercase tracking-[0.3em] border transition-all duration-500 ${
                  active === c
                    ? "bg-[var(--gold)] text-[var(--primary-foreground)] border-[var(--gold)] glow-gold"
                    : "border-[var(--gold)]/30 text-muted-foreground hover:text-gold hover:border-[var(--gold)]/60"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            <AnimatePresence>
              {list.map((p, i) => (
                <motion.button
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: (i % 6) * 0.05 }}
                  onClick={() => setOpen(p)}
                  className={`relative block w-full break-inside-avoid overflow-hidden group glass-dark ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`}
                >
                  <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                  <div className="absolute inset-0 ring-0 group-hover:ring-1 ring-inset ring-[var(--gold)]/60 transition" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                    <div className="text-[10px] uppercase tracking-[0.4em] text-gold">{p.cat}</div>
                    <div className="font-display text-2xl mt-1">{p.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{p.loc} · {p.year}</div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-dark max-w-5xl w-full max-h-[90vh] overflow-hidden grid md:grid-cols-[2fr_1fr]"
            >
              <img src={open.img} alt={open.title} className="w-full h-full object-cover max-h-[90vh]" />
              <div className="p-8 flex flex-col">
                <div className="text-xs uppercase tracking-[0.4em] text-gold">{open.cat}</div>
                <h2 className="font-display text-4xl mt-2">{open.title}</h2>
                <div className="text-sm text-muted-foreground mt-1">{open.loc} · {open.year}</div>
                <p className="mt-6 text-muted-foreground leading-relaxed">A bespoke project crafted in collaboration with our clients — every frame composed with intention, every edit a love letter to the moment.</p>
                <button onClick={() => setOpen(null)} className="mt-auto self-start text-xs uppercase tracking-[0.3em] text-gold border-b border-[var(--gold)]/40 pb-1 hover:border-[var(--gold)]">Close</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}