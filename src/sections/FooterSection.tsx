import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Facebook, MapPin, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 0.5
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      id="locations"
      className="relative z-[90] bg-[#111111] py-16 md:py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-diagonal opacity-5" />

      {/* Decorative */}
      <div className="absolute top-10 left-10 w-32 h-32 border-4 border-[#F6E7D8]/5 rounded-full" />
      <div className="absolute bottom-10 right-10 w-20 h-20 bg-[#C14F2F]/20 rotate-45" />

      <div ref={contentRef} className="relative z-10 px-6 md:px-12 max-w-4xl mx-auto">
        {/* Logo & Tagline */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img
              src="/eyt2.jpg"
              alt="EYT Burger"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#F6E7D8]/20"
            />
            <span className="font-display text-[#F6E7D8] text-4xl md:text-5xl">
              EYT<span className="text-[#C14F2F]">.</span>
            </span>
          </div>

          <p className="text-[#F6E7D8]/80 text-lg md:text-xl max-w-md mx-auto">
            Where quality meat meets real passion.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid sm:grid-cols-2 gap-8 mb-12 max-w-lg mx-auto">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#C14F2F]/20 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[#C14F2F]" />
            </div>
            <div>
              <p className="font-mono-label text-[#F6E7D8]/50 mb-1">Location</p>
              <p className="text-[#F6E7D8]/80 text-sm">123 Grill Street, Downtown</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#C14F2F]/20 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#C14F2F]" />
            </div>
            <div>
              <p className="font-mono-label text-[#F6E7D8]/50 mb-1">Hours</p>
              <p className="text-[#F6E7D8]/80 text-sm">Mon–Sun: 11am–11pm</p>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12">
          <a
            href="#"
            className="w-12 h-12 bg-[#F6E7D8]/10 flex items-center justify-center hover:bg-[#C14F2F] transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 text-[#F6E7D8]" />
          </a>
          <a
            href="#"
            className="w-12 h-12 bg-[#F6E7D8]/10 flex items-center justify-center hover:bg-[#C14F2F] transition-colors"
            aria-label="TikTok"
          >
            <svg className="w-5 h-5 text-[#F6E7D8]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
          </a>
          <a
            href="#"
            className="w-12 h-12 bg-[#F6E7D8]/10 flex items-center justify-center hover:bg-[#C14F2F] transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 text-[#F6E7D8]" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-[#F6E7D8]/10">
          <p className="text-[#F6E7D8]/40 text-xs">
            © 2026 EYT Burger. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
