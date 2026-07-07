import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Loader2, ArrowRight } from "lucide-react";
import { HOSPITAL } from "../data";
import { RevealText, Reveal, ParallaxWord } from "./anim";

const API = `${import.meta.env.VITE_BACKEND_URL}/api`;
const empty = { name: "", email: "", phone: "", subject: "", message: "" };

export const Contact = () => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill name, email and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent — we'll be in touch soon.");
      setForm(empty);
    } catch {
      toast.error("Could not send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "bg-transparent border-b border-taupe px-0 py-3 w-full focus:outline-none focus:border-forest transition-colors placeholder:text-slate/50 text-ink";

  const info = [
    { icon: MapPin, label: "Visit", value: HOSPITAL.address },
    { icon: Phone, label: "Reception", value: HOSPITAL.phone, href: `tel:${HOSPITAL.phone}` },
    { icon: Mail, label: "Email", value: HOSPITAL.email, href: `mailto:${HOSPITAL.email}` },
    { icon: Clock, label: "Hours", value: `${HOSPITAL.hours} · Emergency 24/7` },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      {/* <ParallaxWord text="GET IN TOUCH" className="text-forest/[0.04]" speed={110} /> */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 md:gap-24">
        <div>
          <Reveal><span className="text-xs tracking-widest2 uppercase text-forest font-semibold">Get in Touch</span></Reveal>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl leading-tight tracking-tight text-ink font-medium">
            <RevealText text="We would love to hear from you." />
          </h2>

          <div className="mt-12 space-y-8">
            {info.map((it) => {
              const Icon = it.icon;
              const inner = (
                <div className="flex items-start gap-5 group">
                  <Icon size={20} strokeWidth={1.5} className="text-forest mt-1 shrink-0" />
                  <div className="border-b border-border pb-6 w-full">
                    <div className="text-[11px] uppercase tracking-widest2 text-taupe">{it.label}</div>
                    <div className="mt-1 text-ink group-hover:text-forest transition-colors leading-relaxed">{it.value}</div>
                  </div>
                </div>
              );
              return it.href ? (
                <a key={it.label} href={it.href} data-testid={`contact-info-${it.label}`}>{inner}</a>
              ) : (
                <div key={it.label} data-testid={`contact-info-${it.label}`}>{inner}</div>
              );
            })}
          </div>

          <a
            href={`tel:${HOSPITAL.emergency}`}
            data-testid="contact-emergency-button"
            className="mt-10 inline-flex items-center gap-3 bg-crimson text-sand px-7 py-4 text-sm font-semibold tracking-wide hover:bg-crimson-hover transition-colors"
          >
            <Phone size={16} /> 24/7 Emergency · {HOSPITAL.emergency}
          </a>

          <div className="mt-10 overflow-hidden h-56 border border-border">
            <iframe
              title="RMH Hospital Location"
              src={HOSPITAL.mapEmbed}
              className="w-full h-full border-0 grayscale contrast-[1.05]"
              loading="lazy"
              data-testid="contact-map"
            />
          </div>
        </div>

        <form onSubmit={submit} className="bg-white p-8 md:p-12 border border-border" data-testid="contact-form">
          <h3 className="font-serif text-3xl text-ink font-medium">Send a message</h3>
          <p className="mt-2 text-sm text-slate">Our team responds within one working day.</p>
          <div className="mt-8 space-y-7">
            <div className="grid sm:grid-cols-2 gap-7">
              <input data-testid="contact-name" className={inputCls} placeholder="Full name *" value={form.name} onChange={set("name")} />
              <input data-testid="contact-phone" className={inputCls} placeholder="Phone" value={form.phone} onChange={set("phone")} />
            </div>
            <input data-testid="contact-email" type="email" className={inputCls} placeholder="Email address *" value={form.email} onChange={set("email")} />
            <input data-testid="contact-subject" className={inputCls} placeholder="Subject" value={form.subject} onChange={set("subject")} />
            <textarea data-testid="contact-message" className={inputCls + " resize-none"} rows={4} placeholder="How can we help you? *" value={form.message} onChange={set("message")} />
            <button
              type="submit"
              disabled={loading}
              data-testid="contact-submit-button"
              className="w-full inline-flex items-center justify-center gap-3 bg-forest text-sand py-4 text-sm font-semibold tracking-wide transition-all hover:bg-forest-hover disabled:opacity-60"
            >
              {loading ? <><Loader2 className="animate-spin" size={16} /> Sending…</> : <>Send Message <ArrowRight size={16} /></>}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
