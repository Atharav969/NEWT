"use client";

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';

export const useLenis = () => {
  useEffect(() => {
    // We conditionally load GSAP to avoid SSR errors
    const initLenis = async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const gsapModule = (await import('gsap')).default;
      
      gsapModule.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      lenis.on('scroll', ScrollTrigger.update);

      gsapModule.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsapModule.ticker.lagSmoothing(0);

      return () => {
        lenis.destroy();
        gsapModule.ticker.remove(lenis.raf);
      };
    };

    const cleanup = initLenis();
    
    return () => {
      cleanup.then(fn => fn());
    };
  }, []);
};
