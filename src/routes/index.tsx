import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/PageShell";
import { Particles } from "@/components/Particles";
import { Camera3D } from "@/components/Camera3D";
import hero from "@/assets/hero.jpg";
import pWedding from "@/assets/p-wedding.jpg";
import pFashion from "@/assets/p-fashion.jpg";
import pWildlife from "@/assets/p-wildlife.jpg";
import pNature from "@/assets/p-nature.jpg";
import pEvent from "@/assets/p-event.jpg";
import founder from "@/assets/founder.jpg";
import weddingImg from "@/assets/p-wedding.jpg";
import fashionImg from "@/assets/p-fashion.jpg";
import wildlifeImg from "@/assets/p-wildlife.jpg";

import { Camera, Heart, Sparkles, Award, MapPin, Quote, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smile Studios — Luxury Photography by Santu" },
      { name: "description", content: "Capturing Moments, Creating Memories. Award-winning luxury photography across PAN India by Santu." },
      { property: "og:title", content: "Smile Studios — Luxury Photography" },
      { property: "og:description", content: "Cinematic photography by Santu — weddings, fashion, wildlife & more." },
      { property: "og:image", content: hero },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: hero, fetchpriority: "high" } as never,
    ],
  }),
  component: Home,
});
const categories = [
  {
    t: "Weddings",
    to: "/projects",
    img: weddingImg,
  },
  {
    t: "Fashion",
    to: "/projects",
    img: fashionImg,
  },
  {
    t: "Wildlife",
    to: "/projects",
    img: wildlifeImg,
  },
];


