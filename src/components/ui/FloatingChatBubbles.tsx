"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface BubbleData {
  x: string;
  y: string;
  animateY: string;
  duration: number;
  left: string;
  top: string;
}

const FloatingChatBubbles = ({ count = 6, opacity = 0.05 }) => {
  const [mounted, setMounted] = useState(false);
  const [bubbles, setBubbles] = useState<BubbleData[]>([]);

  useEffect(() => {
    setMounted(true);
    const newBubbles = Array.from({ length: count }).map(() => ({
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      animateY: `${(Math.random() - 0.5) * 20}%`,
      duration: 10 + Math.random() * 20,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }));
    setBubbles(newBubbles);
  }, [count]);

    return (
      <div suppressHydrationWarning className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {mounted && bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: bubble.x, 
            y: bubble.y,
            opacity: 0,
            scale: 0.5
          }}
          animate={{ 
            y: [null, bubble.animateY],
            opacity: [opacity, opacity * 1.5, opacity],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: bubble.duration, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute"
          style={{
            left: bubble.left,
            top: bubble.top,
          }}
        >
          <div 
            className="w-12 h-10 md:w-16 md:h-12 bg-[#00ADB5] rounded-2xl relative"
            style={{ opacity: 0.1 }}
          >
            <div 
              className="absolute -bottom-2 left-4 w-4 h-4 bg-[#00ADB5] rotate-45 rounded-sm"
              style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
            />
          </div>
        </motion.div>
        ))}
        </div>
  );
};

export default FloatingChatBubbles;
