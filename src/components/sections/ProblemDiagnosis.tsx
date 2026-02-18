"use client";

import React from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import FloatingChatBubbles from '@/components/ui/FloatingChatBubbles';

type ProblemVariant = 'default' | 'fitness' | 'food';

const variantContent: Record<ProblemVariant, {
  title: React.ReactNode;
  bullets: React.ReactNode[];
  chartTitle: string;
  insight: React.ReactNode;
}> = {
  default: {
    title: <>Stanco di ripartire <br className="md:hidden" /> ogni volta da zero?</>,
    bullets: [
      <>Ogni nuova dieta finisce in <strong>stanchezza e frustrazione?</strong></>,
      <>Hai difficoltà a recuperare <strong>dopo uno sgarro?</strong></>,
      <>Sai che <strong>proteine e fibre</strong> contano, ma come misurarle?</>,
      <>L&apos;attività fisica brucia calorie, ma <strong>quante esattamente?</strong></>,
    ],
    chartTitle: "La Trappola della Dieta",
    insight: (
      <>
        Non ti manca la <span className="font-bold underline decoration-[#00ADB5] decoration-4 underline-offset-8 whitespace-nowrap">volontà</span>. <br /><br />
        Ti serve solo un supporto costante per misurare <span className="text-[#00ADB5] font-semibold">pasti e movimento</span>, <br /><br />
        e migliorare <span className="text-[#00ADB5] font-semibold">un passo alla volta</span>.
      </>
    ),
  },
  fitness: {
    title: <>Tracciare macros e<br className="md:hidden" /> attività è dura?<br className="md:hidden" /> Può farlo Giada per te!</>,
    bullets: [
      <>Gli allenamenti saltano<br /><strong>per lavoro, imprevisti, stanchezza?</strong></>,
      <>Dopo un weekend fuori target<br /><strong>non sai come rientrare?</strong></>,
      <>Conti tutti i macros ma non hai<br /><strong>idea del quadro settimanale?</strong></>,
      <>L&apos;attività brucia calorie, ma quanto? <strong>E come ribilanciare<br className="md:hidden" /> carbo e grassi?</strong></>,
    ],
    chartTitle: "LA TRAPPOLA DELLA COSTANZA",
    insight: (
      <>
        Non ti manca la <span className="font-bold underline decoration-[#00ADB5] decoration-4 underline-offset-8 whitespace-nowrap">disciplina</span>. <br /><br />
        Ti serve un supporto costante che tenga insieme <span className="text-[#00ADB5] font-semibold">pasti, macro e movimento</span> <br /><br />
        e ti faccia vedere se la settimana sta andando nella <span className="text-[#00ADB5] font-semibold">direzione giusta</span>.
      </>
    ),
  },
  food: {
    title: <>Ti piace mangiare bene <br className="md:hidden" /> ma non sai che impatto ha?</>,
    bullets: [
      <>Prepari piatti curati ma non hai<br /><strong>idea di kcal e macro totali?</strong></>,
      <>Ogni volta che provi a tracciare<br /><strong>ti blocchi fra tabelle e calcoli</strong></>,
      <>Tra assaggi, aperitivi e dolci fai fatica<br /><strong>a capire dove &ldquo;esageri&rdquo; davvero?</strong></>,
      <>Vorresti goderti le ricette senza<br /><strong>chiudere gli occhi sugli effetti?</strong></>,
    ],
    chartTitle: "LA TRAPPOLA DELLA COSTANZA",
    insight: (
      <>
        Ti serve solo un supporto che traduca <span className="text-[#00ADB5] font-semibold">piatti e giornate</span> in numeri chiari <br /><br />
        e ti suggerisca come <span className="font-bold underline decoration-[#00ADB5] decoration-4 underline-offset-8 whitespace-nowrap">bilanciare</span>, <br /><br />
        con <span className="text-[#00ADB5] font-semibold">gusto e senza ossessione</span>.
      </>
    ),
  },
};

