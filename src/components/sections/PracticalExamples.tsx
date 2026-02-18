"use client";

import React from 'react';
import { Camera, MessageSquare, Activity, Compass, TrendingUp, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

import { SectionDivider } from "@/components/ui/SectionDivider";

/**
 * PracticalExamples Component
 * Re-formatted version: Centered title, zig-zag steps on desktop, vertical on mobile.
 */
const ChatMockup = ({ messages, type = 'chat' }: { messages: { sender: 'user' | 'giada', text: string, type?: 'text' | 'image' | 'badge', imageUrl?: string }[], type?: 'chat' | 'stats' | 'badge' }) => {
  return (
    <div className="w-full max-w-[320px] mx-auto bg-[#1A1F45]/50 backdrop-blur-xl rounded-[2rem] p-4 border border-white/10 shadow-2xl overflow-hidden">
      {/* Header */}
        <div className="flex items-center space-x-3 mb-4 border-bottom border-white/5 pb-2">
          <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center border border-white/10 relative">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/ChatGPT-Image-7-gen-2026-21_16_25-1767962378915.png?width=800&height=800&resize=contain"
              alt="Giada Profile"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col">
          <span className="text-xs font-bold text-white">Giada</span>
          <span className="text-[10px] text-white/40">online</span>
        </div>
      </div>
      
      {/* Messages */}
      <div className="space-y-3">
        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: msg.sender === 'user' ? 10 : -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`
              max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed
              ${msg.sender === 'user' 
                ? 'bg-[#00ADB5] text-white rounded-tr-none' 
                : 'bg-white/10 text-white/90 rounded-tl-none'}
            `}>
              {msg.type === 'image' ? (
                <div className="space-y-2">
                  <div className="w-full aspect-video relative rounded-lg overflow-hidden border border-white/10">
                    <Image 
                      src={msg.imageUrl || "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1913&auto=format&fit=crop"} 
                      alt={msg.text}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p>{msg.text}</p>
                </div>
              ) : msg.type === 'badge' ? (
                <div className="text-center py-2 space-y-2">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-full mx-auto flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                  </div>
                  <p className="font-bold text-[#00ADB5]">{msg.text}</p>
                </div>
              ) : (
                <p>{msg.text}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const PracticalExamples = ({ variant }: { variant?: 'fitness' | 'nutrition' | 'food' }) => {
    const highlightedItem = variant === 'fitness'
      ? {
          titlePrefix: "TRACKING?",
          titleMain: "DESCRIVILO A GIADA",
          description: "Racconta il tuo workout a Giada: lei stima le calorie bruciate e ti suggerisce un'integrazione specifica per recuperare al meglio.",
          icon: <Activity className="w-5 h-5" />,
          highlight: true,
          mockup: [
            { sender: 'user', text: "Giada, ho appena finito un workout di CrossFit da 50 minuti!" },
            { sender: 'giada', text: "Ottimo lavoro! 💪 Stimo circa 500-600 kcal bruciate. Per recuperare, ti consiglio 25-30 g di proteine whey entro 30 minuti e una bevanda con elettroliti (sodio, potassio, magnesio) per reintegrare i sali persi con il sudore." }
          ]
        }
      : {
          titlePrefix: "SGARRO?",
          titleMain: "GESTISCILO SENZA DRAMMI",
          description: "Gestisci gli eccessi senza stress: Giada calcola l'impatto e propone come bilanciare i pasti successivi.",
          icon: <MessageSquare className="w-5 h-5" />,
          highlight: true,
          mockup: [
            { sender: 'user', text: "Giada, ho esagerato per il pranzo di Natale... panettone incluso! 😅" },
            { sender: 'giada', text: "Niente drammi, è Natale! 🎄 Domani ripartiamo con una colazione leggera e una passeggiata extra." }
          ]
        };

    const timelineItems = [
      {
        titlePrefix: "L'INIZIO?",
        titleMain: "DEFINISCI LA DIREZIONE",
        description: "Definisci obiettivi e stile di vita. Giada crea un piano base con kcal e macro personalizzate.",
        icon: <Compass className="w-5 h-5" />,
        highlight: false,
        mockup: [
          { sender: 'user', text: "Vorrei perdere 5kg e migliorare la mia energia. Lavoro molto in ufficio." },
          { sender: 'giada', text: "Ricevuto! Ecco il tuo piano base: 1800 kcal, focus su proteine e fibre. Iniziamo subito?" }
        ]
      },
        {
          titlePrefix: "LOGGING?",
          titleMain: "RACCONTA I PASTI SENZA PESARE",
          description: "Invia foto o messaggi. Giada aggiorna il bilancio e ti avvisa se mancano nutrienti essenziali.",
          icon: <Camera className="w-5 h-5" />,
          highlight: false,
            mockup: [
              { sender: 'user', type: 'image', text: "Pranzo veloce: frittata con 3 uova ed insalata mista condita.", imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/Screenshot-2026-01-15-alle-19.16.21-1768500986049.png?width=800&height=800&resize=contain" },
              { sender: 'giada', text: "Ottimo! Ma occhio: le proteine sono al limite. A cena punta su legumi o pesce per bilanciare." }
            ]
        },
      highlightedItem,
      {
        titlePrefix: "PROGRESSI?",
        titleMain: "UNO STEP ALLA VOLTA",
        description: "Ricevi uno score settimanale e 1-2 suggerimenti pratici su cui focalizzarti.",
        icon: <TrendingUp className="w-5 h-5" />,
        highlight: false,
        mockup: [
          { sender: 'giada', text: "Ecco il tuo score settimanale: 8/10. Sei stato costante! La prossima settimana prova a inserire 10 min di movimento in più al giorno." }
        ]
      },
      {
        titlePrefix: "DIMENTICANZE?",
        titleMain: "TI TIENE NEL FLUSSO",
        description: "Giada ti tiene nel flusso ricordandoti di loggare e suggerendo piccoli aggiustamenti.",
        icon: <MessageSquare className="w-5 h-5" />,
        highlight: false,
        mockup: [
          { sender: 'giada', text: "Ehi, non sento tue notizie dal pranzo! Tutto ok? Ricordati di loggare la cena, le proteine oggi erano un po' basse." }
        ]
      },
      {
        titlePrefix: "TRAGUARDI?",
        titleMain: "CELEBRA I PROGRESSI",
        description: "Festeggia i traguardi raggiunti con badge e feedback sui progressi reali.",
        icon: <Trophy className="w-5 h-5" />,
        highlight: false,
        mockup: [
          { sender: 'giada', text: "Complimenti! Hai raggiunto il tuo obiettivo di 10.000 passi per 7 giorni di fila." },
          { sender: 'giada', type: 'badge', text: "Badge: Camminatore Instancabile! 🎖️" }
        ]
      }
    ];

  return (
      <section id="come-funziona" className="bg-[#262B56] text-white py-24 md:py-40 relative overflow-hidden" data-theme="dark">
        {/* Decorative Orbs */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-[#00ADB5] opacity-10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-[#A9B5DF] opacity-10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto relative z-10 px-[10px]">
          {/* Centered Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-[#00ADB5] text-[10px] uppercase font-bold tracking-[0.3em] mb-4 block">
            COME FUNZIONA
          </span>
            <h2 className="text-[2.25rem] md:text-[3rem] font-bold leading-[1.2] mb-6">
              Cosa fa Giada,<br />nella pratica
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Dall’avvio agli aggiustamenti di settimana in settimana, ecco come ti segue davvero.
            </p>
        </motion.div>

        {/* Steps Container */}
        <div className="max-w-5xl mx-auto flex flex-col space-y-12 md:space-y-0 relative">
          {/* Timeline Line (Desktop & Mobile) */}
          <div className="absolute left-8 md:left-1/2 -translate-x-px top-0 bottom-0 w-px bg-white/10" />

          {timelineItems.map((item, index) => (
            <div 
              key={index} 
              className={`flex flex-col md:flex-row items-center justify-between w-full md:mb-24 last:mb-0 relative ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content Card */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`w-full md:w-[45%] group pl-16 md:pl-0`}
              >
                <div className={`
                  relative z-20 rounded-[2.5rem] p-8 md:p-10 transition-all duration-300
                  ${item.highlight 
                    ? 'bg-[#353B72] border border-white/20 shadow-2xl scale-[1.02]' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-white/20'
                  }
                `}>
                  {/* Icon */}
                  <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110
                    ${item.highlight ? 'bg-[#00ADB5] text-white' : 'bg-white/10 text-[#00ADB5]'}
                  `}>
                    {item.icon}
                  </div>

                  <h4 className="flex flex-col mb-4">
                    <span className="text-[#00ADB5] text-[1.1rem] md:text-[1.3rem] font-black uppercase mb-1">{item.titlePrefix}</span>
                    <span className="text-[0.95rem] md:text-[1.1rem] font-black uppercase tracking-tight text-white/90 whitespace-nowrap">{item.titleMain}</span>
                  </h4>
                  <p className="text-white/60 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>

              {/* Connector Dot (Desktop & Mobile) */}
              <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 top-12 md:top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-[#262B56] bg-white/20 z-30 transition-all duration-500`}>
                {item.highlight && <div className="w-full h-full bg-[#00ADB5] rounded-full shadow-[0_0_15px_rgba(0,173,181,0.5)]" />}
              </div>

              {/* Mockup Spacer (Desktop) / Mockup below (Mobile) */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-[45%] mt-8 md:mt-0 pl-16 md:pl-0"
              >
                {item.mockup && <ChatMockup messages={item.mockup as any} />}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Centered CTA at the bottom */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 md:mt-32 text-center"
          >
            <a href="#onboarding-form" className="group relative px-8 py-4 md:px-12 md:py-5 bg-[#00ADB5] text-white text-[16px] md:text-[20px] font-bold rounded-full transition-all hover:scale-[1.05] hover:shadow-[0_15px_40px_rgba(0,173,181,0.4)] active:scale-[0.98] overflow-hidden inline-flex items-center gap-3 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
              <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
              Attiva Giada in anteprima
            </a>
            <p className="text-white/40 text-sm italic tracking-wide">
              Ti bastano pochi minuti per iniziare a usarla<br />tutti i giorni.
            </p>
          </motion.div>
        </div>

        {/* Organic Transition to next section (FAQ) */}
        <SectionDivider color="#FFF5F5" type="wave" position="bottom" flip />
      </section>

  );
};

export default PracticalExamples;
