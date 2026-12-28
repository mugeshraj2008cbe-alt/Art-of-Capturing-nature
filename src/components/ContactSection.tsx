"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Instagram, Mail, Send } from "lucide-react";
import { SITE } from "@/lib/site";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-gold/10 bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-gold/[0.06] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Primary Instagram Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="text-[10px] font-medium tracking-[0.34em] text-gold uppercase">
                Connect & Enquiries
              </span>
            </div>

            <h2 className="font-serif text-4xl leading-[1.06] font-light text-ivory sm:text-5xl lg:text-6xl">
              Let&apos;s Create{" "}
              <span className="italic text-gold-soft">Something Beautiful.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-ivory/70 sm:text-[15px]">
              For print enquiries, creative collaborations, licensing, or
              general photography conversations, reach out directly through
              Instagram—our primary contact channel.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <MagneticButton
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="OPEN"
                className="group inline-flex items-center justify-center gap-3 bg-gold px-7 py-4 text-[11px] font-semibold tracking-[0.24em] text-midnight uppercase transition-all duration-300 hover:bg-gold-soft"
              >
                <Instagram className="h-4 w-4" />
                <span>Message on Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="OPEN"
                className="inline-flex items-center justify-center gap-2.5 border border-gold/40 bg-midnight/50 px-6 py-4 text-[11px] font-medium tracking-[0.22em] text-gold uppercase transition-colors hover:border-gold hover:bg-gold/10"
              >
                <span>Follow {SITE.instagramHandle}</span>
              </MagneticButton>
            </div>

            {/* Direct details block */}
            <div className="mt-10 space-y-4 border-t border-gold/15 pt-8">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold">
                  <Instagram className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] tracking-[0.24em] text-muted uppercase">
                    Primary Channel
                  </p>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ivory transition-colors hover:text-gold"
                  >
                    instagram.com/artof_capturingnature
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] tracking-[0.24em] text-muted uppercase">
                    Email (Editable Placeholder)
                  </p>
                  <a
                    href={`mailto:${SITE.emailPlaceholder}`}
                    className="text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {SITE.emailPlaceholder}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Optional Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="border border-gold/20 bg-midnight/75 p-7 shadow-[0_30px_70px_-28px_rgba(0,0,0,0.95)] sm:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-gold/15 pb-4">
                <h3 className="font-serif text-2xl text-ivory">
                  Quick Enquiry Note
                </h3>
                <span className="text-[9px] tracking-[0.26em] text-gold uppercase">
                  Optional
                </span>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
                  <h4 className="mt-4 font-serif text-2xl text-ivory">
                    Message Ready to Share
                  </h4>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ivory/68">
                    Thank you, {name}. This static portfolio preview does not
                    auto-send email yet—please send your enquiry directly on
                    Instagram for the fastest reply.
                  </p>
                  <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                      href={SITE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gold px-6 py-3 text-[10px] font-semibold tracking-[0.24em] text-midnight uppercase transition-colors hover:bg-gold-soft"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>Open Instagram DM</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="px-4 py-2 text-[10px] tracking-[0.22em] text-muted uppercase transition-colors hover:text-ivory"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-medium tracking-[0.24em] text-gold/85 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-2 w-full border border-ivory/15 bg-charcoal/60 px-4 py-3 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-medium tracking-[0.24em] text-gold/85 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-ivory/15 bg-charcoal/60 px-4 py-3 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] font-medium tracking-[0.24em] text-gold/85 uppercase"
                    >
                      Enquiry Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Prints, collaboration, licensing, or a quick note..."
                      className="mt-2 w-full resize-none border border-ivory/15 bg-charcoal/60 px-4 py-3 text-sm text-ivory placeholder:text-muted/60 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 border border-gold/60 bg-gold/10 px-6 py-4 text-[11px] font-medium tracking-[0.24em] text-gold uppercase transition-all duration-300 hover:bg-gold hover:text-midnight"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Prepare Enquiry</span>
                  </button>
                  <p className="text-center text-[10px] tracking-[0.12em] text-muted">
                    Prefer an instant reply? Use Instagram DM above.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
