import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PromiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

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
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 0.1, ease: 'none' },
        0
      );

      // Shapes entrance
      const shapes = shapesRef.current?.querySelectorAll('.shape');
      if (shapes && shapes.length > 0) {
        scrollTl.fromTo(
          shapes,
          { scale: 0, rotation: -45 },
          { scale: 1, rotation: 0, stagger: 0.03, ease: 'power2.out' },
          0.05
        );
      }

      // Content entrance
      if (contentRef.current) {
        scrollTl.fromTo(
          contentRef.current.children,
          { y: 80, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.04, ease: 'power2.out' },
          0.1
        );
      }

      // Exit
      if (contentRef.current) {
        scrollTl.fromTo(
          contentRef.current.children,
          { y: 0, opacity: 1 },
          { y: '-12vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.70
        );
      }

      if (shapes && shapes.length > 0) {
        scrollTl.fromTo(
          shapes,
          { scale: 1, rotation: 0 },
          { scale: 0, rotation: 45, stagger: 0.02, ease: 'power2.in' },
          0.70
        );
      }

      scrollTl.fromTo(
        patternRef.current,
        { opacity: 0.1 },
        { opacity: 0, ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-20 flex items-center justify-center bg-[#C14F2F]"
    >
      {/* Icon Pattern Background */}
      <div
        ref={patternRef}
        className="absolute inset-0 pattern-icons opacity-0"
      />

      {/* Decorative Shapes */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="shape absolute top-[15%] left-[10%] w-20 h-20 border-4 border-[#F6E7D8]/30 rounded-full" />
        <div className="shape absolute top-[25%] right-[15%] w-16 h-16 bg-[#F6E7D8]/20 rotate-45" />
        <div className="shape absolute bottom-[20%] left-[20%] w-24 h-24 border-4 border-[#F6E7D8]/20" />
        <div className="shape absolute bottom-[30%] right-[10%] w-12 h-12 bg-[#2D4A3E]/40 rounded-full" />
        <div className="shape absolute top-[60%] left-[5%] w-8 h-8 bg-[#F6E7D8]/30 rotate-12" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        {/* Label */}
        <p className="font-mono-label text-[#F6E7D8]/60 mb-6">
          Our Promise
        </p>

        {/* Headline */}
        <h2 className="font-display text-[#F6E7D8] text-[clamp(36px,8vw,80px)] leading-[0.95] mb-8">
          PREMIUM MEAT.
          <br />
          <span className="text-[#F6E7D8]/80">HONEST INGREDIENTS.</span>
        </h2>

        {/* Subline */}
        <p className="text-[#F6E7D8]/80 text-lg md:text-xl max-w-xl mx-auto mb-4">
          A better burger experience — no shortcuts.
        </p>

        {/* Divider */}
        <div className="w-24 h-1 bg-[#F6E7D8]/40 mx-auto mb-4" />

        {/* Tagline */}
        <p className="font-mono-label text-[#F6E7D8]/50">
          Quality first. Always.
        </p>
      </div>
    </section>
  );
}
