import React from 'react';
import { Link } from 'wouter';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { Phone, MapPin, Droplet, Clock, ShieldCheck, Zap, Star, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export default function Home() {
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={`${import.meta.env.BASE_URL}images/uday.jpg`} 
            alt="Uday Water Supplier Fleet" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy/80"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white mt-12 hero-text">
          <Reveal delay={0.1}>
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm md:text-base font-medium mb-6 uppercase tracking-widest text-gold">
              Residential • Industrial • Commercial | 24/7 Available
            </span>
          </Reveal>
          
          <Reveal delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-marathi font-bold mb-6 text-balance leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              नाशिकचा विश्वासू<br className="hidden md:block"/> पाणी पुरवठादार
            </h1>
          </Reveal>
          
          <Reveal delay={0.3}>
            <p className="text-xl md:text-3xl font-serif text-yellow-200 mb-10 text-balance max-w-3xl mx-auto drop-shadow-md">
              Nashik's Most Trusted Water Tanker Supplier Since 1997
            </p>
          </Reveal>
          
          <Reveal delay={0.4} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="tel:08552888123" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-lg shadow-[0_0_20px_rgba(192,57,43,0.4)] hover:shadow-[0_0_30px_rgba(192,57,43,0.6)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Call Now: 085528 88123
            </a>
            <a 
              href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-navy font-bold text-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </Reveal>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center p-2">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* TRUST BAR / STATS */}
      <section ref={statsRef} className="bg-navy py-12 border-t-4 border-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div className="px-4">
              <div className="text-3xl md:text-5xl font-bold text-gold mb-2 font-serif flex items-center justify-center gap-1">
                ⭐ {statsInView ? <CountUp end={5.0} decimals={1} duration={2} /> : "0.0"}
              </div>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-xs md:text-sm">Google Rating</p>
            </div>
            <div className="px-4">
              <div className="text-3xl md:text-5xl font-bold text-white mb-2 font-serif">
                {statsInView ? <CountUp end={27} duration={2.5} /> : "0"}+
              </div>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-xs md:text-sm">Years Trusted</p>
            </div>
            <div className="px-4">
              <div className="text-3xl md:text-5xl font-bold text-white mb-2 font-serif">
                {statsInView ? <CountUp end={5000} duration={2.5} separator="," /> : "0"}+
              </div>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-xs md:text-sm">Happy Customers</p>
            </div>
            <div className="px-4">
              <div className="text-3xl md:text-5xl font-bold text-white mb-2 font-serif">
                24/7
              </div>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-xs md:text-sm">Active Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-20 md:py-32 bg-light-bg overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <Reveal direction="right" className="w-full lg:w-1/2">
              <div className="relative">
                <div className="absolute inset-0 bg-accent rounded-3xl transform rotate-3 scale-105 opacity-20"></div>
                <img 
                  src={`${import.meta.env.BASE_URL}images/udaybanner.webp`} 
                  alt="Uday Water Supplier Banner" 
                  className="relative z-10 w-full rounded-3xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500"
                />
              </div>
            </Reveal>
            
            <Reveal direction="left" className="w-full lg:w-1/2">
              <h2 className="text-primary font-marathi text-2xl mb-2">॥ श्री ॥ — आमच्याबद्दल</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
                About Uday Water Supplier
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Since 1997, Uday Water Supplier has been the most trusted name for water tanker services in Nashik. Founded on the principles of trust, punctuality, and purity, we have served hundreds of residential colonies, industrial factories, and commercial establishments.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our modern fleet of well-maintained tankers ensures that you receive clean water exactly when you need it—whether it's a scheduled delivery or a midnight emergency.
              </p>
              
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark group">
                Read Our Full Story 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-primary font-marathi text-2xl mb-2">आमच्या सेवा</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
                Complete Water Solutions
              </h3>
              <p className="text-gray-600 text-lg">
                From small residential societies to massive industrial plants in MIDC, we have the capacity and fleet to meet your exact water requirements.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Residential */}
            <Reveal delay={0.1}>
              <div className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white border border-gray-100">
                <div className="h-48 md:h-64 relative overflow-hidden">
                  <img src={`${import.meta.env.BASE_URL}images/ai-residential.png`} alt="Residential Water" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                  <h4 className="absolute bottom-6 left-6 text-2xl font-bold text-white flex items-center gap-2">
                    <Droplet className="text-accent" /> Residential
                  </h4>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 mb-6">Fast and pure water delivery for apartments, bungalows, and housing societies across Nashik.</p>
                  <Link href="/services" className="text-navy font-bold group-hover:text-primary transition-colors">Explore →</Link>
                </div>
              </div>
            </Reveal>

            {/* Industrial */}
            <Reveal delay={0.2}>
              <div className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white border border-gray-100">
                <div className="h-48 md:h-64 relative overflow-hidden">
                  <img src={`${import.meta.env.BASE_URL}images/ai-industrial.png`} alt="Industrial Water" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                  <h4 className="absolute bottom-6 left-6 text-2xl font-bold text-white flex items-center gap-2">
                    <Droplet className="text-accent" /> Industrial
                  </h4>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 mb-6">Bulk water supply for MIDC factories, manufacturing plants, and large construction sites.</p>
                  <Link href="/services" className="text-navy font-bold group-hover:text-primary transition-colors">Explore →</Link>
                </div>
              </div>
            </Reveal>

            {/* Commercial */}
            <Reveal delay={0.3}>
              <div className="group rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 bg-white border border-gray-100">
                <div className="h-48 md:h-64 relative overflow-hidden bg-gradient-to-br from-navy to-primary">
                  <div className="absolute inset-0 flex items-center justify-center opacity-20">
                    <Droplet className="w-32 h-32 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                  <h4 className="absolute bottom-6 left-6 text-2xl font-bold text-white flex items-center gap-2">
                    <Droplet className="text-accent" /> Commercial
                  </h4>
                </div>
                <div className="p-8">
                  <p className="text-gray-600 mb-6">Reliable water supply for hotels, hospitals, banquet halls, and large corporate events.</p>
                  <Link href="/services" className="text-navy font-bold group-hover:text-primary transition-colors">Explore →</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 md:py-32 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <Reveal className="w-full lg:w-1/3">
              <h2 className="text-accent font-marathi text-2xl mb-2">का निवडावे?</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                Why Nashik Trusts Us
              </h3>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We don't just deliver water; we deliver peace of mind. With decades of experience, we understand the critical nature of uninterrupted water supply.
              </p>
              <img 
                src={`${import.meta.env.BASE_URL}images/ai-delivery.png`} 
                alt="Professional Driver" 
                className="rounded-2xl shadow-xl border border-white/10 hidden lg:block max-w-xs"
              />
            </Reveal>

            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: ShieldCheck, title: "27 Years Trusted", desc: "Serving Nashik flawlessly since 1997 with a spotless reputation." },
                { icon: Droplet, title: "Pure Quality Water", desc: "Sourced from the best locations, ensuring clean and safe water." },
                { icon: Zap, title: "Fast Delivery", desc: "Extensive fleet allows us to dispatch a tanker immediately upon request." },
                { icon: Clock, title: "24/7 Available", desc: "Water emergencies don't wait for business hours, and neither do we." }
              ].map((feature, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors">
                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg shadow-primary/30">
                      <feature.icon size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                    <p className="text-gray-400">{feature.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS STRIP */}
      <section className="py-20 bg-light-bg">
        <div className="container mx-auto px-4">
          <Reveal>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-8 h-8 text-gold fill-gold" />)}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                Loved by Our Customers
              </h3>
              <a href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7" target="_blank" rel="noreferrer" className="text-primary font-bold hover:underline">
                Read all 184 reviews on Google Maps →
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "Excellent Experience and Very Prompt response Quality and Quantity Very Well 💯🎉", author: "Prashant T." },
              { text: "Fresh Water Supply Best Service Good Communication and on time delivery.", author: "Rahul M." },
              { text: "Excellent work Very Fast Service. Needed water urgently at midnight and they delivered.", author: "Sneha P." }
            ].map((review, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
                  <div className="text-gold flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold" />)}
                  </div>
                  <p className="text-gray-700 italic mb-6">"{review.text}"</p>
                  <p className="font-bold text-navy">- {review.author}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent"></div>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/noise-pattern-with-subtle-cross-lines.png')]"></div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-marathi font-bold text-white mb-6 drop-shadow-md">
              पाण्याची गरज आहे? आत्ताच कॉल करा!
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-serif max-w-2xl mx-auto">
              Emergency or scheduled — we're always ready with our fleet of modern tankers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="tel:08552888123" 
                className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-primary font-bold text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
              >
                <Phone className="w-6 h-6" />
                085528 88123
              </a>
              <a 
                href="https://wa.me/918552888123" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-full bg-[#25D366] text-white font-bold text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:bg-[#20B858] transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
