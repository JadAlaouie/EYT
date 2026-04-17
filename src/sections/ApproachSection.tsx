import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Beef, Heart, Home, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const approachItems = [
  {
    icon: Beef,
    title: 'Premium Cuts',
    text: 'High-quality ingredients sourced with care'
  },
  {
    icon: Heart,
    title: 'Health Conscious',
    text: 'A menu designed for mindful food lovers'
  },
  {
    icon: Home,
    title: 'Modern Experience',
    text: 'Casual, welcoming, perfectly balanced'
  },
  {
    icon: Flame,
    title: 'Beef Tallow Fries',
    text: 'Cooked for deeper flavor and authenticity'
  }
];

export default function ApproachSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline entrance
      gsap.fromTo(
        headlineRef.current,
        { x: '-8vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 40%',
            scrub: 0.5
          }
        }
      );

      // Intro entrance
      gsap.fromTo(
        introRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'top 35%',
            scrub: 0.5
          }
        }
      );

      // Items stagger
      const items = itemsRef.current?.querySelectorAll('.approach-card');
      if (items) {
        items.forEach((item, index) => {
          gsap.fromTo(
            item,
            { y: 50, opacity: 0, rotation: index % 2 === 0 ? -3 : 3 },
            {
              y: 0,
              opacity: 1,
              rotation: 0,
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                end: 'top 60%',
                scrub: 0.5
              }
            }
          );
        });
      }

      // Closing entrance
      gsap.fromTo(
        closingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: closingRef.current,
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
      className="relative z-40 bg-[#C14F2F] py-20 md:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-icons opacity-5" />

      {/* Decorative Shapes */}
      <div className="absolute top-10 left-10 w-40 h-40 border-4 border-[#F6E7D8]/10 rounded-full" />
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-[#2D4A3E]/30 rotate-12" />

      <div className="relative z-10 px-6 md:px-12 max-w-6xl mx-auto">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display text-[#F6E7D8] text-[clamp(40px,8vw,80px)] mb-6"
        >
          THE EYT
          <br />
          <span className="text-[#F6E7D8]/70">APPROACH</span>
        </h2>

        {/* Intro */}
        <p
          ref={introRef}
          className="text-[#F6E7D8]/80 text-lg md:text-xl max-w-xl mb-16"
        >
          Everything starts with quality meat and careful preparation.
        </p>

        {/* Cards Grid */}
        <div
          ref={itemsRef}
          className="grid sm:grid-cols-2 gap-6 mb-16"
        >
          {approachItems.map((item, index) => (
            <div
              key={index}
              className="approach-card bg-[#F6E7D8]/10 backdrop-blur-sm border border-[#F6E7D8]/20 p-8 hover:bg-[#F6E7D8]/15 transition-colors"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-[#F6E7D8] flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-[#C14F2F]" />
                </div>
                <div>
                  <h3 className="font-display text-[#F6E7D8] text-xl mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#F6E7D8]/70 text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Closing */}
        <p
          ref={closingRef}
          className="text-[#F6E7D8] text-xl md:text-2xl font-medium text-center border-t border-[#F6E7D8]/20 pt-10"
        >
          Every choice was intentional:
          <br />
          <span className="text-[#F6E7D8]/80">fewer items, better execution.</span>
        </p>
      </div>
    </section>
  );
}
