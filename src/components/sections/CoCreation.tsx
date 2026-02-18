import React from 'react';
import Image from 'next/image';
import { Check, MessageSquare } from 'lucide-react';

export default function CoCreation() {
  return (
    <section className="relative overflow-hidden bg-[#FFF5F5] py-24 md:py-32">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-32 h-[500px] w-[500px] rounded-full bg-[#A9B5DF] opacity-20 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 h-[600px] w-[600px] rounded-full bg-[#00ADB5] opacity-15 blur-[150px]" />

      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          
          {/* Left Column: Content */}
          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2">
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#00ADB5]">Co-Creation Phase</span>
              <div className="h-px w-12 bg-[#00ADB5]/30"></div>
            </div>

            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-[#353B72] sm:text-5xl lg:leading-[1.1]">
              Stiamo costruendo Giada con chi la userà davvero
            </h2>

            <p className="mb-10 text-lg leading-relaxed text-[#353B72]/80 max-w-xl">
              Giada è pensata per chi vuole strumenti seri, non l’ennesima app copia-incolla. 
              Il prodotto è già pronto per l’uso e continua a migliorare grazie a chi lo usa ogni giorno.
            </p>

            <div className="space-y-12">
              {/* Group 1: Target Audience */}
              <div>
                <h3 className="mb-5 text-xl font-bold text-[#353B72]">Questa fase è per chi:</h3>
                <ul className="space-y-4">
                  {[
                    "è stanco di app pesanti da gestire e diete tutte uguali",
                    "vuole capire meglio come mangia e quanto si muove, senza sentirsi un “caso disperato”",
                    "è curioso di usare un assistente che fa davvero i conti su dati reali, non su frasi generiche"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00ADB5]/10 text-[#00ADB5]">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-[#353B72]/90 leading-relaxed font-medium">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Group 2: Early Adopter Benefits */}
              <div>
                <h3 className="mb-5 text-xl font-bold text-[#353B72]">In ingresso, chi si registra ora:</h3>
                <ul className="space-y-4">
                  {[
                    "ha accesso anticipato alle novità",
                    "usa Giada gratis per i primi 3 mesi",
                    "può far pesare la propria opinione su come il servizio evolve"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00ADB5]/10 text-[#00ADB5]">
                        <Check size={14} strokeWidth={3} />
                      </div>
                      <span className="text-[#353B72]/90 leading-relaxed font-medium">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start gap-6">
              <div className="flex items-center gap-4 rounded-2xl bg-white/50 p-4 border border-white/20 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#353B72] text-white">
                    <MessageSquare size={20} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#353B72]/70">
                    L’ACCESSO ANTICIPATO È UN BUON PUNTO DI PARTENZA.
                </p>
              </div>

              <button className="btn-primary flex items-center gap-2 group">
                Attiva Giada in anteprima
              </button>
              
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold text-[#353B72]/60">Provala gratis 3 mesi.</p>
                <p className="text-xs text-[#353B72]/40">Posti limitati: quando gli slot sono pieni, chiudiamo gli accessi.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Smartphone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px]">
              {/* Phone Frame */}
              <div className="relative z-20 overflow-hidden rounded-[3rem] border-[8px] border-[#262B56] bg-white shadow-2xl transition-transform hover:scale-[1.01]">
                <div className="h-full bg-white px-5 py-6">
                  {/* Mockup Header */}
                  <div className="mb-6 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#00ADB5]/20 flex items-center justify-center">
                      <div className="h-6 w-6 rounded-full bg-[#00ADB5]" />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-bold text-[#353B72]">Giada Assistant</h4>
                      <span className="text-[9px] font-bold text-[#00ADB5]/80 uppercase tracking-widest">Alpha Version</span>
                    </div>
                  </div>

                  {/* Messages Bubble Section */}
                  <div className="space-y-6">
                    <div className="flex flex-col items-start space-y-2">
                        <div className="max-w-[85%] rounded-[1.2rem] bg-[#F5F5F5] p-4 text-[13px] leading-relaxed text-[#353B72]">
                            Ciao! Ho analizzato i dati della tua settimana. Sei sulla strada giusta!
                        </div>
                    </div>

                    <div className="flex justify-center py-2">
                      <Image 
                        src="https://s.w.org/images/core/emoji/17.0.2/svg/1f957.svg" 
                        alt="Salad" 
                        width={120} 
                        height={120}
                        className="animate-pulse-slow"
                      />
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                        <div className="max-w-[85%] rounded-[1.2rem] bg-[#262B56] p-4 text-[13px] leading-relaxed text-white">
                            Grazie Giada! Mi sento molto più consapevole.
                        </div>
                    </div>

                    <div className="flex flex-col items-start space-y-2">
                        <div className="max-w-[85%] rounded-[1.2rem] bg-[#F5F5F5] p-4 text-[13px] leading-relaxed text-[#353B72]">
                            Domani proviamo ad aggiungere un po&apos; di movimento? Ecco un&apos;idea semplice...
                        </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements behind phone */}
              <div className="absolute -bottom-10 -left-10 z-10 h-64 w-64 rounded-full bg-[#A9B5DF]/30 blur-3xl" />
              <div className="absolute -top-10 -right-10 z-10 h-64 w-64 rounded-full bg-[#00ADB5]/20 blur-3xl" />
            </div>
          </div>

        </div>

        {/* Bottom Team Branding */}
        <div className="mt-32 border-t border-[#353B72]/10 pt-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="max-w-xl">
                    <h3 className="text-xl font-bold text-[#353B72] mb-3">Dietro Giada c’è un team che unisce:</h3>
                    <p className="text-[#353B72]/70 leading-relaxed font-medium">
                        chi lavora da anni con dati e Intelligenza Artificiale e chi si occupa di alimentazione e abitudini nella vita reale. 
                        Nessun mito del “tutto automatico”: tecnologia e buon senso umano lavorano insieme.
                    </p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="group text-center">
                        <div className="mb-2 h-12 w-12 mx-auto rounded-full bg-[#353B72] flex items-center justify-center text-white font-bold transition-transform group-hover:scale-110">AI</div>
                        <span className="text-[10px] font-bold text-[#353B72]/40 uppercase tracking-widest">Tech Core</span>
                    </div>
                    <div className="group text-center">
                        <div className="mb-2 h-12 w-12 mx-auto rounded-full bg-[#00ADB5] flex items-center justify-center text-white font-bold transition-transform group-hover:scale-110">NUT</div>
                        <span className="text-[10px] font-bold text-[#353B72]/40 uppercase tracking-widest">Human Care</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}