import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Handshake, Mail, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function VisionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 40%',
            scrub: 0.5
          }
        }
      );

      // Content entrance
      const contentElements = contentRef.current?.querySelectorAll('.vision-text');
      if (contentElements) {
        contentElements.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                end: 'top 65%',
                scrub: 0.5
              }
            }
          );
        });
      }

      // CTA entrance
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 0.5
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-[80] bg-[#F6E7D8] py-20 md:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-icons opacity-5" />

      {/* Decorative */}
      <div className="absolute top-10 right-10 w-40 h-40 border-8 border-[#C14F2F]/10 rounded-full" />
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-[#C14F2F]/5 rotate-12" />

      <div className="relative z-10 px-6 md:px-12 max-w-4xl mx-auto">
        {/* Title */}
        <h2
          ref={titleRef}
          className="font-display text-[#C14F2F] text-[clamp(48px,10vw,100px)] mb-12 text-center"
        >
          OUR VISION
        </h2>

        {/* Content */}
        <div ref={contentRef} className="space-y-8 mb-12">
          <p className="vision-text text-[#111111] text-lg md:text-xl leading-relaxed">
            Led by founder <span className="font-semibold text-[#C14F2F]">Jean Ramia</span> alongside <span className="font-semibold text-[#C14F2F]">Chef Mario</span> and a team of trusted partners, EYT Burger is built with one goal: to create a strong local brand with the ambition to grow beyond borders.
          </p>

          <div className="vision-text w-full h-px bg-[#C14F2F]/20" />

          <p className="vision-text text-[#6E6A63] text-base md:text-lg leading-relaxed">
            From daily operations to menu development, the team remains hands-on — constantly refining the experience and pushing EYT toward becoming a recognizable lifestyle burger brand locally and internationally.
          </p>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-wrap justify-center gap-4">
          <button className="btn-primary flex items-center gap-2">
            <Handshake className="w-4 h-4" />
            Partner With Us
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="btn-outline flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Contact
          </button>
        </div>

        {/* Brand Tags */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {['LOCAL', 'QUALITY', 'GROWTH', 'PASSION'].map((tag, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-[#C14F2F]/10 text-[#C14F2F] font-mono-label text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
