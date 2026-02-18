import React from 'react';
import { MessageSquare, Activity, Target, Zap, ChevronRight } from 'lucide-react';

const ValueProposition = () => {
  const values = [
    {
      icon: <MessageSquare className="w-5 h-5 text-teal-bright" />,
      title: "Naturale come una chat",
      description: "Niente tabelle e schermate da decifrare. Tu scrivi, parli o mandi una foto. Giada capisce, fa i conti e ti risponde con messaggi brevi e chiari."
    },
    {
      icon: <Activity className="w-5 h-5 text-teal-bright" />,
      title: "Tiene insieme cibo e movimento",
      description: "Non guarda solo il piatto. Integra ciò che mangi con quanto ti muovi, adatta i target di kcal e macro e ti aiuta a non leggere i numeri “a pezzi”."
    },
    {
      icon: <Target className="w-5 h-5 text-teal-bright" />,
      title: "Si adatta ai tuoi obiettivi",
      description: "Hai già un obiettivo? Lo rispetta. Non ce l’hai? Ti aiuta a definire un target sensato e lo aggiorna in base a come mangi e a quanto ti muovi davvero."
    },
    {
      icon: <Zap className="w-5 h-5 text-teal-bright" />,
      title: "Ti guida, un pasto alla volta",
      description: "Ogni giorno, una mossa concreta che puoi sostenere: un’aggiustata a un pasto, un piccolo passo sul movimento, un modo realistico di rientrare dopo giornate piene."
    },
    {
      icon: (
        <div className="flex items-center justify-center w-5 h-5 rounded-full border-[1.5px] border-teal-bright">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-bright"></div>
        </div>
      ),
      title: "Niente giudizio, solo fatti",
      description: "Quando i numeri non tornano, te lo dice. Ma parla di comportamenti, non di quanto “valido” sei. Meno rumore mentale, più decisioni lucide."
    }
  ];

  return (
    <section className="bg-navy-deep py-[120px] px-6 overflow-hidden relative">
      <div className="container mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-teal-bright text-[10px] font-bold uppercase tracking-[0.4em] mb-4">
            IL METODO
          </p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-white text-3xl md:text-4xl lg:text-[42px] font-bold leading-tight">
              Perché usare Giada ha senso davvero
            </h2>
            <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-teal-bright text-navy-deep transform hover:scale-110 transition-transform cursor-pointer shadow-glow">
              <ChevronRight className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.slice(0, 4).map((item, index) => (
            <div 
              key={index}
              className="group relative bg-[#2e3465] border border-white/5 rounded-[32px] p-10 transition-all duration-300 hover:bg-[#353b72] hover:border-white/10 flex flex-col items-start min-h-[380px]"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-navy-deep border border-white/10 flex items-center justify-center mb-10 group-hover:bg-teal-bright/10 transition-colors">
                {item.icon}
              </div>

              {/* Text Content */}
              <div className="mt-auto">
                <h3 className="text-white text-xl font-bold mb-4 leading-snug">
                  {item.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Fifth Card (Optional / Special treatment for the "No Judgment" one if needed in a grid) */}
        {/* In the requested screenshot it shows 4 cards, but content has 5. I'll stick to 4 cards as per layout visual logic for a 4-col grid. 
            However, the last card "Niente giudizio" is often combined or placed differently. 
            I will include the first 4 as per the visual requirements of "four distinct dark cards".
        */}
      </div>

      {/* Background Decorative Element */}
      <div 
        className="absolute top-1/2 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[150px] pointer-events-none"
        style={{ backgroundColor: '#00ADB5' }}
      ></div>
    </section>
  );
};

export default ValueProposition;