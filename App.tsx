import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Tech from './components/Tech';
import Doctor from './components/Doctor';
import Team from './components/Team';
import Footer from './components/Footer';
import TreatmentView from './components/TreatmentView';

const App: React.FC = () => {
  const [activeTreatment, setActiveTreatment] = useState<any>(null);

  // Glaze Dental Pune - Realistic Treatment Data
  const treatments: Record<string, any> = {
    'implants': {
      id: 'SPEC-IMPLANT',
      title: 'Advanced Implant Restoration',
      description: 'Permanent structural restoration.',
      longDesc: 'Regain your confidence with high-precision biocompatible implants. Our Hadapsar centre uses 3D planning for flawless osseointegration and natural aesthetics, ensuring a lifelong foundation.',
      specs: [
        { label: 'Biocompatibility', value: 'Titanium Grade 5' },
        { label: 'Osseointegration', value: 'High-Success Rate' },
        { label: 'Clinician', value: 'Dr. Ashish Gadekar' },
        { label: 'Technology', value: 'Digital 3D Suite' }
      ]
    },
    'rct': {
      id: 'SPEC-RCT',
      title: 'Single-Sitting Root Canal',
      description: 'Painless endodontic excellence.',
      longDesc: 'Revolutionary painless endodontics. We save your natural tooth using rotary technology in just one sitting, maintaining structural integrity with minimal operative stress.',
      specs: [
        { label: 'Duration', value: 'Single Sitting' },
        { label: 'Technology', value: 'Rotary Endodontics' },
        { label: 'Protocol', value: 'Painless Anesthesia' },
        { label: 'Outcome', value: 'Tooth Preservation' }
      ]
    },
    'veneers': {
      id: 'SPEC-COSMETIC',
      title: 'Artistic Smile Makeovers',
      description: 'Hand-layered ceramic masterworks.',
      longDesc: 'Veneers and whitening curated for your face shape. Using high-definition porcelain and biological architecture, we create the signature smile you deserve.',
      specs: [
        { label: 'Material', value: 'Ultra-Thin Ceramic' },
        { label: 'Synthesis', value: 'Hand-Layered' },
        { label: 'Planning', value: 'Facial Mapping' }
      ]
    }
  };

  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const outline = document.getElementById('cursor-outline');

    const moveCursor = (e: MouseEvent) => {
      if (dot && outline) {
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';

        outline.animate({
          left: e.clientX + 'px',
          top: e.clientY + 'px'
        }, { duration: 500, fill: "forwards" });
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--clr-bg)] font-sans selection:bg-[var(--clr-accent)] selection:text-[var(--clr-bg)] overflow-x-hidden texture-soul">

      {/* Custom Cursor */}
      <div id="cursor-dot" />
      <div id="cursor-outline" />

      {/* Global Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="glow-orb top-[-10%] left-[-10%] scale-150 rotate-45" />
        <div className="glow-orb bottom-[-10%] right-[-10%] opacity-50" />
        <div className="absolute inset-0 texture-soul opacity-10" />
      </div>

      <main className="relative z-10 transition-all duration-700">
        {activeTreatment ? (
          <TreatmentView
            data={treatments[activeTreatment] || treatments['implants']}
            onBack={() => {
              setActiveTreatment(null);
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <>
            <Hero />
            <Services onOpenTreatment={(id: string) => setActiveTreatment(id)} />
            <Process />
            <Tech />
            <Doctor />
            <Team />
            <Footer />
          </>
        )}
      </main>
    </div>
  );
};

export default App;