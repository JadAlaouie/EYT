import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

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

      // Left panel entrance
      gsap.fromTo(
        leftPanelRef.current,
        { x: '-10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'top 30%',
            scrub: 0.5
          }
        }
      );

      // Right panel entrance
      gsap.fromTo(
        rightPanelRef.current,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 25%',
            scrub: 0.5
          }
        }
      );

      // Content paragraphs
      const paragraphs = contentRef.current?.querySelectorAll('p');
      if (paragraphs) {
        paragraphs.forEach((p) => {
          gsap.fromTo(
            p,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              scrollTrigger: {
                trigger: p,
                start: 'top 90%',
                end: 'top 70%',
                scrub: 0.5
              }
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative z-30 bg-[#F6E7D8] py-20 md:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-diagonal opacity-5" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 border-8 border-[#C14F2F]/10 rounded-full" />
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-[#C14F2F]/5 rotate-45" />

      <div className="relative z-10 px-6 md:px-12 max-w-6xl mx-auto">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className="font-display text-[#C14F2F] text-[clamp(48px,10vw,100px)] mb-16 text-center"
        >
          OUR STORY
        </h2>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Panel - Origin */}
          <div
            ref={leftPanelRef}
            className="bg-[#C14F2F] p-8 md:p-10 text-[#F6E7D8]"
          >
            <p className="font-mono-label text-[#F6E7D8]/60 mb-6">
              The Beginning
            </p>
            <p className="text-lg md:text-xl font-medium leading-relaxed mb-6">
              EYT Burger began with a simple passion: a love for great meat.
            </p>
            <p className="text-[#F6E7D8]/80 leading-relaxed">
              Founder Jean Ramia, a dedicated meat lover who values clean eating, discovered Chef Mario's restaurant, Carneo, and immediately connected with the quality behind every dish.
            </p>
          </div>

          {/* Right Panel - Collaboration */}
          <div
            ref={rightPanelRef}
            className="border-4 border-[#C14F2F] p-8 md:p-10"
          >
            <p className="font-mono-label text-[#C14F2F]/60 mb-6">
              The Collaboration
            </p>
            <div ref={contentRef} className="space-y-4">
              <p className="text-[#111111] leading-relaxed">
                A second visit — with his daughter Isabella — turned into a conversation that sparked an idea.
              </p>
              <p className="text-[#111111] leading-relaxed">
                Over laughs and shared passion, Jean invited Chef Mario into a new journey: a burger concept built around premium meat and honest ingredients.
              </p>
              <p className="text-[#C14F2F] font-medium leading-relaxed pt-4 border-t border-[#C14F2F]/20">
                Today, EYT Burger stands on that same philosophy — real quality, real flavor, and a place where meat lovers feel at home.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="font-display text-[#C14F2F] text-4xl md:text-6xl">4</p>
            <p className="font-mono-label text-[#111111]/60 mt-2">Signature Items</p>
          </div>
          <div>
            <p className="font-display text-[#C14F2F] text-4xl md:text-6xl">∞</p>
            <p className="font-mono-label text-[#111111]/60 mt-2">Tastings Done</p>
          </div>
          <div>
            <p className="font-display text-[#C14F2F] text-4xl md:text-6xl">1</p>
            <p className="font-mono-label text-[#111111]/60 mt-2">Passion</p>
          </div>
        </div>
      </div>
    </section>
  );
}
