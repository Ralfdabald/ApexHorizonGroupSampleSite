import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cinematic slow drone zoom effect on background
      gsap.to(bgRef.current, {
        scale: 1.15,
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true
      });

      // Text reveal animation
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2
      });

      // Pinning the hero for the linear narrative scroll effect
      // We will handle the scroll pinning inside the main App or Pillar section 
      // but we can add a subtle parallax here
      gsap.to(textRef.current, {
        y: 200,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden bg-charcoal flex items-center justify-center">
      {/* Background Image simulating Drone Footage */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 origin-center bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')` }}
      />
      
      {/* Blueprint Grid Overlay Animation */}
      <div className="absolute inset-0 z-10 opacity-20 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,103,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,103,0,0.2) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal via-transparent to-transparent" />

      <div ref={textRef} className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-start justify-center">
        <p className="hero-text text-clay font-bold tracking-widest uppercase mb-4 text-sm md:text-base selection:bg-clay selection:text-charcoal block">
          Apex Horizon Group
        </p>
        <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-heading text-cream leading-[1.1] mb-6 max-w-5xl selection:bg-clay selection:text-charcoal block">
          Transforming complex blueprints into <span className="italic font-sans text-clay">enduring landmarks.</span>
        </h1>
        <p className="hero-text text-lg md:text-2xl text-cream/80 max-w-2xl mb-12 font-sans italic selection:bg-clay selection:text-charcoal block">
          Through precision engineering and transparent partnership.
        </p>
        
        <button className="hero-text group relative inline-flex items-center justify-center bg-clay text-charcoal font-bold tracking-wider uppercase px-8 py-4 overflow-hidden transition-transform duration-300 active:scale-[0.97]">
          <span className="relative z-10 flex items-center gap-2">
            Explore Portfolio <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-cream origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
        </button>
      </div>
    </section>
  );
}
