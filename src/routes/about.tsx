import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/PageShell";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Santu — Smile Studios" },
      { name: "description", content: "Meet Santu, the visionary behind Smile Studios. A decade of cinematic luxury photography across India." },
      { property: "og:title", content: "About — Smile Studios" },
      { property: "og:description", content: "A decade of cinematic photography by Santu." },
      { property: "og:image", content: founder },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const timeline = [
  { year: "2014", t: "The First Frame", d: "Santu picks up a borrowed DSLR and shoots his first wedding in Hyderabad." },
  { year: "2016", t: "Studio Founded", d: "Smile Studios opens its doors with a vision: cinematic, timeless storytelling." },
  { year: "2019", t: "PAN India", d: "Expansion to Mumbai, Delhi & Bengaluru. First international destination wedding." },
  { year: "2021", t: "Awarded", d: "Recognised among India's top 50 luxury wedding photographers." },
  { year: "2024", t: "Beyond the Frame", d: "Launch of fashion, wildlife & editorial divisions. 1000+ clients served." },
];

function About() {
  return (
    <PageShell>
      <section className="relative pt-40 pb-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{opacity:0, x:-30}} animate={{opacity:1, x:0}} transition={{duration:1}}>
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-6">The Story</div>
            <h1 className="font-display text-6xl md:text-7xl leading-[0.95]">
              A decade behind<br/><em className="text-gradient-gold not-italic">the lens.</em>
            </h1>
            <p className="mt-8 text-muted-foreground text-lg leading-relaxed">
              Smile Studios was born from a single conviction — that every life is a film waiting to be remembered. Founded by <span className="text-gold">Santu</span>, the studio has spent over ten years crafting the visual language of weddings, fashion and the wild Indian outdoors.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our approach is patient, painterly and devoutly cinematic. We don't chase trends — we chase light.
            </p>
          </motion.div>

          <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{duration:1.2}} className="relative">
            <div className="absolute -inset-4 bg-[var(--gradient-radial-gold)] blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden glass-dark glow-gold">
              <img src={founder} alt="Santu — Founder" loading="lazy" className="w-full h-full object-cover" width={1024} height={1280} />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="font-display text-3xl">Santu</div>
                <div className="text-xs uppercase tracking-[0.3em] text-gold">Founder · Director of Photography</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 border-y border-[var(--gold)]/15">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-12">
          {[
            { n: "500+", l: "Projects Delivered" },
            { n: "1000+", l: "Happy Clients" },
            { n: "10+", l: "Years of Craft" },
          ].map((s, i) => (
            <motion.div
              key={s.l}
              initial={{opacity:0, y:30}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
              transition={{delay: i*0.15}}
              className="text-center"
            >
              <div className="font-display text-7xl md:text-8xl text-gradient-gold">{s.n}</div>
              <div className="text-xs uppercase tracking-[0.4em] text-muted-foreground mt-2">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-20">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Journey</div>
            <h2 className="font-display text-5xl md:text-6xl">A timeline of light.</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--gold)]/40 to-transparent" />
            {timeline.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{opacity:0, y:30}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:true}}
                transition={{duration:0.6}}
                className={`relative grid grid-cols-2 gap-12 mb-16 ${i%2 ? "" : ""}`}
              >
                <div className={`${i%2 ? "" : "text-right pr-12"} ${i%2 ? "col-start-2 pl-12" : ""}`}>
                  <div className="font-display text-4xl text-gradient-gold">{m.year}</div>
                  <h3 className="font-display text-2xl mt-2">{m.t}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{m.d}</p>
                </div>
                <div className="absolute left-1/2 top-2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--gold)] glow-gold" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}