import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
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

      // Shapes entrance
      const shapes = shapesRef.current?.querySelectorAll('.exp-shape');
      if (shapes) {
        scrollTl.fromTo(
          shapes,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.04, ease: 'power2.out' },
          0
        );
      }

      // Content entrance
      const contentElements = contentRef.current?.children;
      if (contentElements) {
        scrollTl.fromTo(
          contentElements,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.1
        );
      }

      // Exit
      if (contentElements) {
        scrollTl.fromTo(
          contentElements,
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, stagger: 0.03, ease: 'power2.in' },
          0.72
        );
      }

      if (shapes) {
        scrollTl.fromTo(
          shapes,
          { scale: 1, opacity: 1 },
          { scale: 0.5, opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.72
        );
      }

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-[60] flex items-center justify-center bg-[#2D4A3E]"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-icons opacity-5" />

      {/* Decorative Shapes */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="exp-shape absolute top-[10%] left-[15%] w-28 h-28 border-4 border-[#F6E7D8]/20" />
        <div className="exp-shape absolute top-[20%] right-[20%] w-20 h-20 bg-[#C14F2F]/30 rounded-full" />
        <div className="exp-shape absolute bottom-[25%] left-[10%] w-16 h-16 bg-[#F6E7D8]/10 rotate-45" />
        <div className="exp-shape absolute bottom-[15%] right-[15%] w-24 h-24 border-4 border-[#C14F2F]/30 rounded-full" />
        <div className="exp-shape absolute top-[50%] left-[5%] w-12 h-12 bg-[#F6E7D8]/15" />
        <div className="exp-shape absolute top-[60%] right-[8%] w-20 h-20 border-4 border-[#F6E7D8]/10 rotate-12" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        {/* Label */}
        <p className="font-mono-label text-[#F6E7D8]/50 mb-6">
          The Experience
        </p>

        {/* Headline */}
        <h2 className="font-display text-[#F6E7D8] text-[clamp(36px,8vw,72px)] leading-[0.95] mb-8">
          MORE THAN
          <br />
          <span className="text-[#F6E7D8]/70">A BURGER SHOP.</span>
        </h2>

        {/* Subline */}
        <p className="text-[#F6E7D8]/80 text-lg md:text-xl max-w-lg mx-auto mb-10">
          Quality food meets a relaxed, modern diner experience.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <span className="px-4 py-2 bg-[#F6E7D8]/10 text-[#F6E7D8] font-mono-label text-xs">
            FAMILY-FRIENDLY
          </span>
          <span className="px-4 py-2 bg-[#F6E7D8]/10 text-[#F6E7D8] font-mono-label text-xs">
            CASUAL
          </span>
          <span className="px-4 py-2 bg-[#F6E7D8]/10 text-[#F6E7D8] font-mono-label text-xs">
            MODERN
          </span>
        </div>

        {/* Divider */}
        <div className="w-16 h-1 bg-[#C14F2F] mx-auto" />
      </div>
    </section>
  );
}
