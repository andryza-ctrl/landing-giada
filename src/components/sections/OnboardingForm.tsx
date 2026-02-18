"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Checkbox } from "@/components/ui/checkbox";
import { useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FloatingChatBubbles from "@/components/ui/FloatingChatBubbles";
import { trackContact } from "@/lib/meta-tracking";

const OnboardingForm = () => {
    const searchParams = useSearchParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
      nome: "",
      cognome: "",
      email: "",
      pianoNutrizionale: "",
      motivoPrincipale: "",
      altroMotivo: "",
      altreInformazioni: "",
      accettaTos: false,
      accettaDatiFisici: false,
      accettaDisclaimer: false,
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
    landing_page: "",
  });

  useEffect(() => {
    const landingPage = typeof window !== "undefined" ? window.location.pathname : "/";
    
    setFormData((prev) => ({
      ...prev,
      landing_page: landingPage,
      utm_source: searchParams?.get("utm_source") || "",
      utm_medium: searchParams?.get("utm_medium") || "",
      utm_campaign: searchParams?.get("utm_campaign") || "",
      utm_content: searchParams?.get("utm_content") || "",
      utm_term: searchParams?.get("utm_term") || "",
    }));
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      setSubmitError(null);

      try {
        const response = await fetch("https://hook.eu2.make.com/j987lfz6plj65x573jrfx91z3ytbat9a", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

          if (response.ok) {
            setShowSuccess(true);
            trackContact({
              email: formData.email,
              firstName: formData.nome,
              lastName: formData.cognome,
            });
        } else {
          setSubmitError("Si è verificato un errore. Riprova più tardi.");
        }
      } catch (error) {
        setSubmitError("Si è verificato un errore di rete. Riprova più tardi.");
      } finally {
        setIsSubmitting(false);
      }
    };

    const isFormValid =
      formData.nome &&
      formData.cognome &&
      formData.email &&
      formData.pianoNutrizionale &&
      formData.motivoPrincipale &&
      (formData.motivoPrincipale !== 'altro' || formData.altroMotivo.trim() !== '') &&
      formData.accettaTos &&
      formData.accettaDatiFisici &&
      formData.accettaDisclaimer;

    return (
        <>
        <section id="onboarding-form" className="bg-[#FFF5F5] py-24 md:py-40 relative overflow-hidden" data-theme="light" suppressHydrationWarning>
        <FloatingChatBubbles count={6} opacity={0.03} />
        <div suppressHydrationWarning className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#A9B5DF] rounded-full blur-[180px] opacity-20 -z-10" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00ADB5] rounded-full blur-[200px] opacity-15 -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16 px-[10px]"
        >
          <h2 className="text-foreground text-[1.4rem] md:text-[2.375rem] font-extrabold tracking-tight mb-4 md:whitespace-nowrap">
                Attiva Giada e prendi il controllo<br className="md:hidden" /> delle tue abitudini
              </h2>
              <p className="text-foreground/60 font-sans text-[0.8rem] md:text-xl">
                <span className="font-bold">Gratis 3 mesi.</span> Niente carta di credito o rinnovo automatico.
              </p>
        </motion.div>

        <div className="container mx-auto max-w-[800px] px-[10px]">

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(53,59,114,0.05)] border border-white/60 p-6 md:p-10"
          >
            {/* Hidden UTM fields */}
            <input type="hidden" name="utm_source" value={formData.utm_source} />
            <input type="hidden" name="utm_medium" value={formData.utm_medium} />
            <input type="hidden" name="utm_campaign" value={formData.utm_campaign} />
            <input type="hidden" name="utm_content" value={formData.utm_content} />
            <input type="hidden" name="utm_term" value={formData.utm_term} />
            <input type="hidden" name="landing_page" value={formData.landing_page} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-8">
              <div>
                <label className="block text-foreground font-sans font-semibold text-sm mb-2">
                  Nome
                </label>
                <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleInputChange}
                    required
                    className="w-full h-12 px-4 rounded-lg border border-border bg-white text-foreground font-sans text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-foreground font-sans font-semibold text-sm mb-2">
                  Cognome
                </label>
                <input
                    type="text"
                    name="cognome"
                    value={formData.cognome}
                    onChange={handleInputChange}
                    required
                    className="w-full h-12 px-4 rounded-lg border border-border bg-white text-foreground font-sans text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-foreground font-sans font-semibold text-sm mb-1">
                Email
              </label>
              <p className="text-foreground/50 font-sans text-xs mb-2">
                Riceverai qui il link per attivare Giada
              </p>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full h-12 px-4 rounded-lg border border-border bg-white text-foreground font-sans text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>

            <div className="mb-8">
              <label className="block text-foreground font-sans font-semibold text-sm mb-1">
                Stai già seguendo un piano nutrizionale?
              </label>
              <p className="text-foreground/50 font-sans text-xs mb-3">
                Giada può aiutarti a seguirlo meglio e a migliorare le tue abitudini.
              </p>
              <Select
                value={formData.pianoNutrizionale}
                onValueChange={(value) => handleSelectChange("pianoNutrizionale", value)}
              >
                <SelectTrigger className="w-full h-12 px-4 rounded-lg border border-border bg-white text-foreground font-sans text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                  <SelectValue placeholder="Seleziona un'opzione" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-border rounded-lg shadow-lg max-w-[calc(100vw-20px)] md:max-w-none">
                  <SelectItem value="si_professionista" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Sì, con un professionista (nutrizionista, dietista o medico)
                  </SelectItem>
                  <SelectItem value="si_autonomia" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Sì, in autonomia
                  </SelectItem>
                  <SelectItem value="no_piano" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Non seguo un piano nutrizionale
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mb-8">
              <label className="block text-foreground font-sans font-semibold text-sm mb-3">
                Qual è il motivo principale per cui vuoi usare Giada?
              </label>
              <Select
                value={formData.motivoPrincipale}
                onValueChange={(value) => handleSelectChange("motivoPrincipale", value)}
              >
                <SelectTrigger className="w-full h-12 px-4 rounded-lg border border-border bg-white text-foreground font-sans text-base focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                  <SelectValue placeholder="Seleziona un'opzione" />
                </SelectTrigger>
                <SelectContent className="bg-white border border-border rounded-lg shadow-lg max-w-[calc(100vw-20px)] md:max-w-none">
                  <SelectItem value="perdere_peso" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Perdere peso in modo sostenibile
                  </SelectItem>
                  <SelectItem value="migliorare_qualita" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Migliorare la qualità del cibo e delle abitudini
                  </SelectItem>
                  <SelectItem value="massa_muscolare" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Aumentare massa muscolare o iniziare percorso di ricomposizione corporea
                  </SelectItem>
                  <SelectItem value="altro" className="text-foreground font-sans text-sm py-4 px-5 cursor-pointer hover:bg-muted whitespace-normal">
                    Altro (raccontalo a Giada qui sotto)
                  </SelectItem>
                </SelectContent>
              </Select>
                {formData.motivoPrincipale === 'altro' ? (
                  <textarea
                    name="altroMotivo"
                    value={formData.altroMotivo}
                    onChange={handleInputChange}
                    placeholder="Racconta a Giada i tuoi obiettivi"
                    required
                    className="w-full mt-4 h-24 px-4 py-3 rounded-lg border border-border bg-white text-foreground font-sans text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                ) : (
                  ['perdere_peso', 'migliorare_qualita', 'massa_muscolare'].includes(formData.motivoPrincipale) && (
                    <textarea
                      name="altreInformazioni"
                      value={formData.altreInformazioni}
                      onChange={handleInputChange}
                      placeholder="Vuoi dare altre informazioni a Giada?"
                      className="w-full mt-4 h-24 px-4 py-3 rounded-lg border border-border bg-white text-foreground font-sans text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  )
                )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Checkbox
                    id="accettaTos"
                    checked={formData.accettaTos}
                    onCheckedChange={(checked) => handleCheckboxChange("accettaTos", checked as boolean)}
                    className="mt-0.5 w-5 h-5 rounded border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
<label htmlFor="accettaTos" className="text-foreground/70 font-sans text-sm leading-relaxed cursor-pointer">
                    Accetto i{" "}
                    <a href="/termini" target="_blank" className="text-primary underline hover:text-primary/80">
                      Termini di Servizio
                    </a>{" "}
                    e la{" "}
                    <a href="/privacy" target="_blank" className="text-primary underline hover:text-primary/80">
                      Privacy Policy
                    </a>
                  </label>
              </div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="accettaDatiFisici"
                  checked={formData.accettaDatiFisici}
                  onCheckedChange={(checked) => handleCheckboxChange("accettaDatiFisici", checked as boolean)}
                  className="mt-0.5 w-5 h-5 rounded border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label htmlFor="accettaDatiFisici" className="text-foreground/70 font-sans text-sm leading-relaxed cursor-pointer">
                  Acconsento all'uso dei miei dati fisici e di benessere (es. peso, altezza e obiettivi)
                </label>
              </div>
              <div className="flex items-start gap-3">
                <Checkbox
                  id="accettaDisclaimer"
                  checked={formData.accettaDisclaimer}
                  onCheckedChange={(checked) => handleCheckboxChange("accettaDisclaimer", checked as boolean)}
                  className="mt-0.5 w-5 h-5 rounded border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <label htmlFor="accettaDisclaimer" className="text-foreground/70 font-sans text-sm leading-relaxed cursor-pointer">
                  Ho capito che Giada non scrive diete e non sostituisce un consulto medico/nutrizionale
                </label>
              </div>
            </div>

              {submitError && (
                <p className="text-red-500 text-sm text-center mb-4 font-sans">{submitError}</p>
              )}

                <button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="w-full md:w-auto mx-auto block px-12 py-4 bg-primary text-white font-sans text-sm md:text-lg font-bold rounded-full transition-all hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(0,173,181,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                  >
                    {isSubmitting ? "INVIANDO..." : "INIZIA A PARLARE CON GIADA"}
                  </button>

            </motion.form>
        </div>
      </section>

      {/* Success Modal - rendered outside section to avoid overflow:hidden clipping */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 md:p-12 text-center relative overflow-hidden"
            >
              {/* Decorative gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00ADB5] via-[#00C9B7] to-[#A9B5DF]" />

              {/* Checkmark icon */}
              <div className="mx-auto mb-6 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-[#00ADB5] to-[#00C9B7] flex items-center justify-center shadow-lg shadow-[#00ADB5]/25">
                <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 className="text-foreground text-2xl md:text-3xl font-extrabold tracking-tight mb-3">
                Iscrizione completata!
              </h3>

              <p className="text-foreground/70 font-sans text-base md:text-lg leading-relaxed mb-6">
                Grazie, <span className="font-semibold text-foreground">{formData.nome}</span>!
                <br />
                Ti abbiamo inviato un&apos;email con tutte le istruzioni per attivare Giada.
              </p>

              <div className="bg-[#F0FAFA] border border-[#00ADB5]/15 rounded-2xl px-5 py-4 mb-8">
                <p className="text-foreground/80 font-sans text-sm md:text-base leading-relaxed">
                  Controlla la tua casella di posta (anche spam) e <span className="font-semibold text-[#00ADB5]">segui le istruzioni nell&apos;email</span> per iniziare subito.
                </p>
              </div>

              <button
                onClick={() => setShowSuccess(false)}
                className="px-10 py-3.5 bg-primary text-white font-sans text-sm md:text-base font-bold rounded-full transition-all hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(0,173,181,0.3)] active:scale-[0.98]"
              >
                HO CAPITO
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </>
  );
};

export default OnboardingForm;
