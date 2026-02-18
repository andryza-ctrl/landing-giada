"use client";

import React, { useState } from "react";
import { Plus, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FloatingChatBubbles from "@/components/ui/FloatingChatBubbles";

interface FAQItemProps {
  question: string;
  answer: string;
  className?: string;
  index: number;
}

const FAQAccordionItem: React.FC<FAQItemProps> = ({ question, answer, className, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(53,59,114,0.03)] border border-white/60 transition-all duration-300 overflow-hidden ${
        isOpen ? "ring-2 ring-[#00ADB5]/10" : ""
      } ${className}`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-8 md:p-10 text-left transition-colors hover:bg-white/80 group"
      >
        <span className="text-[#353B72] font-bold text-lg md:text-xl leading-snug pr-8">
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#00ADB5] text-white rotate-45" : "bg-[#00ADB5]/10 text-[#00ADB5]"}`}>
          <Plus className="w-5 h-5" />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-8 md:p-10 pt-0 text-[#353B72]/70 text-base md:text-lg leading-relaxed border-t border-[#F5F5F5]">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQBoard: React.FC = () => {
  const faqData = [
    {
      question: "Giada è gratuita?",
      answer: "Sì. Se la attivi ora, la usi gratis per 3 mesi. Alla fine decidi tu se continuare.",
      size: "half",
    },
    {
      question: "Perché Telegram?",
      answer: "Abbiamo scelto Telegram per la sua flessibilità nel gestire bot avanzati come Giada. Al momento stiamo lavorando per ottenere l'approvazione di Meta e presto saremo disponibili anche su WhatsApp per offrirti ancora più scelta.",
      size: "half",
    },
    {
      question: "Cosa succede dopo che clicco “Attiva Giada in anteprima”?",
      answer: "Lascia la tua email per ricevere il link di attivazione. Puoi disiscriverti in ogni momento.",
      size: "full",
    },
    {
      question: "Devo già seguire una dieta precisa?",
      answer: "No. È utile sia per chi segue un professionista, sia per chi vuole solo migliorare le proprie abitudini.",
      size: "half",
    },
    {
      question: "Che tono usa nei messaggi?",
      answer: "Diretto, gentile, concreto. Niente frasi “da palestra”, niente moralismi: solo “questo è successo, questo ha senso fare adesso”.",
      size: "half",
    },
    {
      question: "Sostituisce un nutrizionista o un medico?",
      answer: "No. Giada monitora le abitudini ma non sostituisce pareri medici o nutrizionali professionali.",
      size: "full",
      borderAccent: true,
    },
    {
      question: "Cosa succede ai miei dati?",
      answer: "I tuoi dati servono solo a darti feedback migliori. Sono protetti e cancellabili su richiesta.",
      size: "full",
    },
  ];

        return (
          <section id="faq" className="bg-[#FFF5F5] py-24 md:py-40 relative overflow-hidden" data-theme="light">
            <FloatingChatBubbles count={6} opacity={0.03} />
            {/* Background orbs */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#A9B5DF] rounded-full blur-[180px] opacity-20 -z-10" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00ADB5] rounded-full blur-[200px] opacity-15 -z-10" />
  
          <div className="container mx-auto max-w-[1100px] px-[10px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-[#353B72] text-[2.25rem] md:text-[3rem] font-extrabold tracking-tight mb-6">
              Dubbi? Leggi qui
            </h2>
            <p className="text-[#353B72]/60 text-lg md:text-xl">
              Tutto quello che c&apos;è da sapere su Giada.
            </p>
          </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20">
              {faqData.map((item, index) => {
                const isFull = item.size === "full";
                const borderAccentClass = item.borderAccent 
                  ? "border-l-[4px] border-l-[#A9B5DF]" 
                  : "border-none";
    
                return (
                  <FAQAccordionItem
                    key={index}
                    index={index}
                    question={item.question}
                    answer={item.answer}
                    className={`${isFull ? "md:col-span-2" : "md:col-span-1"} ${borderAccentClass}`}
                  />
                );
              })}
              </div>
            </div>
          </section>
        );
    };



export default FAQBoard;