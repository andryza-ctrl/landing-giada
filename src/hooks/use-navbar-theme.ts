"use client";

import { useState, useEffect } from "react";

export type NavbarTheme = "light" | "dark";

export function useNavbarTheme() {
  const [theme, setTheme] = useState<NavbarTheme>("dark");

  useEffect(() => {
    const sections = document.querySelectorAll("section[data-theme]");
    
    const observerOptions = {
      root: null,
      rootMargin: "-20px 0px -90% 0px", // Focus on a small strip at the top
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const newTheme = entry.target.getAttribute("data-theme") as NavbarTheme;
          if (newTheme) {
            setTheme(newTheme);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  return theme;
}
