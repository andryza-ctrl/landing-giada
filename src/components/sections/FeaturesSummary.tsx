"use client";

import React from 'react';
import { MessageSquare, LayoutGrid, CircleOff } from 'lucide-react';
import { motion } from 'framer-motion';

import { TelegramIcon } from '@/components/ui/TelegramIcon';

/**
 * FeaturesSummary Component
 * 
 * A horizontal three-column feature grid following the hero section.
 * Styles are meticulously mapped from the computed_styles and globals_css_file.
 * Theme: Light (#FFF5F5 background)
 */

type Variant = 'default' | 'fitness' | 'nutrition' | 'food';

const FeaturesSummary: React.FC<{ variant?: Variant }> = ({ variant = 'default' }) => {
    const telegramPart = (
      <>
        <span className="font-black">Vive su Telegram</span>{' '}
        <TelegramIcon className="inline-block w-3.5 h-3.5 text-[#00ADB5] mb-0.5" />: 
        mandale messaggi, vocali o foto dei tuoi pasti per tracciarli all&apos;istante.
      </>
    );

    const featuresByVariant: Record<Variant, { icon: React.ReactNode; title: string; description: React.ReactNode }[]> = {
      default: [
        {
          icon: <MessageSquare className="w-5 h-5 text-[#353B72]" />,
          title: "Facile come chattare",
          description: telegramPart
        },
        {
          icon: <LayoutGrid className="w-5 h-5 text-[#353B72]" />,
          title: "Dati in ordine",
          description: "Monitora kcal, macro e movimento per darti una visione sempre chiara dei tuoi progressi."
        },
        {
          icon: <CircleOff className="w-5 h-5 text-[#353B72]" />,
          title: "Zero ossessione",
          description: "Consigli pratici e senza stress per raggiungere i tuoi obiettivi, un pasto alla volta."
        }
      ],
      fitness: [
        {
          icon: <MessageSquare className="w-5 h-5 text-[#353B72]" />,
          title: "Facile come chattare",
          description: telegramPart
        },
        {
          icon: <LayoutGrid className="w-5 h-5 text-[#353B72]" />,
          title: "Dati in ordine",
          description: "Monitora kcal, macro e attività per avere sempre chiaro se la giornata (e la settimana) sono in linea con i tuoi obiettivi."
        },
        {
          icon: <CircleOff className="w-5 h-5 text-[#353B72]" />,
          title: "Zero ossessione",
          description: "Ti dà indicazioni pratiche e sostenibili: tieni il controllo di macro e progressi senza vivere nella app di tracking."
        }
      ],
      nutrition: [
        {
          icon: <MessageSquare className="w-5 h-5 text-[#353B72]" />,
          title: "Facile come chattare",
          description: telegramPart
        },
        {
          icon: <LayoutGrid className="w-5 h-5 text-[#353B72]" />,
title: "Dieta & Realtà in linea",
            description: "Monitora kcal, macro e movimento per capire come stai davvero seguendo la dieta nelle tue giornate"
        },
        {
          icon: <CircleOff className="w-5 h-5 text-[#353B72]" />,
          title: "Inizia oggi, non lunedì",
          description: "Suggerimenti concreti e senza drammi per rientrare dopo sgarri, inviti e periodi no, senza ricominciare tutto da capo ogni volta."
        }
      ],
      food: [
        {
          icon: <MessageSquare className="w-5 h-5 text-[#353B72]" />,
          title: "Facile come chattare",
          description: telegramPart
        },
        {
          icon: <LayoutGrid className="w-5 h-5 text-[#353B72]" />,
          title: "Dati in ordine",
          description: "Monitora kcal, macro e movimento a partire dai piatti che prepari e dagli assaggi della giornata, senza tabelle complicate."
        },
        {
          icon: <CircleOff className="w-5 h-5 text-[#353B72]" />,
          title: "Zero paranoie",
          description: "Ti dà anche indicazioni pratiche per bilanciare ricette o cene fuori, così puoi goderti il cibo sapendo cosa stai facendo davvero."
        }
      ]
    };

    const features = featuresByVariant[variant];

    return (
        <section className="relative pt-40 pb-12 md:pt-60 md:pb-16 bg-[#FFF5F5]" data-theme="light">
            {/* Transition Orb from Hero */}
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#00ADB5]/5 to-transparent blur-[120px] pointer-events-none -z-10" />
          
            <div className="container mx-auto max-w-[1280px] px-[10px]">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-start">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center text-center space-y-6 max-w-sm mx-auto"
              >
                {/* Feature Icon Box - Styled as a small white card with soft shadow */}
                <div className="w-14 h-14 flex items-center justify-center bg-white rounded-2xl shadow-[0_10px_30px_rgba(53,59,114,0.06)] border border-white/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_40px_rgba(53,59,114,0.1)]">
                  {feature.icon}
                </div>

                  <div className="space-y-3">
                    {/* Feature Title - H3 from design system */}
                    <h3 className="text-[#353B72] text-[1.75rem] md:text-[2rem] font-black leading-[1.3] font-sans">
                      {feature.title}
                    </h3>

                    {/* Feature Description - Body Base from design system */}
                  <div className="text-[#484E84] text-[1rem] leading-[1.6] opacity-80 font-sans">
                    {feature.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
};

export default FeaturesSummary;