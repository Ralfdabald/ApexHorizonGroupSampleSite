import { useRef, useState } from 'react';
import { ArrowRight, HardHat, Building, Home, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function CTA() {
  const containerRef = useRef(null);
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(null);

  useGSAP(() => {
    gsap.from('.cta-content', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, { scope: containerRef });

  const projectTypes = [
    { id: 'industrial', label: 'Industrial', icon: HardHat },
    { id: 'commercial', label: 'Commercial', icon: Building },
    { id: 'luxury', label: 'Luxury Residential', icon: Home },
  ];

  return (
    <section ref={containerRef} className="relative min-h-[90vh] bg-moss py-24 flex items-center justify-center border-t-2 border-clay/10">
      {/* Blueprint Grid Overlay Animation */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,103,0,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,103,0,0.2) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="cta-content container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-heading text-cream mb-6">
            Build Your Legacy.
          </h2>
          <p className="text-xl text-cream/70 font-sans italic max-w-2xl mx-auto">
            Partner with engineering experts to turn your architectural vision into an enduring physical asset.
          </p>
        </div>

        <div className="bg-charcoal p-8 md:p-12 border border-clay/20 shadow-2xl rounded-sm">
          {step === 1 && (
            <div className="space-y-8 fade-in">
              <h3 className="text-2xl font-heading text-cream flex items-center gap-3">
                <span className="text-clay">01.</span> Select Project Scope
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projectTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col items-center justify-center p-8 border-2 transition-all duration-300 group ${
                        selectedType === type.id 
                          ? 'border-clay bg-clay/10 text-clay' 
                          : 'border-moss/50 hover:border-clay/50 text-cream/70 hover:text-cream'
                      }`}
                    >
                      <Icon className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="font-heading font-semibold uppercase tracking-wide">{type.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-8">
                <button 
                  onClick={() => selectedType && setStep(2)}
                  disabled={!selectedType}
                  className="group relative inline-flex items-center justify-center bg-clay text-charcoal font-bold tracking-wider uppercase px-8 py-4 overflow-hidden transition-transform duration-300 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Next Step <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-cream origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 fade-in flex flex-col items-center text-center py-12">
              <div className="w-20 h-20 bg-clay/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-clay" />
              </div>
              <h3 className="text-3xl font-heading text-cream mb-4">
                Consultation Requested
              </h3>
              <p className="text-cream/70 font-sans text-lg max-w-md mx-auto">
                Our lead engineers will review the preliminary requirements for your {selectedType} project and reach out within 24 hours.
              </p>
              <button 
                onClick={() => { setStep(1); setSelectedType(null); }}
                className="mt-8 text-clay underline font-heading uppercase text-sm hover:text-cream transition-colors"
               >
                 Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
