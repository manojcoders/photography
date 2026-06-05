import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — Smile Studios" },
      { name: "description", content: "Book a session with Santu at Smile Studios. WhatsApp, email or visit our studio." },
      { property: "og:title", content: "Contact — Smile Studios" },
      { property: "og:description", content: "Book your session today." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <section className="pt-40 pb-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16">
          <motion.div initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:0.8}}>
            <div className="text-xs uppercase tracking-[0.4em] text-gold">Let's Create</div>
            <h1 className="font-display text-6xl md:text-7xl mt-4">Begin a<br/><em className="text-gradient-gold not-italic">conversation.</em></h1>
            <p className="mt-6 text-muted-foreground max-w-md">Tell us about your story. We'll respond within 24 hours with a tailored plan.</p>

            <div className="mt-12 space-y-6">
              <a href="mailto:santu@smilestudios.in" className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:glow-gold transition"><Mail size={18} className="text-gold"/></span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Email</div>
                  <div className="text-gold">santu@smilestudios.in</div>
                </div>
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:glow-gold transition"><Phone size={18} className="text-gold"/></span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Phone</div>
                  <div className="text-gold">+91 96660 50637</div>
                </div>
              </a>
              <a href="https://wa.me/919666050637" className="flex items-center gap-4 group">
                <span className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:glow-gold transition text-gold font-bold">W</span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">WhatsApp</div>
                  <div className="text-gold">Chat with Santu</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full glass flex items-center justify-center"><MapPin size={18} className="text-gold"/></span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Studio</div>
                  <div>Ramabhadradrapuram, Bobbili</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:0.8, delay:0.2}}
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="glass-dark p-8 md:p-10 space-y-6"
          >
            <h2 className="font-display text-3xl">Book a session</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Your Name" name="name" />
              <Field label="Email" name="email" type="email" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Phone" name="phone" />
              <Field label="Event Date" name="date" type="date" />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Type</label>
              <select className="mt-2 w-full bg-transparent border-b border-[var(--gold)]/30 py-3 text-foreground focus:outline-none focus:border-[var(--gold)]">
                {["Wedding","Fashion","Wildlife","Nature","Events","Other"].map(t => <option key={t} className="bg-background">{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Tell us your story</label>
              <textarea rows={4} className="mt-2 w-full bg-transparent border-b border-[var(--gold)]/30 py-3 focus:outline-none focus:border-[var(--gold)] resize-none" />
            </div>
            <button type="submit" className="w-full bg-[var(--gold)] text-[var(--primary-foreground)] py-4 text-xs uppercase tracking-[0.3em] hover:glow-gold transition">
              {sent ? "Thank you — we'll be in touch" : "Send Inquiry"}
            </button>
          </motion.form>
        </div>
      </section>

      {/* Map */}
      <section className="pb-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="aspect-[21/9] glass-dark overflow-hidden relative">
            <iframe
              title="Studio location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=83.52,18.52,83.58,18.58&layer=mapnik&marker=18.55,83.55https://www.openstreetmap.org/search?query=Ramabhadrapuram%20Vizianagaram%20Andhra%20Pradesh"
              className="w-full h-full grayscale contrast-125 invert opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} required
        className="mt-2 w-full bg-transparent border-b border-[var(--gold)]/30 py-3 text-foreground focus:outline-none focus:border-[var(--gold)] transition" />
    </div>
  );
}