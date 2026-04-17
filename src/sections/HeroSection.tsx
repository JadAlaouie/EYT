import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, MapPin, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const patternRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background image entrance
      loadTl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' },
        0
      );

      // Pattern entrance
      loadTl.fromTo(
        patternRef.current,
        { opacity: 0, x: 100 },
        { opacity: 0.15, x: 0, duration: 1.2, ease: 'power2.out' },
        0.2
      );

      // Content entrance
      const contentElements = contentRef.current?.children;
      if (contentElements) {
        loadTl.fromTo(
          contentElements,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          0.5
        );
      }

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            if (contentRef.current) {
              gsap.set(contentRef.current.children, { y: 0, opacity: 1 });
            }
            gsap.set(imageRef.current, { scale: 1, opacity: 1 });
            gsap.set(patternRef.current, { x: 0, opacity: 0.15 });
          }
        }
      });

      // Exit animations
      if (contentRef.current) {
        scrollTl.fromTo(
          contentRef.current.children,
          { y: 0, opacity: 1 },
          { y: '-15vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
          0.70
        );
      }

      scrollTl.fromTo(
        imageRef.current,
        { scale: 1, opacity: 1 },
        { scale: 1.03, opacity: 0.4, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(
        patternRef.current,
        { x: 0, opacity: 0.15 },
        { x: -100, opacity: 0, ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-10 flex items-center justify-center"
    >
      {/* Background Image - Your Homepage Photo */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/homepage_main.png"
          alt="EYT Burger - Built by meat lovers"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Brand Pattern Overlay - Right Side */}
      <div
        ref={patternRef}
        className="absolute right-0 top-0 w-1/2 h-full pattern-diagonal opacity-0"
        style={{ mixBlendMode: 'overlay' }}
      />

      {/* Color Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#C14F2F]/80 via-[#C14F2F]/50 to-transparent" />

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6">
        <div className="font-display text-[#F6E7D8] text-2xl md:text-3xl tracking-tight">
          EYT<span className="text-[#F6E7D8]/70">.</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a href="#menu" className="font-mono-label text-[#F6E7D8] hover:opacity-60 transition-opacity">
            Menu
          </a>
          <a href="#story" className="font-mono-label text-[#F6E7D8] hover:opacity-60 transition-opacity">
            Story
          </a>
          <a href="#locations" className="font-mono-label text-[#F6E7D8] hover:opacity-60 transition-opacity">
            Locations
          </a>
        </div>
      </nav>

      {/* Content - Left Aligned */}
      <div
        ref={contentRef}
        className="relative z-10 w-full px-6 md:px-12 pt-20"
      >
        <div className="max-w-xl">
          {/* Tagline */}
          <p className="font-mono-label text-[#F6E7D8]/70 mb-4">
            Premium Burger Experience
          </p>

          {/* Headline */}
          <h1 className="font-display text-[#F6E7D8] text-shadow-dark text-[clamp(42px,10vw,90px)] leading-[0.9] mb-6">
            BUILT BY
            <br />
            MEAT LOVERS.
          </h1>

          {/* Subline */}
          <p className="text-[#F6E7D8]/90 text-lg md:text-xl mb-10 max-w-md">
            Crafted with purpose. Premium meat, honest ingredients, a better dining experience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-2">
              <Menu className="w-4 h-4" />
              View Menu
            </button>
            <button className="btn-outline-cream flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Visit Us
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Brand Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#111111]/90 backdrop-blur-sm py-4 px-6 md:px-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="font-mono-label text-[#F6E7D8]/60">Wagyu</span>
            <span className="font-mono-label text-[#F6E7D8]/60">Brisket</span>
            <span className="font-mono-label text-[#F6E7D8]/60">Rib-Eye</span>
          </div>
          <button className="btn-cream text-sm py-2 px-4 flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}
