import React, { useState } from 'react';
import { Reveal } from '@/components/Reveal';
import { Phone, MessageCircle, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    requirement: '5000L',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`धन्यवाद ${formData.name}! (Thank you!)\nYour request for ${formData.requirement} of water at ${formData.area} has been received. We will call you at ${formData.phone} shortly.`);
    setFormData({ name: '', phone: '', area: '', requirement: '5000L', message: '' });
  };

  return (
    <div className="w-full bg-light-bg min-h-screen pb-20">
      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy text-white text-center relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"></div>
        <Reveal>
          <h1 className="text-5xl md:text-6xl font-marathi font-bold mb-4">संपर्क करा</h1>
          <h2 className="text-2xl font-serif text-gray-300">Contact Us — We're Available 24/7</h2>
        </Reveal>
      </section>

      <div className="container mx-auto px-4 -mt-10 relative z-10">
        
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Reveal delay={0.1}>
            <a href="tel:08552888123" className="block bg-white p-8 rounded-3xl shadow-lg border-b-4 border-primary hover:-translate-y-2 transition-transform text-center h-full">
              <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-2">085528 88123</h3>
              <p className="text-gray-500 font-marathi">24 तास उपलब्ध | Available 24 Hours</p>
            </a>
          </Reveal>

          <Reveal delay={0.2}>
            <a href="https://wa.me/918552888123" target="_blank" rel="noreferrer" className="block bg-white p-8 rounded-3xl shadow-lg border-b-4 border-[#25D366] hover:-translate-y-2 transition-transform text-center h-full">
              <div className="w-16 h-16 mx-auto bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center mb-6">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-navy mb-2">WhatsApp</h3>
              <p className="text-gray-500 font-marathi">संदेश पाठवा | Send a message</p>
            </a>
          </Reveal>

          <Reveal delay={0.3}>
            <a href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7" target="_blank" rel="noreferrer" className="block bg-white p-8 rounded-3xl shadow-lg border-b-4 border-accent hover:-translate-y-2 transition-transform text-center h-full">
              <div className="w-16 h-16 mx-auto bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-2">Office Location</h3>
              <p className="text-gray-500 text-sm">Satpur MIDC Rd, behind ABB Company, Someshwar Colony, Nashik 422007</p>
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <Reveal className="bg-white p-8 md:p-12 rounded-3xl shadow-xl">
            <h3 className="text-3xl font-serif font-bold text-navy mb-8">Send a Request</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-navy mb-2 font-marathi">आपले नाव (Full Name) *</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2 font-marathi">फोन नंबर (Phone Number) *</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="Enter 10-digit number"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2 font-marathi">नाशिकमधील भाग (Area in Nashik)</label>
                <input 
                  type="text" 
                  value={formData.area}
                  onChange={e => setFormData({...formData, area: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="E.g. Satpur, College Road, Cidco"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2 font-marathi">पाण्याची गरज किती? (Requirement)</label>
                <select 
                  value={formData.requirement}
                  onChange={e => setFormData({...formData, requirement: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                >
                  <option value="5000L">5,000 Litres (1 Tanker)</option>
                  <option value="10000L">10,000 Litres</option>
                  <option value="15000L">15,000 Litres</option>
                  <option value="20000L">20,000 Litres</option>
                  <option value="Custom">Other / Custom Bulk Order</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2 font-marathi">संदेश (Message)</label>
                <textarea 
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  rows={4}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="Any specific instructions or landmarks..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-gradient-to-r from-accent to-primary text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                📩 विनंती पाठवा | Send Request
              </button>
            </form>
          </Reveal>

          {/* Right Column (Hours & Maps) */}
          <div className="space-y-8">
            <Reveal delay={0.2} className="bg-navy text-white p-8 rounded-3xl shadow-xl">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/20">
                <Clock className="w-10 h-10 text-accent" />
                <div>
                  <h3 className="text-2xl font-bold">Business Hours</h3>
                  <p className="text-gray-300">Open 24 Hours</p>
                </div>
              </div>
              <p className="text-lg font-marathi text-gray-200 leading-relaxed">
                आम्ही कधीही उपलब्ध आहोत — Emergency असल्यास लगेच कॉल करा. (We are available anytime. Call immediately in case of an emergency.)
              </p>
            </Reveal>

            <Reveal delay={0.3} className="bg-white p-2 rounded-3xl shadow-xl border border-gray-200">
              {/* Fake Map Embed visual for performance and beauty, links out to real map */}
              <div className="w-full h-64 bg-gray-200 rounded-2xl relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                  alt="Nashik Map View" 
                  className="w-full h-full object-cover opacity-60 mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-navy/20"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl mb-4 text-primary">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-navy bg-white/90 px-4 py-1 rounded-lg backdrop-blur-sm shadow-sm mb-4">
                    Satpur MIDC Rd, Nashik
                  </h4>
                  <a 
                    href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-primary text-white font-bold rounded-full shadow-lg hover:bg-primary-dark transition-colors"
                  >
                    📍 Google Maps वर पहा →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </div>
  );
}
