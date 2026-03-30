"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Very simple reveal 
    gsap.fromTo(footerRef.current, {
      opacity: 0,
      y: 20
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: footerRef.current,
        start: "top bottom",
        toggleActions: "play none none reverse"
      }
    });
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-[#0D0D0D] border-t border-[#1F1F1F] text-white py-12 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto w-full flex flex-col pt-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 pb-16">

          {/* Col 1 */}
          <div className="flex flex-col space-y-6">
            <h3 className="font-sans font-semibold text-[20px] tracking-tight text-white mb-[8px]">NEWT</h3>
            <p className="font-sans text-[15px] font-[300] text-grey-500">
              Intelligence. Emotion. Motion.
            </p>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[14px] font-[500] text-white">Product</h4>
            <div className="flex flex-col space-y-3 font-sans text-[13px] text-grey-500">
              <a href="#story" className="hover:text-grey-300 transition-colors">Overview</a>
              <a href="#design" className="hover:text-grey-300 transition-colors">Design</a>
              <a href="#intelligence" className="hover:text-grey-300 transition-colors">Intelligence</a>
              <a href="#specs" className="hover:text-grey-300 transition-colors">Specifications</a>
            </div>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[14px] font-[500] text-white">Project</h4>
            <div className="flex flex-col space-y-3 font-sans text-[13px] text-grey-500">
              <a href="#" className="hover:text-grey-300 transition-colors">Open Source</a>
              <a href="#" className="hover:text-grey-300 transition-colors">Research</a>
              <a href="#" className="hover:text-grey-300 transition-colors">Documentation</a>
              <a href="#" className="hover:text-grey-300 transition-colors">Contact</a>
            </div>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-sans text-[14px] font-[500] text-white">Stay Connected</h4>
            <form className="flex items-center space-x-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="h-[38px] flex-1 bg-transparent border border-grey-700 px-3 text-[14px] text-white rounded-none focus:outline-none focus:border-grey-400 transition-colors"
                required
              />
              <button
                type="submit"
                className="w-[36px] h-[36px] rounded-full bg-white flex items-center justify-center hover:bg-grey-200 transition-colors flex-shrink-0 group"
              >
                <span className="text-black transform group-hover:translate-x-[2px] transition-transform text-[14px]">&rarr;</span>
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-[#1F1F1F] pt-8 space-y-4 md:space-y-0">
          <div className="font-sans text-[13px] font-[400] text-grey-600">
            © 2025 NEWT Project
          </div>

          <div className="flex gap-6 font-sans text-[13px] text-grey-600">
            <a href="#" className="hover:text-grey-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-grey-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-grey-300 transition-colors">Press</a>
          </div>

          <div className="font-sans text-[13px] font-[400] text-grey-600 text-center md:text-right">
            Made with curiosity and logic
            <span className="block mt-1 text-grey-400">Developed by Atharva Ronghe</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
