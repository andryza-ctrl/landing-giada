import React from 'react';
import { Search, Smartphone, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section className="relative w-full py-20 md:py-32 bg-background overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 -left-40 w-[600px] h-[600px] bg-[#a9b5df] opacity-10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-40 w-[600px] h-[600px] bg-[#00adb5] opacity-10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 px-6 mx-auto">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-[2.625rem] font-bold text-foreground leading-[1.2] mb-6">
            Una chat che mette ordine nella tua dieta, con calma
          </h2>
          <p className="text-base md:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
            Non ti urla addosso e non ti perde in mille grafici. Ti mostra i fatti e ti propone un passo alla volta, tenendo insieme ciò che mangi e quanto ti muovi.
          </p>
        </div>

        {/* Tablet Mockup Section */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-[40px] shadow-soft border border-periwinkle/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* LEFT SIDE: GIADA ON TELEGRAM */}
            <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-start gap-10">
              <div className="space-y-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-action/10 border border-teal-action/20 text-[10px] font-bold text-teal-action uppercase tracking-[0.15em]">
                  <span className="w-2 h-2 rounded-full bg-teal-action animate-pulse"></span>
                  Smart Nutrition
                </div>
                
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        Con Giada<br />al tuo fianco:
                      </h3>
                  
                  <ul className="space-y-6">
                    <li className="flex items-start gap-5 group">
                      <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#FFF6F6] border border-periwinkle/20 flex items-center justify-center text-teal-action transition-all group-hover:bg-teal-action group-hover:text-white group-hover:border-teal-action group-hover:shadow-glow">
                        <Search size={22} strokeWidth={2.5} />
                      </div>
                      <span className="text-base md:text-lg font-medium text-foreground pt-1.5 leading-tight">
                        Scopri come mangi davvero, non come pensi di mangiare
                      </span>
                    </li>
                    <li className="flex items-start gap-5 group">
                      <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#FFF6F6] border border-periwinkle/20 flex items-center justify-center text-teal-action transition-all group-hover:bg-teal-action group-hover:text-white group-hover:border-teal-action group-hover:shadow-glow">
                        <Smartphone size={22} strokeWidth={2.5} />
                      </div>
                      <span className="text-base md:text-lg font-medium text-foreground pt-1.5 leading-tight">
                        Incastri cibo, impegni e movimento in modo sostenibile
                      </span>
                    </li>
                    <li className="flex items-start gap-5 group">
                      <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#FFF6F6] border border-periwinkle/20 flex items-center justify-center text-teal-action transition-all group-hover:bg-teal-action group-hover:text-white group-hover:border-teal-action group-hover:shadow-glow">
                        <TrendingUp size={22} strokeWidth={2.5} />
                      </div>
                      <span className="text-base md:text-lg font-medium text-foreground pt-1.5 leading-tight">
                        Affronti il cambiamento un passo alla volta, senza eroismi
                      </span>
                    </li>
                    </ul>
                  </div>
  
                  <div className="bg-background/50 mt-8 p-6 rounded-[2.5rem] border border-periwinkle/10">
                <p className="italic text-text-muted text-sm md:text-base leading-relaxed">
                  &quot;Giada integra nutrizione e movimento, si adatta ai tuoi obiettivi o ti aiuta a definirli. Ti guida, un pasto alla volta, senza giudizio&quot;
                </p>
              </div>
            </div>

            {/* RIGHT SIDE: WORKFLOW (DARK PANEL) */}
            <div className="lg:col-span-5 bg-navy-deep p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              {/* Subtle mesh background for dark side */}
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(0,173,181,0.15),transparent_60%)] pointer-events-none" />
              
              <div className="space-y-10 relative z-10">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">Workflow</span>
                  <div className="h-px flex-1 bg-white/10"></div>
                </div>

                  <div className="space-y-6">
                    {/* Step 1 */}
                    <div className="flex gap-6 group">
                      <div className="text-2xl font-bold text-white/10 group-hover:text-teal-action/40 transition-colors duration-300">01</div>
                        <div>
                          <h4 className="font-bold text-lg mb-2">Ascolta</h4>
                          <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                            Riceve testo, audio, foto e dati sulla tua nutrizione e movimento. H24, Su Telegram.
                          </p>
                        </div>
                    </div>
                    
                    {/* Step 2 */}
                    <div className="flex gap-6 group">
                      <div className="text-2xl font-bold text-white/10 group-hover:text-teal-action/40 transition-colors duration-300">02</div>
                      <div>
                        <h4 className="font-bold text-lg mb-2">Analizza</h4>
                        <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                          Calcola calorie, trend settimanali, qualità dei pasti e bilancio tra ciò che mangi e quanto ti muovi.
                        </p>
                      </div>
                    </div>

                          <div className="flex gap-6 group">
                            <div className="text-2xl font-bold text-white/10 group-hover:text-teal-action/40 transition-colors duration-300">03</div>
                            <div>
                              <h4 className="font-bold text-lg mb-2">Propone</h4>
                                <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                                  Suggerisce gli aggiustamenti più opportuni per la giornata e ti sollecita se mancano dati, aiutandoti a mantenere il ritmo.
                                </p>
                            </div>
                          </div>

                          {/* Step 4 */}
                          <div className="flex gap-6 group">
                            <div className="text-2xl font-bold text-white/10 group-hover:text-teal-action/40 transition-colors duration-300">04</div>
                            <div>
                              <h4 className="font-bold text-lg mb-2">Previene</h4>
                              <p className="text-white/60 text-xs md:text-sm leading-relaxed">
                                Ti avvisa in anticipo per gestire al meglio compleanni, cene fuori o il Natale, permettendoti di goderti i momenti speciali senza sensi di colpa.
                              </p>
                            </div>
                          </div>
                  </div>
              </div>

              <div className="mt-12 flex justify-between items-center opacity-30 relative z-10">
                <span className="text-[9px] tracking-[0.4em] uppercase font-semibold text-white">Intelligence Node</span>
                <div className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-action"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;