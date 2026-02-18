"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';

import { SectionDivider } from "@/components/ui/SectionDivider";
import { TelegramIcon } from "@/components/ui/TelegramIcon";

const getMealCTA = () => {
  const now = new Date();
  const romeTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Rome" }));
  const hour = romeTime.getHours();
  
  if (hour >= 5 && hour < 12) {
    return "RACCONTA LA TUA COLAZIONE";
  } else if (hour >= 12 && hour < 19) {
    return "RACCONTA IL TUO PRANZO";
  } else {
    return "RACCONTA LA TUA CENA";
  }
};

  const HeroNutrition = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isProgrammaticScroll = useRef(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mealCTA, setMealCTA] = useState("ATTIVA GIADA IN ANTEPRIMA");

    // States for dynamic labels
    const [showProteinLabel, setShowProteinLabel] = useState(false);
    const [showFocusLabel, setShowFocusLabel] = useState(false);
    const [showActivityLabel, setShowActivityLabel] = useState(false);
    const [showWeeklyLabel, setShowWeeklyLabel] = useState(false);

    const [isMobile, setIsMobile] = useState<boolean | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Audio Message States
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [audioDuration, setAudioDuration] = useState("0:10");

    useEffect(() => {
      if (typeof window !== 'undefined') {
        audioRef.current = new Audio('/audio/ElevenLabs_2026-01-22T09_07_14_Violetta_pvc_sp100_s50_sb75_v3.mp3');
        
        const audio = audioRef.current;
        
        const handleEnded = () => setIsAudioPlaying(false);
        const handleLoadedMetadata = () => {
          const mins = Math.floor(audio.duration / 60);
          const secs = Math.floor(audio.duration % 60);
          setAudioDuration(`${mins}:${secs.toString().padStart(2, '0')}`);
        };

        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('loadedmetadata', handleLoadedMetadata);

        return () => {
          audio.removeEventListener('ended', handleEnded);
          audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
          audio.pause();
        };
      }
    }, []);

    const toggleAudio = () => {
      if (!audioRef.current) return;
      
      if (isAudioPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsAudioPlaying(!isAudioPlaying);
    };

    useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

    useEffect(() => {
      setMealCTA(getMealCTA());
    }, []);

      // Intersection Observer for chat messages
      useEffect(() => {
          const observerOptions = {
            root: scrollRef.current,
            threshold: 0.1,
            rootMargin: '2000px 0px -10% 0px' 
          };
  
          const handleIntersection = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
              const isVisible = entry.isIntersecting;
              if (entry.target.id === 'msg-protein-trigger') {
                setShowProteinLabel(isVisible);
              }
              if (entry.target.id === 'msg-focus-trigger') setShowFocusLabel(isVisible);
              if (entry.target.id === 'msg-activity-trigger') setShowActivityLabel(isVisible);
              if (entry.target.id === 'msg-weekly-trigger') setShowWeeklyLabel(isVisible);
            });
          };

      const observer = new IntersectionObserver(handleIntersection, observerOptions);

      const timer = setTimeout(() => {
        ['msg-protein-trigger', 'msg-focus-trigger', 'msg-activity-trigger', 'msg-weekly-trigger'].forEach(id => {
          const el = document.getElementById(id);
          if (el) observer.observe(el);
        });
      }, 100);

      return () => {
        observer.disconnect();
        clearTimeout(timer);
      };
    }, []);

