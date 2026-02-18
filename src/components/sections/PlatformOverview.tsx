"use client";

import React from 'react';
import { Search, Smartphone, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const PlatformOverview = () => {
    return (
        <section id="features" className="relative w-full py-24 md:py-40 bg-[#FFF5F5]" data-theme="light">
          
          <div className="container relative z-10 max-w-7xl mx-auto px-[10px]">
            {/* Section Header */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-4xl mx-auto text-center mb-20"
              >
                  <h2 className="text-[2.25rem] md:text-[3rem] font-bold text-[#353B72] leading-[1.2] mb-6 tracking-tight">
                    Riprendi il controllo, <br className="md:hidden" /> naturalmente.
                  </h2>
                    <p className="text-[18px] md:text-[20px] text-[#353B72]/70 leading-[1.6] max-w-3xl mx-auto">
                      Giada semplifica il tuo percorso verso obiettivi di nutrizione e movimento reali.
                    </p>
              </motion.div>

            {/* Interactive Mockup Tablet */}
            <div className="relative max-w-[1100px] mx-auto group">
              {/* Main Card Container */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(53,59,114,0.1)] grid grid-cols-1 md:grid-cols-12 min-h-[600px] border border-white/40"
                >
                  
                      {/* Left Pane - Benefits */}
                      <div className="md:col-span-8 p-8 md:p-12 flex flex-col justify-center gap-10">
                        {/* Mobile Image: displayed before the title on mobile only */}
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          className="md:hidden flex justify-center -mt-8 -mb-4 overflow-hidden"
                        >
                          <img 
                            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/mobile-1768394127918.png" 
                            alt="Giada Mobile" 
                            className="w-[160px] h-auto drop-shadow-[0_15px_30px_rgba(53,59,114,0.15)] -mt-4"
                          />
                        </motion.div>
  
                      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14">
                        {/* Desktop Image: displayed on the left on desktop only */}
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          className="hidden md:block w-[180px] lg:w-[220px] flex-shrink-0"
                        >
                          <img 
                            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/desktop-1768394067449.png" 
                            alt="Giada Desktop" 
                            className="w-full h-auto drop-shadow-[0_25px_50px_rgba(53,59,114,0.2)]"
                          />
                        </motion.div>
  
                        <div className="space-y-10 flex-grow">
                          <h3 className="text-[28px] md:text-[34px] font-bold text-[#353B72] leading-tight text-center md:text-left">
                              Con Giada<br />al tuo fianco:
                            </h3>
                      
                          <ul className="space-y-8">
                            {[
                              { icon: <Search size={22} strokeWidth={2.5} />, text: "Scopri la realtà delle tue abitudini alimentari." },
                              { icon: <Smartphone size={22} strokeWidth={2.5} />, text: "Concilia cibo, impegni e sport in modo sostenibile." },
                              { icon: <TrendingUp size={22} strokeWidth={2.5} />, text: "Cambia abitudini gradualmente, senza sforzi estremi." }
                            ].map((item, i) => (
                              <motion.li 
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className="flex items-center gap-6 group/item"
                              >
                                <div className="w-14 h-14 rounded-2xl bg-[#FFF5F5] border border-[#00ADB5]/10 flex items-center justify-center text-[#00ADB5] transition-all duration-300 group-hover/item:bg-[#00ADB5] group-hover/item:text-white group-hover/item:scale-110">
                                  {item.icon}
                                </div>
                                <span className="text-[17px] md:text-[19px] font-medium text-[#353B72] leading-snug">
                                  {item.text}
                                </span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
      
                      {/* Quote Block */}
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="p-8 rounded-[2rem] bg-[#353B72]/5 border border-[#353B72]/10 backdrop-blur-sm"
                      >
                        <p className="italic text-[#353B72] text-[16px] leading-relaxed">
                          &quot;Giada integra nutrizione e movimento, si adatta ai tuoi obiettivi o ti aiuta a definirli. Ti guida, un passo alla volta, senza giudizio&quot;
                        </p>
                      </motion.div>
                  </div>
      
                  {/* Right Pane - Workflow (Dark Glass) */}
                  <div className="md:col-span-4 bg-[#262B56] p-8 md:p-10 text-white flex flex-col justify-center relative overflow-hidden">
                    {/* Subtle background glow */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-[#00ADB5]/20 blur-[80px]"></div>
                    
                        <div className="space-y-8 relative z-10">
                              <div className="space-y-8">
                                      {[
                                        { id: '01', title: 'Ascolta', desc: 'Riceve i tuoi dati (testo, audio, foto) direttamente su Telegram.' },
                                        { id: '02', title: 'Analizza', desc: 'Analizza calorie, trend e il bilancio tra alimentazione e attività.' },
                                        { id: '03', title: 'Propone', desc: 'Suggerisce aggiustamenti quotidiani e ti aiuta a mantenere la costanza.' },
                                        { id: '04', title: 'Previene', desc: 'Ti aiuta a gestire eventi e cene fuori, eliminando i sensi di colpa.' }
                                      ].map((step, i) => (
                            <motion.div 
                              key={step.id} 
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + i * 0.1 }}
                              className="flex gap-6 group/step"
                            >
                              <div className="text-[36px] md:text-[28px] font-bold text-[#FFF5F5] md:text-white/10 group-hover/step:text-[#00ADB5] transition-colors duration-300 pt-1">
                                {step.id}
                              </div>
                              <div>
                                <h4 className="text-[22px] font-black text-[#00ADB5] mb-2 tracking-[0.1em] uppercase">
                                  {step.title}
                                </h4>
                                <p className="text-white/60 text-[14px] leading-relaxed font-light">
                                  {step.desc}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
  
                    </div>
      
                    {/* Footer Indicator */}
                    <div className="mt-8 flex justify-end items-center opacity-30">
                      <div className="flex gap-3">
                        <motion.div 
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-[#00ADB5]" 
                        />
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
            </div>
          </div>
        </section>
    );
};

export default PlatformOverview;