function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise">
        <div className="absolute inset-0">
          <img src={hero} alt="Luxury photographer" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/60" />
        </div>
        <Particles count={50} />

        <div className="relative z-10 mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center pt-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-8"
            >
              <span className="h-px w-12 bg-[var(--gold)]" />
              <span className="text-xs uppercase tracking-[0.4em] text-gold">Est. 2014 · PAN India</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
            >
              Capturing <em className="shimmer-text not-italic">Moments</em>,
              <br />
              Creating <em className="shimmer-text not-italic">Memories</em>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              A cinematic photography studio led by <span className="text-gold">Santu</span> — crafting timeless imagery for weddings, fashion, wildlife and the wild beauty of India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="group relative inline-flex items-center gap-3 bg-[var(--gold)] text-[var(--primary-foreground)] px-8 py-4 text-xs uppercase tracking-[0.3em] hover:glow-gold transition-all duration-500"
              >
                View Portfolio
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-[var(--gold)]/50 text-gold px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-[var(--gold)]/10 transition-all duration-500"
              >
                Book a Session
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 1 }}
              className="mt-16 grid grid-cols-3 gap-8 max-w-md"
            >
              {[
                { n: "500+", l: "Projects" },
                { n: "1000+", l: "Clients" },
                { n: "10+", l: "Years" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl text-gradient-gold">{s.n}</div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="hidden lg:flex justify-center"
          >
            <Camera3D />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground flex flex-col items-center gap-2"
        >
          Scroll
          <span className="block w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent" />
        </motion.div>
      </section>

      {/* Featured strip */}
      <section className="relative py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Signature Work</div>
              <h2 className="font-display text-5xl md:text-6xl">Light, shadow,<br/><em className="text-gradient-gold not-italic">and silence.</em></h2>
            </div>
            <p className="text-muted-foreground text-lg">
              Every frame is a conversation between the subject and the lens. Explore a curated selection of cinematic stories told through stillness.
            </p>
          </div>
         <div className="grid md:grid-cols-3 gap-6">
  {categories.map((c, i) => (
    <motion.div
      key={c.t}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.15, duration: 0.8 }}
      className="relative aspect-[4/5] overflow-hidden rounded-2xl group"
    >
      {/* Background Image */}
      <img
        src={c.img}
        alt={c.t}
        className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition duration-500"></div>

      {/* Gold Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 p-8 z-10">
        <div className="text-xs uppercase tracking-[0.4em] text-gold mb-2">
          0{i + 1}
        </div>

        <h3 className="font-display text-4xl text-white">
          {c.t}
        </h3>

        <Link
          to={c.to}
          className="mt-4 inline-flex items-center gap-2 text-gold uppercase text-xs tracking-[0.3em]"
        >
          Explore →
        </Link>
      </div>
    </motion.div>
  ))}
</div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-32 noise overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">What We Do</div>
            <h2 className="font-display text-5xl md:text-6xl">A full spectrum of <em className="text-gradient-gold not-italic">cinematic services</em></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, t: "Weddings", d: "Timeless storytelling from haldi to vidaai." },
              { icon: Sparkles, t: "Fashion", d: "Editorial campaigns & lookbooks." },
              { icon: Camera, t: "Wildlife", d: "Patience-crafted frames from the wild." },
              { icon: MapPin, t: "Destinations", d: "PAN India & beyond, on call." },
            ].map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="glass-dark p-8 group hover:glow-gold transition-all duration-500"
              >
                <s.icon className="text-gold mb-6" size={28} />
                <h3 className="font-display text-2xl mb-2">{s.t}</h3>
                <p className="text-sm text-muted-foreground">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="relative py-32">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-[var(--gradient-radial-gold)] blur-2xl" />
            <img src={founder} alt="Santu, founder of Smile Studios" className="relative w-full aspect-[4/5] object-cover glass-dark" />
            <div className="absolute -bottom-6 -right-6 glass-dark px-6 py-4 glow-gold">
              <div className="text-xs uppercase tracking-[0.3em] text-gold">Founder</div>
              <div className="font-display text-2xl">Santu</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">The Eye Behind</div>
            <h2 className="font-display text-5xl md:text-6xl mb-6">A decade of <em className="text-gradient-gold not-italic">light chasing</em></h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Santu founded Smile Studios in 2014 with a simple belief — every frame should feel inevitable. From candle-lit weddings in Udaipur to the misty forests of Kaziranga, his work is a study in patience, composition, and trust.
            </p>
            <Link to="/about" className="inline-flex items-center gap-3 text-gold text-xs uppercase tracking-[0.3em] hover:gap-5 transition-all">
              Read the journey <span>→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE GALLERY PREVIEW */}
     <section className="relative py-24 overflow-hidden border-y border-[var(--gold)]/15">
    <div className="flex gap-6 w-max animate-scroll">
      {[...Array(2)]
        .flatMap(() => [pWedding, pFashion, pWildlife, pNature, pEvent])
        .map((src, i) => (
          <div
            key={i}
            className="relative w-[320px] h-[420px] shrink-0 overflow-hidden"
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        ))}
    </div>
  </section>

      {/* TESTIMONIALS */}
      <section className="relative py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Kind Words</div>
            <h2 className="font-display text-5xl md:text-6xl">Loved by <em className="text-gradient-gold not-italic">storytellers</em></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: "Santu didn't just shoot our wedding — he made us feel seen. Every frame is a heirloom.", n: "Ananya & Rohan", r: "Udaipur Wedding" },
              { q: "The fashion editorial exceeded the brief tenfold. Cinematic light, flawless direction.", n: "Maya Kapoor", r: "Creative Director" },
              { q: "From a tiger in Ranthambore to a misty sunrise — Smile Studios delivers magic.", n: "Travel Atlas", r: "Magazine Feature" },
            ].map((t, i) => (
              <motion.div
                key={t.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                className="glass-dark p-8 relative"
              >
                <Quote className="text-gold/50 mb-4" size={32} />
                <p className="text-muted-foreground leading-relaxed mb-6">{t.q}</p>
                <div className="flex gap-1 mb-3">{Array.from({length:5}).map((_,j)=>(<Star key={j} size={14} className="text-gold fill-[var(--gold)]"/>))}</div>
                <div className="font-display text-xl">{t.n}</div>
                <div className="text-xs uppercase tracking-[0.3em] text-gold/70 mt-1">{t.r}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="relative py-24 border-t border-[var(--gold)]/15">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap justify-around items-center gap-10 text-center">
            {["Vogue India", "Awwwards", "Cond&eacute; Nast", "Nat Geo", "Brides Today"].map((b) => (
              <div key={b} className="flex items-center gap-3 text-gold/70 hover:text-gold transition-colors">
                <Award size={20} />
                <span className="font-display text-xl" dangerouslySetInnerHTML={{ __html: b }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-radial-gold)] opacity-50" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-5xl md:text-7xl mb-6"
          >
            Let's create something <em className="text-gradient-gold not-italic">timeless</em>.
          </motion.h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Available across India for weddings, fashion, editorial & destination shoots. Limited dates each season.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-[var(--gold)] text-[var(--primary-foreground)] px-10 py-4 text-xs uppercase tracking-[0.3em] hover:glow-gold transition-all">Book a Session</Link>
            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="border border-[var(--gold)]/50 text-gold px-10 py-4 text-xs uppercase tracking-[0.3em] hover:bg-[var(--gold)]/10 transition-all">WhatsApp Santu</a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
export default Route;