useEffect(() => {
      const peekTimer = setTimeout(() => {
        if (scrollRef.current) {
          isProgrammaticScroll.current = true;
          scrollRef.current.scrollTo({ top: 180, behavior: 'smooth' });
          setTimeout(() => {
            scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
              isProgrammaticScroll.current = false;
            }, 1000);
          }, 1000);
        }
      }, 3000);

      return () => {
        clearTimeout(peekTimer);
      };
    }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const maxScroll = scrollHeight - clientHeight;
      const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
      setScrollProgress(progress);
      
      if (scrollTop > 5 && !isProgrammaticScroll.current) {
        setHasScrolled(true);
        setShowTooltip(false);
      }
    }
  };

  return (
<section className="relative min-h-[100dvh] flex flex-col items-center pt-[400px] md:pt-[100px] lg:pt-[80px] pb-20 lg:pb-0 bg-[#262B56]" data-theme="dark">
        {/* Mobile Hero Background Image */}
        <div className="absolute top-[-50px] left-0 w-screen md:hidden z-0" style={{ height: 'calc(100vw * 1.1)' }}>
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/herologging-resized-1769019216839.webp?width=8000&height=8000&resize=contain"
            alt="Hero Background"
            fill
            className="object-cover object-top"
            priority
            quality={100}
            unoptimized
          />
          <div className="absolute bottom-0 left-0 w-full h-[40%] bg-gradient-to-t from-[#262B56] via-[#262B56]/80 to-transparent" />
        </div>

        {/* Dynamic Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="hidden md:block absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[#00ADB5]/15 rounded-full blur-[120px] animate-pulse" />
          <div className="hidden md:block absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#A9B5DF]/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
          
          {/* Subtle Grid Pattern */}
          <div className="hidden md:block absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 mix-blend-overlay" />
          <div className="hidden md:block absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)', backgroundSize: '48px 48px' }} />
        </div>

        <div className="container mx-auto max-w-[1280px] px-4 lg:px-[10px] flex-1 flex flex-col justify-center">
<div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-10 items-center">
              
                {/* Left Content: Text & CTA */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="z-10 text-center lg:text-left"
                >
<h1 className="text-[26.8px] md:text-[2rem] lg:text-[2.3rem] xl:text-[2.8rem] font-black leading-[1.1] mb-4 md:mb-12 tracking-tighter text-white">
                      Hai una dieta? Giada ti aiuta<br />
                      <span className="italic">a rimanere in rotta.</span>
                    </h1>
                    
{/* Mobile sub-headline */}
                        <div className="space-y-0 mb-6 max-w-2xl mx-auto px-0 md:hidden">
                          <p className="text-[15px] text-[#00ADB5] font-bold leading-relaxed">
                            Registra ciò che mangi e quanto ti muovi
                          </p>
                          <p className="text-[15px] text-white/50 leading-relaxed">
                            così puoi seguire i tuoi piani senza stress.
                          </p>
                        </div>
                    {/* Desktop/Tablet sub-headline */}
                    <div className="space-y-0 mb-16 max-w-2xl lg:mx-0 px-0 hidden md:block">
                      <p className="text-[16px] text-[#00ADB5] font-bold leading-relaxed">
                        Registra ciò che mangi e quanto ti muovi
                      </p>
                      <p className="text-[16px] text-white/50 leading-relaxed">
                        così puoi seguire i tuoi piani senza stress.
                      </p>
                    </div>
              
                      <div className="flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-6 md:gap-8">
                        <a href="#onboarding-form" className="group relative w-full sm:w-auto px-5 py-5 md:px-8 md:py-6 bg-[#00ADB5] text-white text-[12px] md:text-[16px] font-black rounded-2xl transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,173,181,0.4)] active:scale-[0.98] overflow-hidden flex items-center justify-center gap-3 uppercase tracking-wider whitespace-nowrap">
                          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                          <MessageCircle className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
                          <span className="relative z-10" suppressHydrationWarning>{mealCTA}</span>
                        </a>
                    
<div className="flex flex-col items-center sm:items-start mt-2 md:mt-0 mb-8 md:mb-0">
                        <p className="text-[15px] md:text-[14px] text-white font-bold whitespace-nowrap">Provala Gratis 3 Mesi.</p>
                        <p className="text-[14px] md:text-[12px] text-white/50">È facile come parlare<br className="hidden md:inline" /> ad un'amica!</p>
                      </div>
                  </div>
              </motion.div>



                  {/* Right Content: Visuals */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative flex justify-center items-center lg:h-[750px] z-30 pb-10 lg:pb-0"
                  >
{/* Smartphone Mockup - Optimized Size with Visual Overlap */}
                        <motion.div
                          initial={{ y: 70, rotate: 0 }}
                          animate={{ y: isMobile === null ? 70 : (isMobile ? 0 : 70), rotate: 0 }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                        className="relative z-30 w-[290px] md:w-[310px] lg:w-[370px] aspect-[9/18.5] bg-[#0A0C10] rounded-[54px] p-2.5 md:p-3 border-[8px] md:border-[10px] border-[#1f2229] shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
                      >


              {/* Internal Screen Content */}
              <div className="relative w-full h-full bg-[#111418] rounded-[44px] overflow-hidden flex flex-col">
                {/* Dynamic Island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white/5 ml-auto mr-4" />
                </div>

                  {/* Telegram-style Header */}
                  <div className="px-5 pt-12 pb-4 bg-[#1A1E26]/90 backdrop-blur-xl border-b border-white/5 flex items-center justify-between z-40">
                    <div className="flex items-center gap-3">
<div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-white/10 relative overflow-hidden">
                          <Image 
                            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f30a47f6-ef7e-4030-b382-cb2b5d5479bf/ChatGPT-Image-7-gen-2026-21_16_25-1767962378915.png?width=8000&height=8000&resize=contain"
                            alt="Giada Small"
                            fill
                            sizes="48px"
                            className="object-cover object-top"
                          />
                      </div>
                      <div>
                      <div className="text-[15px] font-bold text-white">Giada</div>
                      <div className="text-[10px] text-[#00ADB5] font-bold tracking-widest uppercase flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ADB5] animate-pulse" />
                        In linea
                      </div>
                    </div>
                  </div>
                  <TelegramIcon className="w-5 h-5 text-[#00ADB5] opacity-80" />
                </div>

                {/* Chat History */}
                <div 
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="relative flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar scroll-smooth"
                >
                    {/* User Message with Food Log */}
                    <motion.div
                      initial={{ opacity: 0, x: 20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 1.2 }}
                      className="ml-auto max-w-[90%] space-y-2"
                    >
                        <div className="bg-[#00ADB5] text-white p-4 rounded-2xl rounded-tr-none text-[13px] shadow-lg shadow-[#00ADB5]/15">
                          Ciao Giada! oggi a pranzo ho mangiato una tagliata di petto di pollo con insalata. Ecco la foto! 🥗
                        </div>
                        <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                          <Image 
                            src="https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=800&auto=format&fit=crop" 
                            alt="Sliced Chicken Log" 
                            fill 
                            sizes="250px"
                            className="object-cover"
                            priority
                          />
                        </div>
                    </motion.div>

                  {/* Giada Response with Macros */}
                  <motion.div
                    id="msg-protein-trigger"
                    initial={{ opacity: 0, x: -20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: 2.2 }}
                    className="max-w-[90%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 space-y-3"
                  >
                    <p>Ottimo pasto bilanciato! 🌟</p>
                    <p>Ecco i nutrienti e le calorie che ho calcolato per te:</p>
                    <div className="grid grid-cols-1 gap-1.5 font-medium">
                      <div className="flex justify-between items-center py-1 border-b border-white/5">
                        <span>🥩 Proteine</span>
                        <span className="text-[#00ADB5]">32g</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-b border-white/5">
                        <span>🥑 Grassi</span>
                        <span className="text-[#A9B5DF]">18g</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-b border-white/5">
                        <span>🍚 Carbo</span>
                        <span className="text-white/60">12g</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-b border-white/5">
                        <span>🥗 Fibre</span>
                        <span className="text-white/60">7g</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-b border-white/5">
                        <span>💧 Acqua</span>
                        <span className="text-[#00ADB5]">+250ml</span>
                      </div>
                      <div className="flex justify-between items-center py-1 font-black text-white">
                        <span>🔥 Calorie Totali</span>
                        <span className="text-[#00ADB5]">342 kcal</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Giada Daily Summary Chart Message */}
                  <motion.div
                    initial={{ opacity: 0, x: -20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: 3.2 }}
                    className="max-w-[95%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 space-y-4"
                  >
                    <p className="font-bold text-[#00ADB5]">Riepilogo Giornaliero 📊</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-[#00ADB5] w-[85%]" />
                        </div>
                        <span className="text-[11px] font-bold w-12 text-right">85% Kcal</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-[#A9B5DF] w-[98%]" />
                        </div>
                        <span className="text-[11px] font-bold w-12 text-right">98% Pro</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-white/20 w-[60%]" />
                        </div>
                        <span className="text-[11px] font-bold w-12 text-right">60% Carb</span>
                      </div>
                    </div>
                    <div className="pt-2 flex justify-between items-center border-t border-white/5">
                      <span className="text-[12px] opacity-60">Calorie totali oggi:</span>
                      <span className="text-[14px] font-black text-white">1.840 / 2.100</span>
                    </div>
                  </motion.div>

                  {/* User Audio Message */}
                  <div className="relative ml-auto w-[80%]">
                      {/* Hand Indicator */}
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ 
                          opacity: isAudioPlaying ? 0 : [0.15, 0.35, 0.15],
                          x: isAudioPlaying ? -10 : [0, 5, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 4.5
                        }}
                        className="absolute left-[-48px] top-1/2 -translate-y-1/2 pointer-events-none select-none z-10"
                      >
                        <div className="bg-[#00ADB5] w-10 h-10 rounded-full flex items-center justify-center shadow-lg border border-white/20">
                          <span className="text-[20px] block brightness-0 invert">👉</span>
                        </div>
                      </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 4.2 }}
                      className="w-full bg-[#00ADB5] text-white p-3 rounded-2xl rounded-tr-none shadow-lg shadow-[#00ADB5]/15 flex items-center gap-3 cursor-pointer group"
                      onClick={toggleAudio}
                    >
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center transition-colors group-hover:bg-white/30">
                        {isAudioPlaying ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5"><path d="M8 5v14l11-7z"/></svg>
                        )}
                      </div>
                      <div className="flex-1 flex items-end gap-1 h-6">
                        {[0.4, 0.7, 1, 0.6, 0.8, 0.4, 0.9, 0.5, 0.7, 0.3, 0.6, 0.8, 0.4].map((h, i) => (
                          <motion.div 
                            key={i} 
                            className="flex-1 bg-white/40 rounded-full" 
                            animate={{ 
                              height: isAudioPlaying 
                                ? [`${h * 50}%`, `${h * 100}%`, `${h * 50}%`] 
                                : `${h * 100}%` 
                            }}
                            transition={{
                              duration: 0.5,
                              repeat: Infinity,
                              delay: i * 0.05,
                              ease: "easeInOut"
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium opacity-80 w-8">{audioDuration}</span>
                    </motion.div>
                  </div>

                    {/* Giada Final Deep Response */}
                    <motion.div
                      id="msg-focus-trigger"
                      initial={{ opacity: 0, x: -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 5.2 }}
                      className="max-w-[90%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 leading-relaxed"
                    >
                      Giornata molto centrata 💪🏼 Hai avuto un surplus moderato, proteine quasi perfette ed un ottimo apporto di cibi processati (&lt;25%) 🌱 Se domani mi dici che cos'hai in casa, ti preparo 2-3 combinazioni per alzare un filo anche le fibre!
                    </motion.div>

                    {/* New User Message */}
                    <motion.div
                      initial={{ opacity: 0, x: 20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 6.2 }}
                      className="ml-auto max-w-[90%] space-y-2"
                    >
                      <div className="bg-[#00ADB5] text-white p-4 rounded-2xl rounded-tr-none text-[13px] shadow-lg shadow-[#00ADB5]/15">
                        Ok, quando faccio la spesa ti dico che cosa compro. Per il resto aggiungi che oggi ho fatto 7.000 passi
                      </div>
                    </motion.div>

                    {/* New Giada Message */}
                    <motion.div
                      id="msg-activity-trigger"
                      initial={{ opacity: 0, x: -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 7.2 }}
                      className="max-w-[90%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 leading-relaxed"
                    >
                      Ottimo! E complimenti per i passi 🚶🏽‍♂️ Ho appena aggiunto 200kcal di calorie attive quindi il tuo "budget calorico" per la giornata diventa di 2300 kcal 🍝
                    </motion.div>

                      {/* NEW User Message: Dinner Log */}
                      <motion.div
                        initial={{ opacity: 0, x: 20, y: 10 }}
                        animate={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 8.2 }}
                        className="ml-auto max-w-[90%] space-y-2"
                      >
                        <div className="bg-[#00ADB5] text-white p-4 rounded-2xl rounded-tr-none text-[13px] shadow-lg shadow-[#00ADB5]/15">
                          Ciao Giada, ecco la mia cena:
                        </div>
                        <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                          <Image 
                            src="https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=800&q=80" 
                            alt="Pasta Pesto" 
                            fill 
                            sizes="250px"
                            className="object-cover"
                          />
                        </div>
                      </motion.div>

                    {/* NEW Giada Message: Dinner Macros */}
                    <motion.div
                      initial={{ opacity: 0, x: -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 9.2 }}
                      className="max-w-[90%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 space-y-3"
                    >
                      <p>✅ Cena registrata: ecco i nutrienti</p>
                      <div className="grid grid-cols-1 gap-1.5 font-medium">
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span>🥩 Proteine</span>
                          <span className="text-[#00ADB5]">18g</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span>🥑 Grassi</span>
                          <span className="text-[#A9B5DF]">22g</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span>🍚 Carbo</span>
                          <span className="text-white/60">65g</span>
                        </div>
                        <div className="flex justify-between items-center py-1 border-b border-white/5">
                          <span>🥗 Fibre</span>
                          <span className="text-white/60">12g</span>
                        </div>
                        <div className="flex justify-between items-center py-1 font-black text-white">
                          <span>🔥 Calorie Totali</span>
                          <span className="text-[#00ADB5]">580 kcal</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* NEW Giada Message: Weekly Chart */}
                    <motion.div
                      id="msg-weekly-trigger"
                      initial={{ opacity: 0, x: -20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      transition={{ delay: 10.2 }}
                      className="max-w-[95%] bg-[#1A1E26] text-white/90 p-4 rounded-2xl rounded-tl-none text-[13px] border border-white/5 space-y-4"
                    >
                      <p className="font-bold text-[#00ADB5]">Andamento Settimanale 📈</p>
                      <div className="relative h-24 w-full pt-4">
                        <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                          <path 
                            d="M 0 25 L 15 22 L 30 26 L 45 23 L 60 25 L 75 22 L 90 24 L 100 23" 
                            fill="none" 
                            stroke="#00ADB5" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          />
                          <path 
                            d="M 0 25 L 15 22 L 30 26 L 45 23 L 60 25 L 75 22 L 90 24 L 100 23 V 40 H 0 Z" 
                            fill="url(#gradient-weekly)" 
                            opacity="0.2"
                          />
                          <defs>
                            <linearGradient id="gradient-weekly" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#00ADB5" />
                              <stop offset="100%" stopColor="#00ADB5" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="flex justify-between mt-2 text-[8px] opacity-40 font-bold uppercase tracking-tighter">
                          <span>Lun</span><span>Mar</span><span>Mer</span><span>Gio</span><span>Ven</span><span>Sab</span><span>Dom</span>
                        </div>
                      </div>
                      </motion.div>
                      {/* Spacer to allow the last message to be scrolled fully into the observer zone */}
                      <div className="h-24" />
                  </div>

                  {/* Option 2: Gradient Overlays */}
                  <div className="absolute top-[100px] left-0 w-full h-20 bg-gradient-to-b from-[#111418] via-[#111418]/60 to-transparent z-30 pointer-events-none opacity-95" />
                  <motion.div 
                    className="absolute bottom-[68px] left-0 w-full h-44 bg-gradient-to-t from-[#111418] via-[#111418]/90 to-transparent z-30 pointer-events-none"
                    animate={{ opacity: 1 - scrollProgress * 0.8 }}
                    transition={{ duration: 0.1 }}
                  />

                  {/* Scroll Progress Indicator */}
                  <div className="absolute right-2 top-[120px] bottom-[88px] w-1 bg-white/10 rounded-full z-40 overflow-hidden">
                    <motion.div 
                      className="w-full bg-[#00ADB5] rounded-full"
                      style={{ height: `${scrollProgress * 100}%` }}
                    />
                  </div>

                  {/* "Scorri la chat" Centered Overlay Label */}
                  <AnimatePresence>
                    {!hasScrolled && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ 
                          opacity: { duration: 0.4 },
                          scale: { duration: 0.3 }
                        }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
                      >
                        <div className="relative bg-black/50 backdrop-blur-2xl px-6 py-3 rounded-full border border-[#00ADB5] shadow-[0_0_30px_rgba(0,173,181,0.4),0_0_60px_rgba(0,173,181,0.2)]">
                          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/5 to-transparent rounded-full" />
                          <span className="relative text-[14px] font-black text-white whitespace-nowrap drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">Scorri la chat</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Option 1: Animated Chevron */}
                  <AnimatePresence>
                    {!hasScrolled && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-[85px] left-1/2 -translate-x-1/2 z-40 cursor-pointer"
                        onClick={() => {
                          if (scrollRef.current) {
                            scrollRef.current.scrollTo({ top: 200, behavior: 'smooth' });
                          }
                        }}
                      >
                        <motion.div
                          animate={{ y: [0, 8, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="bg-[#00ADB5] p-2 rounded-full shadow-lg shadow-[#00ADB5]/50 border border-white/20"
                        >
                          <ChevronDown className="w-5 h-5 text-white" />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>





                {/* Keyboard area placeholder */}
                <div className="p-4 bg-[#1A1E26]/50 border-t border-white/5 mt-auto flex items-center gap-3 z-40">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  </div>
                  <div className="flex-1 h-10 rounded-full bg-white/5 border border-white/10 flex items-center px-4">
                    <div className="w-1/2 h-1.5 bg-white/10 rounded-full" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#00ADB5] flex items-center justify-center text-white">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                  </div>
                </div>
              </div>

              {/* Hardware buttons */}
              <div className="absolute right-[-14px] top-28 w-[4px] h-16 bg-[#2a2f38] rounded-r-lg shadow-sm" />
              <div className="absolute left-[-14px] top-24 w-[4px] h-10 bg-[#2a2f38] rounded-l-lg shadow-sm" />
              <div className="absolute left-[-14px] top-40 w-[4px] h-10 bg-[#2a2f38] rounded-l-lg shadow-sm" />
              </motion.div>



{/* Floating UI Elements - Stacked vertically on the right */}
                <div className="absolute right-0 lg:right-[-10%] xl:right-[-15%] top-[5%] lg:top-[30%] flex flex-col gap-0 lg:gap-4 z-30 pointer-events-none">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: showProteinLabel ? 1 : 0, x: showProteinLabel ? 0 : 20 }}
                    className="bg-white/15 backdrop-blur-xl bg-gradient-to-br from-white/20 to-white/15 p-3 xl:p-5 rounded-2xl xl:rounded-3xl border border-[#00ADB5]/30 shadow-2xl scale-[0.7] xl:scale-100 origin-right"
                  >
                    <div className="flex items-center gap-3 xl:gap-4">
                      <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl xl:rounded-2xl bg-[#00ADB5]/20 flex items-center justify-center text-[#00ADB5]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 xl:w-6 xl:h-6"><path d="M12 2v20M2 12h20"/></svg>
                      </div>
                      <div>
                        <div className="text-[20px] lg:text-[16px] xl:text-[16px] font-bold text-white">+ 32g Proteine</div>
                        <div className="text-[11px] xl:text-[11px] text-white/40 uppercase font-bold tracking-wider">Pasto Loggato 🥗</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: showFocusLabel ? 1 : 0, x: showFocusLabel ? 0 : 20 }}
                    className="bg-white/15 backdrop-blur-xl bg-gradient-to-br from-white/20 to-white/15 p-3 xl:p-5 rounded-2xl xl:rounded-3xl border border-[#00ADB5]/30 shadow-2xl scale-[0.7] xl:scale-100 origin-right"
                  >
                    <div className="flex items-center gap-3 xl:gap-4">
                      <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl xl:rounded-2xl bg-[#00ADB5]/20 flex items-center justify-center text-[#00ADB5]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 xl:w-6 xl:h-6"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                      </div>
                      <div>
                        <div className="text-[20px] lg:text-[16px] xl:text-[16px] font-bold text-white"><span className="hidden lg:inline">Monitoraggio Quotidiano</span><span className="lg:hidden">Monitoraggio</span></div>
                        <div className="text-[11px] xl:text-[11px] text-white/40 uppercase font-bold tracking-wider">Analisi giornata ✅</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: showActivityLabel ? 1 : 0, x: showActivityLabel ? 0 : 20 }}
                    className="bg-white/15 backdrop-blur-xl bg-gradient-to-br from-white/20 to-white/15 p-3 xl:p-5 rounded-2xl xl:rounded-3xl border border-[#00ADB5]/30 shadow-2xl scale-[0.7] xl:scale-100 origin-right"
                  >
                    <div className="flex items-center gap-3 xl:gap-4">
                      <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl xl:rounded-2xl bg-[#00ADB5]/20 flex items-center justify-center text-[#00ADB5]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 xl:w-6 xl:h-6"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                      </div>
                      <div>
                        <div className="text-[20px] lg:text-[16px] xl:text-[16px] font-bold text-white">Budget Calorico</div>
                        <div className="text-[11px] xl:text-[11px] text-white/40 uppercase font-bold tracking-wider">Calorie attive calcolate 🔥</div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: showWeeklyLabel ? 1 : 0, x: showWeeklyLabel ? 0 : 20 }}
                    className="bg-white/15 backdrop-blur-xl bg-gradient-to-br from-white/20 to-white/15 p-3 xl:p-5 rounded-2xl xl:rounded-3xl border border-[#00ADB5]/30 shadow-2xl scale-[0.7] xl:scale-100 origin-right"
                  >
                    <div className="flex items-center gap-3 xl:gap-4">
                      <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-xl xl:rounded-2xl bg-[#00ADB5]/20 flex items-center justify-center text-[#00ADB5]">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 xl:w-6 xl:h-6"><path d="M3 3v18h18M7 16l4-4 4 4 5-8"/></svg>
                      </div>
                      <div>
                        <div className="text-[20px] lg:text-[16px] xl:text-[16px] font-bold text-white"><span className="hidden lg:inline">Progresso Settimanale</span><span className="lg:hidden">Progresso</span></div>
                        <div className="text-[11px] xl:text-[11px] text-white/40 uppercase font-bold tracking-wider">controllo trend 📈</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
          </motion.div>


        </div>
      </div>

      {/* Organic Transition to next section - Positioned below the mockup */}
      <SectionDivider color="#FFF5F5" type="wave" position="bottom" className="translate-y-[1px]" />
    </section>
  );
};

export default HeroNutrition;
