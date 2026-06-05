import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/PageShell";
import { Globe } from "@/components/Globe";

const cities = [
  { name: "Hyderabad", projects: 120, note: "Home Studio" },
  { name: "Bengaluru", projects: 85, note: "Tech & Fashion Hub" },
  { name: "Chennai", projects: 60, note: "Coastal Weddings" },
  { name: "Mumbai", projects: 95, note: "Editorial Capital" },
  { name: "Delhi", projects: 70, note: "Royal Ceremonies" },
  { name: "Kolkata", projects: 45, note: "Heritage Stories" },
  { name: "Pune", projects: 38, note: "Boutique Weddings" },
  { name: "Visakhapatnam", projects: 42, note: "Beach Destinations" },
];

export const Route = createFileRoute("/locations")({
  head: () => ({
    meta: [
      { title: "Locations — Smile Studios · PAN India" },
      { name: "description", content: "Smile Studios covers PAN India — Hyderabad, Bengaluru, Mumbai, Delhi and beyond." },
      { property: "og:title", content: "Locations — Smile Studios" },
      { property: "og:description", content: "PAN India luxury photography coverage." },
      { property: "og:url", content: "/locations" },
    ],
    links: [{ rel: "canonical", href: "/locations" }],
  }),
  component: Locations,
});

function Locations() {
  return (
    <PageShell>
      <section className="pt-40 pb-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-gold">Coverage</div>
          <h1 className="font-display text-6xl md:text-7xl mt-4">PAN India,<br/><em className="text-gradient-gold not-italic">one frame at a time.</em></h1>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">From the shores of Vizag to the heights of Delhi — we travel where the story is.</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{opacity:0, scale:0.9}} whileInView={{opacity:1, scale:1}} viewport={{once:true}} transition={{duration:1.2}}>
            <Globe />
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {cities.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{opacity:0, y:20}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:true}}
                transition={{delay: i*0.05}}
                className="glass p-5 group hover:glow-gold transition-all duration-500 cursor-default"
              >
                <div className="flex items-baseline justify-between">
                  <div className="font-display text-2xl">{c.name}</div>
                  <span className="text-gold">●</span>
                </div>
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-2">{c.note}</div>
                <div className="text-gradient-gold font-display text-3xl mt-3">{c.projects}+</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Projects</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}