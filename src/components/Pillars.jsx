import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    num: "01",
    title: "Intelligent Pre-Construction",
    desc: "Utilizing BIM (Building Information Modeling) and AI-driven cost forecasting to eliminate surprises before the first stone is turned.",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
  },
  {
    num: "02",
    title: "Master Craftsmanship",
    desc: "A 'people-first' dedication to superior finish quality, backed by a multi-generational legacy of trade expertise.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
  },
  {
    num: "03",
    title: "Sustainable Resilience",
    desc: "Integrating LEED-certified materials and climate-adaptive engineering to ensure structures outlast the century.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
  }
];

export default function Pillars() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Linear Narrative Protocol: Stacking Cards
      cardsRef.current.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top top",
          endTrigger: containerRef.current,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
          scrub: true,
        });

        // Slight fade and zoom as the next card stacks up
        if (i < cardsRef.current.length - 1) {
          gsap.to(card, {
            scale: 0.95,
            opacity: 0.5,
            scrollTrigger: {
              trigger: cardsRef.current[i + 1],
              start: "top bottom",
              end: "top top",
              scrub: true,
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-charcoal">
      {pillars.map((pillar, i) => (
        <div 
          key={pillar.num}
          ref={el => cardsRef.current[i] = el}
          className="h-screen w-full flex items-center justify-center sticky top-0"
          style={{ zIndex: i + 1 }}
        >
          {/* Card Container simulating obsidian vault materials */}
          <div className="w-[90%] max-w-6xl h-[70vh] bg-moss/90 backdrop-blur-md border border-clay/20 p-8 shadow-2xl flex flex-col md:flex-row items-center gap-12 rounded-sm overflow-hidden relative group">
            
            {/* The Broken Grid Architecture Element: Image overlapping the box slightly */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 md:opacity-100 md:relative md:w-1/2 md:h-[110%] md:-my-10 transform translate-x-4 md:-translate-y-4 shadow-xl z-0 overflow-hidden">
              <img 
                src={pillar.img} 
                alt={pillar.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out grayscale hover:grayscale-0"
              />
              <div className="absolute inset-0 border-2 border-clay/50 scale-95 opacity-50 z-10 pointer-events-none" />
            </div>

            <div className="w-full md:w-1/2 z-10  flex flex-col justify-center h-full relative">
               <div className="text-clay font-heading text-8xl md:text-9xl font-bold opacity-10 absolute -top-8 -left-8 pointer-events-none">
                 {pillar.num}
               </div>
               <h2 className="text-3xl md:text-5xl font-heading text-cream mb-6 leading-tight">
                 {pillar.title}
               </h2>
               <div className="w-24 h-1 bg-clay mb-6" />
               <p className="text-xl text-cream/70 font-sans italic leading-relaxed">
                 {pillar.desc}
               </p>
            </div>
            
          </div>
        </div>
      ))}
    </section>
  );
}
