import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, Linkedin, Github, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "../lightswind/input";
import { Textarea } from "../lightswind/textarea";
import { Button } from "../lightswind/button";
import {
  ADRESSE,
  EMAIL,
  EMAIL_URL,
  GITHUB_URL,
  LIEN_EXTERNE,
  LINKEDIN_URL,
  MAPS_URL,
  TELEPHONE,
  VILLE,
  WHATSAPP_URL,
} from "../../data/contact";

/**
 * Le site est statique : l'envoi passe par FormSubmit, qui transfère chaque
 * message à EMAIL. Le tout premier envoi déclenche un email d'activation à
 * confirmer une fois ; ensuite les messages arrivent directement.
 * Le champ `email` sert d'adresse de réponse : « Répondre » écrit au visiteur.
 */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

type Statut = "repos" | "envoi" | "envoye" | "erreur";

const champ =
  "rounded-xl py-3 px-4 bg-foreground/5 border-foreground/10 text-foreground focus-visible:ring-primary placeholder:text-muted-foreground/50";

export const ContactSection = () => {
  const [statut, setStatut] = useState<Statut>("repos");

  const envoyer = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const donnees = Object.fromEntries(new FormData(form));

    setStatut("envoi");
    try {
      const reponse = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...donnees,
          _subject: `Portfolio — nouveau message de ${donnees.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const resultat = await reponse.json().catch(() => null);
      // FormSubmit répond 200 même en cas de refus : le verdict est dans `success`.
      if (!reponse.ok || String(resultat?.success) !== "true") {
        throw new Error(resultat?.message ?? `HTTP ${reponse.status}`);
      }
      form.reset();
      setStatut("envoye");
    } catch (erreur) {
      // La raison exacte (activation en attente, réseau bloqué…) reste lisible dans la console.
      console.error("Envoi du formulaire impossible :", erreur);
      setStatut("erreur");
    }
  };

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="glass-panel p-8 md:p-12 rounded-[3rem] border border-foreground/10 relative overflow-hidden"
      >
        {/* Background Gradients */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#8b5cf6]/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row gap-12 md:gap-24">
          
          {/* Contact Info */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Let's <span className="text-gradient-primary">Connect</span>
              </h2>
              <p className="text-muted-foreground">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities
                to be part of your vision.
              </p>
            </div>

            <div className="space-y-6">
              <a
                href={EMAIL_URL}
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-medium">{EMAIL}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                aria-label="WhatsApp"
                {...LIEN_EXTERNE}
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="font-medium">
                  {TELEPHONE}
                  <span className="text-primary/80"> · WhatsApp</span>
                </span>
              </a>
              <a
                href={GITHUB_URL}
                {...LIEN_EXTERNE}
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <span className="font-medium">github.com/oussamaalmouallim</span>
              </a>
              <a
                href={LINKEDIN_URL}
                {...LIEN_EXTERNE}
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="font-medium">Connect with me on LinkedIn</span>
              </a>
              <a
                href={MAPS_URL}
                aria-label={`${ADRESSE} — Google Maps`}
                {...LIEN_EXTERNE}
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="font-medium">{VILLE}</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="flex-1 glass-panel p-8 rounded-[2rem] border border-foreground/10 relative">
            <form className="space-y-5" onSubmit={envoyer}>
              {/* Piège à robots : invisible pour un humain, rempli par les scripts. */}
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-muted-foreground mb-1.5">Your Name</label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={champ}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-muted-foreground mb-1.5">Your Email</label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={champ}
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-muted-foreground mb-1.5">Message</label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  className={`${champ} resize-none min-h-[120px]`}
                  placeholder="How can I help you?"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={statut === "envoi"}
                className="w-full rounded-xl bg-primary text-primary-foreground font-bold shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] mt-4 h-12 disabled:opacity-60"
              >
                {statut === "envoi" ? "Sending…" : "Send Message"} <Send className="w-4 h-4 ml-1" />
              </Button>

              <div aria-live="polite" className="min-h-5 text-sm">
                {statut === "envoye" && (
                  <p className="flex items-center gap-2 text-emerald-500">
                    <CheckCircle2 className="w-4 h-4" /> Thanks! Your message has been sent.
                  </p>
                )}
                {statut === "erreur" && (
                  <p className="flex items-center gap-2 text-red-500">
                    <AlertCircle className="w-4 h-4" />
                    <span>
                      Something went wrong. Please email me directly at{" "}
                      <a href={EMAIL_URL} className="underline">{EMAIL}</a>.
                    </span>
                  </p>
                )}
              </div>
            </form>
          </div>

        </div>
      </motion.div>
    </section>
  );
};
