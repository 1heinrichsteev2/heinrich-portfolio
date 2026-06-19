"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { SectionLabel } from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import { SITE } from "@/data/content";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const subject = encodeURIComponent(`Project enquiry from ${name || "your site"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionLabel index="08">Contact</SectionLabel>

      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="font-anton text-5xl leading-none text-white sm:text-7xl">
            Let&apos;s build
            <br />
            <span className="text-gradient-gold">something bold.</span>
          </h2>
          <p className="mt-6 max-w-md font-poppins text-base text-muted">
            Have a project in mind or just want to talk design? Reach out and let&apos;s make it memorable.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${SITE.email}`}
              className="group flex items-center gap-4 font-poppins text-muted transition-colors hover:text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                <Mail className="h-5 w-5" />
              </span>
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="group flex items-center gap-4 font-poppins text-muted transition-colors hover:text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                <Phone className="h-5 w-5" />
              </span>
              {SITE.phone}
            </a>
            <a
              href={SITE.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 font-poppins text-muted transition-colors hover:text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
                <ExternalLink className="h-5 w-5" />
              </span>
              Behance Portfolio
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass rounded-3xl p-8"
        >
          <div className="space-y-5">
            <Field label="Name" value={name} onChange={setName} placeholder="Your name" />
            <Field label="Email" value={email} onChange={setEmail} placeholder="you@email.com" type="email" />
            <div>
              <label className="mb-2 block font-poppins text-xs uppercase tracking-[0.2em] text-muted">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Tell me about your project…"
                className="w-full resize-none rounded-xl border border-white/10 bg-ink/60 px-4 py-3 font-poppins text-sm text-white placeholder:text-muted/60 focus:border-gold focus:outline-none"
              />
            </div>
            <Magnetic
              onClick={handleSend}
              className="w-full rounded-full bg-gold px-7 py-3.5 font-poppins text-sm font-semibold text-ink shadow-glow"
            >
              Send Message
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block font-poppins text-xs uppercase tracking-[0.2em] text-muted">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-ink/60 px-4 py-3 font-poppins text-sm text-white placeholder:text-muted/60 focus:border-gold focus:outline-none"
      />
    </div>
  );
}
