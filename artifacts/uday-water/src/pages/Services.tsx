import React from 'react';
import { Reveal } from '@/components/Reveal';
import { Phone, Droplet, Factory, Home as HomeIcon, AlertTriangle } from 'lucide-react';

export default function Services() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={`${import.meta.env.BASE_URL}images/udaytanker2.webp`} 
            alt="Water Tanker Services" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center hero-text">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-marathi font-bold mb-4 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">आमच्या सेवा</h1>
            <p className="text-xl md:text-2xl font-serif text-yellow-200 max-w-2xl mx-auto drop-shadow-md">
              Our Services | Water Tanker Supply for Every Need in Nashik
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Listing */}
      <section className="py-20 md:py-32">
        
        {/* Residential */}
        <div className="container mx-auto px-4 mb-24 md:mb-32">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <Reveal direction="right" className="w-full md:w-1/2">
              <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[400px]">
                <img 
                  src={`${import.meta.env.BASE_URL}images/ai-residential.png`} 
                  alt="Residential Services" 
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal direction="left" className="w-full md:w-1/2">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-light-bg text-primary rounded-2xl">
                  <HomeIcon className="w-8 h-8" />
                </div>
                <h2 className="text-4xl font-serif font-bold text-navy">Residential Supply</h2>
              </div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We ensure that your daily life is never interrupted by water shortages. Perfect for apartments, housing societies, and private bungalows across Nashik.
              </p>
              <ul className="space-y-4 mb-8">
                {['Drinking & Domestic Usage', 'Society Tanks & Sump Filling', 'Capacities: 5,000L to 20,000L', 'Fast response during summer months'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <Droplet className="w-5 h-5 text-accent" /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Industrial */}
        <div className="bg-light-bg py-24 md:py-32 mb-24 md:mb-32">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
              <Reveal direction="left" className="w-full md:w-1/2">
                <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[400px]">
                  <img 
                    src={`${import.meta.env.BASE_URL}images/ai-industrial.png`} 
                    alt="Industrial Services" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal direction="right" className="w-full md:w-1/2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-white text-primary rounded-2xl shadow-sm">
                    <Factory className="w-8 h-8" />
                  </div>
                  <h2 className="text-4xl font-serif font-bold text-navy">Industrial & MIDC</h2>
                </div>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Factories and manufacturing plants require massive, continuous water supply. We serve Satpur MIDC, Ambad MIDC, and other industrial zones with dedication.
                </p>
                <ul className="space-y-4 mb-8">
                  {['Cooling Towers & Boiler Supply', 'Construction Site Water', 'Bulk Order Contracts available', 'Routine daily schedules'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                      <Droplet className="w-5 h-5 text-primary" /> {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Commercial */}
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="bg-gradient-to-br from-navy to-navy/90 rounded-3xl p-8 md:p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10">
                <Droplet className="w-64 h-64 -mb-10 -mr-10" />
              </div>
              <div className="relative z-10 max-w-3xl">
                <h2 className="text-4xl font-serif font-bold mb-6 text-accent">Commercial & Events</h2>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Hosting a large wedding? Running a hospital or hotel? We provide premium quality water for all commercial needs.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/10 p-4 rounded-xl border border-white/20">Hotels & Restaurants</div>
                  <div className="bg-white/10 p-4 rounded-xl border border-white/20">Hospitals & Clinics</div>
                  <div className="bg-white/10 p-4 rounded-xl border border-white/20">Banquet Halls / Lawns</div>
                  <div className="bg-white/10 p-4 rounded-xl border border-white/20">Shopping Malls</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-primary text-white py-12 border-t-4 border-accent">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white/20 rounded-full animate-pulse-slow">
                <AlertTriangle className="w-10 h-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">🚨 24/7 Emergency Delivery</h3>
                <p className="text-white/80">Running out of water? We dispatch immediately.</p>
              </div>
            </div>
            <a 
              href="tel:08552888123" 
              className="px-8 py-4 rounded-full bg-white text-primary font-bold text-xl shadow-xl hover:-translate-y-1 transition-transform whitespace-nowrap flex items-center gap-2"
            >
              <Phone className="w-6 h-6" />
              085528 88123
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Note */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <Reveal>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
              <h4 className="text-2xl font-bold text-navy mb-4">Pricing & Rates</h4>
              <p className="text-gray-600 mb-6">
                Prices vary based on distance, quantity, and seasonal demand. We guarantee fair, transparent pricing. <strong className="text-primary">Regular customers get priority dispatch and preferred rates.</strong>
              </p>
              <a href="/contact" className="text-accent font-bold hover:text-primary transition-colors underline decoration-2 underline-offset-4">
                Contact us for an exact quote today
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