const ProblemDiagnosis = ({ variant = 'default' }: { variant?: ProblemVariant }) => {
    const content = variantContent[variant];
    return (
      <section className="relative w-full py-24 md:py-40 bg-[#FFF5F5]" data-theme="light">
        <FloatingChatBubbles count={6} opacity={0.03} />
        
        <div className="container relative z-10 max-w-[1280px] mx-auto px-[10px]">
          {/* Section Title */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full text-center mb-16"
            >
            <h2 className={`${variant === 'food' ? 'text-[1.6rem]' : variant === 'fitness' ? 'text-[1.75rem]' : 'text-[2.25rem]'} md:text-[3rem] font-bold text-[#353B72] leading-[1.2] mb-6`}>
                    {content.title}
                </h2>
              <div className="flex justify-center gap-1">

              <div className="h-1.5 w-16 rounded-full bg-[#00ADB5]"></div>
              <div className="h-1.5 w-6 rounded-full bg-[#00ADB5] opacity-30"></div>
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-min">
            
            {/* CARD 1: DIAGNOSTIC REPORT CHECKLIST & CHART */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-8 bg-white/60 backdrop-blur-[12px] border border-white/40 rounded-[2.5rem] p-8 md:p-14 shadow-[0_20px_40px_rgba(53,59,114,0.06)]"
            >
              <div className="flex flex-col h-full">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Checklist */}
                            <ul className="space-y-8 flex flex-col justify-center h-full">
{content.bullets.map((bullet, i) => ({ text: bullet })).map((item, i) => (
                                <motion.li 
                                  key={i}
                                  initial={{ opacity: 0, x: -10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-4"
                                >
                                  <Plus className="w-5 h-5 mt-1 flex-shrink-0 text-[#00ADB5]" />
                                  <p className="text-lg leading-relaxed text-[#353B72]">
                                    {item.text}
                                  </p>
                                </motion.li>
                              ))}
                          </ul>

                    {/* Chart Box */}
                    <div className="bg-white/40 backdrop-blur-sm rounded-[2rem] p-8 flex flex-col border border-white/20 relative overflow-hidden group">
                      <div className="w-full text-center mb-6">
                        <p className="text-[12px] font-black text-[#353B72] uppercase tracking-[0.2em]">
                            {content.chartTitle}
                          </p>
                      </div>
                      
                      <div className="relative h-56 w-full">
                        {/* SVG Chart */}
                        <svg viewBox="0 0 200 100" className="w-full h-full" preserveAspectRatio="none">
                          {/* Grid Lines */}
                          <line x1="0" y1="20" x2="200" y2="20" stroke="#353B72" strokeWidth="0.1" strokeDasharray="2,2" />
                          <line x1="0" y1="50" x2="200" y2="50" stroke="#353B72" strokeWidth="0.1" strokeDasharray="2,2" />
                          <line x1="0" y1="80" x2="200" y2="80" stroke="#353B72" strokeWidth="0.1" strokeDasharray="2,2" />
                          
                          {/* Compliance Line (Drops) */}
                          <motion.path 
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            d="M 0 10 Q 50 10, 80 15 L 120 85 L 200 95" 
                            fill="none" 
                            stroke="#00ADB5" 
                            strokeWidth="3" 
                            strokeLinecap="round"
                            className="drop-shadow-[0_4px_8px_rgba(0,173,181,0.2)]"
                          />
                          
                          {/* Frustration Line (Rises) */}
                          <motion.path 
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                            d="M 0 90 Q 60 90, 90 75 L 140 15 L 200 5" 
                            fill="none" 
                            stroke="#353B72" 
                            strokeWidth="3" 
                            strokeLinecap="round"
                            className="drop-shadow-[0_4px_8px_rgba(53,59,114,0.2)]"
                          />

                          {/* Abandonment Point (X Mark) */}
                          <motion.g
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.2 }}
                          >
                            <line x1="105" y1="62" x2="111" y2="68" stroke="#FF5F5F" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="111" y1="62" x2="105" y2="68" stroke="#FF5F5F" strokeWidth="2.5" strokeLinecap="round" />
                            <line x1="108" y1="10" x2="108" y2="90" stroke="#FF5F5F" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />
                            
                            {/* Inizio / Fine relative to dotted line */}
                            <text x="70" y="50" textAnchor="end" className="fill-[#353B72]/40 text-[6px] font-black uppercase tracking-tighter">INIZIO</text>
                            <text x="146" y="50" textAnchor="start" className="fill-[#353B72]/40 text-[6px] font-black uppercase tracking-tighter">FINE</text>
                          </motion.g>
                        </svg>

                        {/* Labels */}
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 1.4 }}
                          className="absolute top-[55%] left-[55%] pointer-events-none"
                        >
                          <div className="bg-[#FF5F5F] text-white text-[10px] font-bold px-3 py-1 rounded-lg transform -rotate-12 shadow-lg uppercase tracking-widest">
                            Abbandono
                          </div>
                        </motion.div>
                      </div>

                      <div className="flex justify-center gap-6 mt-4 mb-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#00ADB5]"></div>
                          <span className="text-[9px] font-black text-[#353B72]/60 uppercase tracking-widest">IMPEGNO</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#353B72]"></div>
                            <span className="text-[9px] font-black text-[#353B72]/60 uppercase tracking-widest">FRUSTRAZIONE</span>
                        </div>
                      </div>

                      <p className="mt-4 text-[12px] text-[#353B72]/70 leading-relaxed italic text-center">
                        Il momento in cui lo sforzo supera i benefici e la costanza crolla.
                      </p>
                    </div>

                </div>
              </div>
            </motion.div>

            {/* CARD 2: INSIGHT BOX */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-4 bg-[#262B56] rounded-[2.5rem] p-10 flex flex-col justify-center text-white relative overflow-hidden shadow-[0_20px_40px_rgba(38,43,86,0.2)]"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ADB5]/10 blur-[60px]" />
                <h3 className="text-[1.75rem] font-light leading-relaxed relative z-10">
                    {content.insight}
                  </h3>
            </motion.div>
          </div>
        </div>
      </section>
    );
};

export default ProblemDiagnosis;
