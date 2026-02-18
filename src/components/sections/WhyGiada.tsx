import React from 'react';
import { MessageCircle, Activity, Target, Zap, ChevronRight } from 'lucide-react';

const WhyGiada = () => {
  const cards = [
    {
      title: "Naturale come una chat",
      description: "Niente tabelle e schermate da decifrare. Tu scrivi, parli o mandi una foto. Giada capisce, fa i conti e ti risponde con messaggi brevi e chiari.",
      icon: <MessageCircle className="w-6 h-6" />,
      color: "rgba(0, 173, 181, 0.3)"
    },
    {
      title: "Tiene insieme cibo e movimento",
      description: "Non guarda solo il piatto. Integra ciò che mangi con quanto ti muovi, adatta i target di kcal e macro e ti aiuta a non leggere i numeri “a pezzi”.",
      icon: <Activity className="w-6 h-6" />,
      color: "rgba(169, 181, 223, 0.3)"
    },
    {
      title: "Si adatta ai tuoi obiettivi",
      description: "Hai già un obiettivo? Lo rispetta. Non ce l’hai? Ti aiuta a definire un target sensato e lo aggiorna in base a come mangi e a quanto ti muovi davvero.",
      icon: <Target className="w-6 h-6" />,
      color: "rgba(0, 173, 181, 0.3)"
    },
    {
      title: "Ti guida, un pasto alla volta",
      description: "Ogni giorno, una mossa concreta che puoi sostenere: un’aggiustata a un pasto, un piccolo passo sul movimento, un modo realistico di rientrare dopo giornate piene.",
      icon: <Zap className="w-6 h-6" />,
      color: "rgba(169, 181, 223, 0.3)"
    }
  ];

  return (
    <section className="bg-navy-hero py-[120px] relative overflow-hidden">
      {/* Subtle Mesh Background Orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-action/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-periwinkle/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-teal-action/70 mb-4">
            IL METODO
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-white text-[2.625rem] font-bold leading-tight max-w-2xl">
              Perché usare Giada ha senso davvero
            </h2>
            
            <button className="hidden md:flex w-12 h-12 items-center justify-center rounded-full bg-teal-action text-white hover:bg-teal-action/90 transition-all duration-300 shadow-glow">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative h-full bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/10 transition-all duration-500 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-2">
                
                {/* Glowing Background Effect for Icon Area */}
                <div 
                  className="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"
                  style={{ background: `radial-gradient(circle at 40px 40px, ${card.color}, transparent 60%)` }}
                />

                {/* Icon Box */}
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-white/5 border border-white/10 text-teal-action group-hover:scale-110 transition-transform duration-500"
                  style={{ boxShadow: `0 0 20px ${card.color}` }}
                >
                  {card.icon}
                </div>

                {/* Content */}
                <h3 className="text-white text-xl font-bold mb-4 leading-tight">
                  {card.title}
                </h3>
                <p className="text-periwinkle/80 text-[15px] leading-relaxed">
                  {card.description}
                </p>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-teal-action group-hover:w-[40%] transition-all duration-500 rounded-full shadow-glow" />
              </div>

              {/* Individual Card Reflection / Shadow */}
              <div className="absolute inset-x-0 bottom-[-20px] h-10 bg-black/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
        
        {/* Mobile Arrow */}
        <div className="mt-12 flex justify-center md:hidden">
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-action text-white">
              <ChevronRight className="w-6 h-6" />
            </button>
        </div>
      </div>

      <style jsx>{`
        .shadow-glow {
          box-shadow: 0 0 20px rgba(0, 173, 181, 0.4);
        }
      `}</style>
    </section>
  );
};

export default WhyGiada;