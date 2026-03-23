import React from 'react';
import { Reveal } from '@/components/Reveal';
import { CheckCircle2, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 w-full flex items-center justify-center overflow-hidden bg-navy">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={`${import.meta.env.BASE_URL}images/udaybanner.webp`} 
            alt="Uday Water Banner" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center hero-text">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-marathi font-bold mb-4 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">आमची कहाणी</h1>
            <h2 className="text-2xl md:text-4xl font-serif text-yellow-300 drop-shadow-md">Our Story — 27 Years of Trust in Nashik</h2>
          </Reveal>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <Reveal className="w-full lg:w-1/2">
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-6">
                Building Trust Drop by Drop Since 1997
              </h3>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Uday Water Supplier started with a simple mission: to provide clean, accessible water to the growing city of Nashik. What began as a small operation in 1997 has now grown into the city's most reliable water tanker fleet.
                </p>
                <p>
                  Over the past 27 years, we have been the silent force behind countless construction projects in Satpur MIDC, the reliable backup for residential societies during summer shortages, and the trusted partner for major commercial events.
                </p>
                <p className="font-bold text-navy">
                  "Our business is not just about transporting water; it's about delivering relief when people need it most."
                </p>
              </div>
            </Reveal>
            <Reveal direction="left" className="w-full lg:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={`${import.meta.env.BASE_URL}images/udaytanker.webp`} 
                  alt="Uday Water Tanker" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline & Pillars */}
      <section className="py-20 bg-light-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Pillars of Excellence</h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {[
              { title: "विश्वास (Trust)", desc: "27 years of unbroken promises to our customers." },
              { title: "गुणवत्ता (Quality)", desc: "Sourcing only the cleanest water for your safety." },
              { title: "वेळेत सेवा (Punctuality)", desc: "When we say we'll be there, we'll be there." },
              { title: "स्थानिक संपर्क (Local Roots)", desc: "Deeply connected to the Nashik community." }
            ].map((pillar, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow h-full border border-gray-100">
                  <CheckCircle2 className="w-12 h-12 text-accent mb-6" />
                  <h4 className="text-2xl font-bold text-navy mb-4 font-marathi">{pillar.title}</h4>
                  <p className="text-gray-600">{pillar.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="bg-navy rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px] opacity-20"></div>
              <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 relative z-10">Visit Our Office</h3>
              <p className="text-xl text-gray-300 mb-8 relative z-10 max-w-2xl mx-auto">
                Satpur MIDC Rd, behind ABB Company, Someshwar Colony, Satpur Colony, Nashik
              </p>
              <a 
                href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-navy px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors relative z-10 shadow-xl"
              >
                <MapPin className="w-5 h-5 text-primary" />
                View on Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
