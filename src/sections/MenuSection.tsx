import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { name: 'Rib-Eye Steak Sandwich', badge: 'NEW' },
  { name: 'Wagyu Burger', badge: 'SIGNATURE' },
  { name: 'Classic Burger', badge: null },
  { name: 'Brisket Burger', badge: 'POPULAR' },
];

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Left panel entrance
      scrollTl.fromTo(
        leftRef.current,
        { x: '-50vw' },
        { x: 0, ease: 'power2.out' },
        0
      );

      // Right panel entrance
      scrollTl.fromTo(
        rightRef.current,
        { x: '50vw' },
        { x: 0, ease: 'power2.out' },
        0
      );

      // Menu items stagger
      const items = itemsRef.current?.querySelectorAll('.menu-item');
      if (items) {
        scrollTl.fromTo(
          items,
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.15
        );
      }

      // Exit
      scrollTl.fromTo(
        [leftRef.current, rightRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="section-pinned z-50 flex bg-[#111111]"
    >
      {/* Left Side - Graphic */}
      <div
        ref={leftRef}
        className="absolute left-0 top-0 w-1/2 h-full bg-[#C14F2F] flex items-center justify-center overflow-hidden"
      >
        {/* Pattern */}
        <div className="absolute inset-0 pattern-diagonal opacity-20" />
        
        {/* Large Typography */}
        <div className="relative z-10 text-center px-8">
          <p className="font-mono-label text-[#F6E7D8]/50 mb-4">Our Menu</p>
          <h2 className="font-display text-[#F6E7D8] text-[clamp(60px,12vw,140px)] leading-[0.85]">
            OUR
            <br />
            SIGNA
            <br />
            TURES
          </h2>
          <div className="mt-8 w-20 h-1 bg-[#F6E7D8]/40 mx-auto" />
        </div>

        {/* Decorative */}
        <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-[#F6E7D8]/20 rounded-full" />
        <div className="absolute top-20 right-20 w-16 h-16 bg-[#2D4A3E]/50 rotate-45" />
      </div>

      {/* Right Side - Menu List */}
      <div
        ref={rightRef}
        className="absolute right-0 top-0 w-1/2 h-full bg-[#F6E7D8] flex items-center px-8 md:px-16"
      >
        <div className="w-full max-w-md">
          <p className="font-mono-label text-[#C14F2F]/60 mb-8">
            After rounds of tasting and refinement
          </p>

          {/* Menu Items */}
          <div ref={itemsRef} className="space-y-4 mb-10">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="menu-item flex items-center justify-between py-4 border-b border-[#111111]/10 group cursor-pointer hover:border-[#C14F2F]/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {item.badge && (
                    <span className="font-mono-label text-[10px] bg-[#C14F2F] text-[#F6E7D8] px-2 py-1">
                      {item.badge}
                    </span>
                  )}
                  <span className="text-[#111111] font-medium text-lg group-hover:text-[#C14F2F] transition-colors">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="flex items-start gap-3 mb-8 p-4 bg-[#C14F2F]/5">
            <Star className="w-5 h-5 text-[#C14F2F] flex-shrink-0 mt-0.5" />
            <p className="text-[#111111]/70 text-sm">
              Each served with our signature fries — finished with a beef tallow blend for unmatched taste.
            </p>
          </div>

          {/* CTA */}
          <button className="btn-primary flex items-center gap-2 w-full justify-center">
            See Full Menu
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
