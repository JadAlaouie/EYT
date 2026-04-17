import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function NameSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const eytRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Pattern entrance
      scrollTl.fromTo(
        patternRef.current,
        { scale: 1.3, opacity: 0 },
        { scale: 1, opacity: 0.15, ease: 'none' },
        0
      );

      // EYT entrance
      scrollTl.fromTo(
        eytRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'power2.out' },
        0.05
      );

      // Content entrance
      if (contentRef.current) {
        scrollTl.fromTo(
          contentRef.current.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.15
        );
      }

      // Exit
      scrollTl.fromTo(
        eytRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.8, opacity: 0, ease: 'power2.in' },
        0.72
      );

      if (contentRef.current) {
        scrollTl.fromTo(
          contentRef.current.children,
          { y: 0, opacity: 1 },
          { y: '-8vh', opacity: 0, stagger: 0.03, ease: 'power2.in' },
          0.72
        );
      }

      scrollTl.fromTo(
        patternRef.current,
        { opacity: 0.15 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-[70] flex items-center justify-center bg-[#C14F2F]"
    >
      {/* Pattern Background */}
      <div
        ref={patternRef}
        className="absolute inset-0 pattern-diagonal opacity-0"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Large EYT */}
        <div ref={eytRef} className="mb-6">
          <h2 className="font-display text-[#F6E7D8] text-[clamp(100px,25vw,280px)] leading-none tracking-tighter">
            EYT
          </h2>
        </div>

        {/* Sub Content */}
        <div ref={contentRef}>
          <p className="text-[#F6E7D8]/70 text-xl md:text-2xl mb-4">
            (It's how we say <span className="text-[#F6E7D8] font-display">Eight</span>)
          </p>

          <div className="w-20 h-1 bg-[#F6E7D8]/30 mx-auto mb-6" />

          <p className="text-[#F6E7D8]/80 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            A playful reinterpretation of "Eight" — reflecting creativity, precision, and the idea that great things come together through small details.
          </p>

          {/* Number 8 Graphic */}
          <div className="mt-10 flex justify-center">
            <div className="w-16 h-16 border-4 border-[#F6E7D8]/30 rounded-full flex items-center justify-center">
              <span className="font-display text-[#F6E7D8] text-3xl">8</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-20 left-20 w-12 h-12 bg-[#2D4A3E]/40 rotate-12" />
      <div className="absolute bottom-20 right-20 w-20 h-20 border-4 border-[#F6E7D8]/10 rounded-full" />
    </section>
  );
}
