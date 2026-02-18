import React from 'react';
import { MessageSquare, BarChart3, MinusCircle } from 'lucide-react';

const features = [
  {
    icon: <MessageSquare className="w-5 h-5 text-[#353B72]" />,
    title: "Chatta su Telegram",
    description: "Parli con Giada in chat: messaggi, vocali o foto dei tuoi pasti. Nessuna nuova app da imparare."
  },
  {
    icon: <BarChart3 className="w-5 h-5 text-[#353B72]" />,
    title: "Dati in ordine",
    description: "Lei fa i conti: cibo, movimento, kcal e macro di giornata e settimana in un quadro chiaro e leggibile."
  },
  {
    icon: <MinusCircle className="w-5 h-5 text-[#353B72]" />,
    title: "Zero ossessione",
    description: "Niente calcoli compulsivi, niente promesse miracolose. Indicazioni concrete per stare meglio con piatto, numeri e obiettivi."
  }
];

const KeyFeatures = () => {
  return (
    <section className="bg-[#FFF6F6] py-[80px] md:py-[120px]">
      <div className="container mx-auto px-6 max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-start text-left"
            >
              {/* Icon Container */}
              <div className="w-[48px] h-[48px] bg-white rounded-[12px] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-[#E5E5E5] mb-6">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-[20px] md:text-[24px] font-[700] text-[#353B72] leading-[1.3] mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[14px] md:text-[16px] text-[#484E84] leading-[1.6] font-[400] max-w-[320px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;