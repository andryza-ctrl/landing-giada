"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import FloatingChatBubbles from '@/components/ui/FloatingChatBubbles';

import { SectionDivider } from "@/components/ui/SectionDivider";

const AvatarBridge = () => {
  return (
    <section className="relative w-full h-[550px] md:h-[90vh] md:min-h-[600px] bg-[#262B56] overflow-hidden">
      <SectionDivider color="#FFF5F5" type="wave" position="top" className="z-20" />
      
      {/* Background Image - Separate for Mobile & Desktop */}
      <div className="absolute inset-0 z-0 bg-[#262B56]">
{/* Mobile Image */}
            <div className="block md:hidden absolute inset-0">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/Giada-Skit-2-MOBILE-resized-1770305885486.webp?width=8000&height=8000&resize=contain"
                  alt="Giada in real life situation"
                  fill
                    sizes="(max-width: 768px) 100vw, 0vw"
                    className="object-contain object-center"
                  priority
                />
            </div>

            {/* Desktop Image */}
            <div className="hidden md:block absolute inset-0">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/Giada-Skit-2-resized-1770305508203.webp?width=8000&height=8000&resize=contain"
                alt="Giada in real life situation"
                fill
                sizes="(min-width: 768px) 100vw, 0vw"
                className="object-cover object-center"
                priority
              />
            </div>
          
          {/* Dark Overlay for Readability */}
          <div className="absolute inset-0 bg-black/20 md:bg-black/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/20 md:to-transparent z-10" />
          
{/* Bottom Gradient Fade to next section */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#262B56] via-[#262B56]/50 to-transparent md:h-48 md:via-[#262B56]/80 z-20" />
          </div>
  
            <FloatingChatBubbles count={5} opacity={0.04} />
  
          {/* Content Container */}
          <div className="container relative z-30 h-full max-w-7xl mx-auto px-6 flex flex-col items-center md:items-start justify-start pt-20 md:pt-40">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white text-center md:text-left max-w-4xl w-full drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]"
          >
            <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[4.5rem] font-black leading-[1.05] mb-4 md:mb-8 tracking-tighter md:max-w-[550px]">
              Dallo scatto alla consapevolezza.
            </h2>
              <p className="text-[14px] md:text-[24px] text-white leading-relaxed font-medium md:whitespace-normal">
              Basta una foto per capire cosa mangi davvero.<br className="hidden md:block" /> Giada analizza, tu ti godi il momento.
            </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AvatarBridge;
