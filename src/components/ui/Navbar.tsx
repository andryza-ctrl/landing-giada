"use client";

import React, { useState } from 'react';
import { useNavbarTheme } from '@/hooks/use-navbar-theme';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TelegramIcon } from '@/components/ui/TelegramIcon';

export function Navbar() {
  const theme = useNavbarTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === "dark";

    return (
      <>
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[999999] transition-all duration-300 w-[92vw] md:w-fit md:max-w-[95vw]">
            <nav className={`
                relative flex items-center justify-between md:justify-start md:gap-12 px-4 md:px-[25px] py-[10px] backdrop-blur-md rounded-full border transition-all duration-300
              ${isDark 
                ? "bg-white/10 border-white/20" 
                : "bg-[#262B56]/10 border-[#262B56]/20"
              }
            `}>
              <a href="#" className={`text-[15px] md:text-[18px] font-bold tracking-tight transition-colors duration-300 ${isDark ? "text-white hover:text-white/80" : "text-[#262B56] hover:text-[#262B56]/80"}`}>
                GIADA
              </a>
              
                <div className="hidden md:flex items-center gap-8">
                  <a 
                    href="#features" 
                    className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 whitespace-nowrap ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
                  >
                    features
                  </a>
                  <a 
                    href="#come-funziona" 
                    className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 whitespace-nowrap ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
                  >
                    come funziona
                  </a>
                  <a 
                    href="#faq" 
                    className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 whitespace-nowrap ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
                  >
                    faq
                  </a>
                </div>

                  {/* Mobile Button - Centered */}
                    <div className="absolute left-1/2 -translate-x-1/2 md:hidden">
                          <a href="#onboarding-form" className={`
                              px-3 py-[6px] text-[10px] font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-all duration-300 whitespace-nowrap flex items-center gap-2
                              ${isDark 
                                ? "bg-white text-[#25294D]" 
                                : "bg-[#262B56] text-[#FFF5F5]"
                              }
                            `}>
                              Attiva ora <TelegramIcon className="w-3.5 h-3.5 text-[#00ADB5]" />
                          </a>
                      </div>
              
                      <div className="flex items-center md:ml-auto">
                        {/* Desktop Button */}
                        <a href="#onboarding-form" className={`
                          hidden md:flex px-[18px] py-[8px] text-[11px] font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-all duration-300 whitespace-nowrap items-center gap-2
                          ${isDark 
                            ? "bg-white text-[#25294D]" 
                            : "bg-[#262B56] text-[#FFF5F5]"
                          }
                        `}>
                          Attiva Giada <TelegramIcon className="w-3.5 h-3.5 text-[#00ADB5]" />
                        </a>

  
                  <button 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className={`md:hidden w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-300 ${isDark ? "text-white" : "text-[#262B56]"}`}
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </button>
                </div>
          </nav>
        </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`
              fixed top-24 left-1/2 -translate-x-1/2 z-[999998] w-[90vw] max-w-[300px] md:hidden
              backdrop-blur-md rounded-2xl border p-4 flex flex-col gap-4
              ${isDark 
                ? "bg-white/10 border-white/20" 
                : "bg-[#262B56]/10 border-[#262B56]/20"
              }
            `}
          >
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 py-2 ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
            >
              features
            </a>
            <a 
              href="#come-funziona" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 py-2 ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
            >
              come funziona
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className={`text-[12px] uppercase tracking-wider font-semibold transition-colors duration-300 py-2 ${isDark ? "text-white/80 hover:text-white" : "text-[#262B56]/70 hover:text-[#262B56]"}`}
            >
              faq
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
