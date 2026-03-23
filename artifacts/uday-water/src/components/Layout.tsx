import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MapPin, MessageCircle } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? "glass-nav py-2" : "bg-white py-4"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center">
            {/* Left: Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-primary text-xl md:text-2xl font-bold font-marathi tracking-tight group-hover:text-primary-dark transition-colors">
                उदय वॉटर सप्लायर
              </span>
            </Link>

            {/* Center: ॥ श्री ॥ */}
            <div className="hidden md:flex justify-center">
              <span className="text-primary font-marathi font-bold text-2xl tracking-widest select-none">
                ॥ श्री ॥
              </span>
            </div>

            {/* Mobile: empty center */}
            <div className="md:hidden"></div>

            {/* Right: Nav links + Call Now */}
            <div className="flex items-center justify-end gap-6">
              <nav className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-primary ${
                      location === link.path ? "text-primary" : "text-navy"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <a
                href="tel:08552888123"
                className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-accent to-primary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-navy"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-96 border-b" : "max-h-0"
          }`}
        >
          <div className="flex flex-col px-4 py-6 gap-4">
            {navLinks.map((link) => (
               <Link
               key={link.name}
               href={link.path}
               className={`text-lg font-semibold uppercase tracking-wider p-2 border-b border-gray-100 ${
                 location === link.path ? "text-primary" : "text-navy"
               }`}
             >
               {link.name}
             </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-[80px]">{children}</main>

      {/* Footer */}
      <footer className="bg-navy text-white pt-16 pb-24 md:pb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-3xl font-marathi text-white mb-4">उदय वॉटर सप्लायर</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Nashik's Most Trusted Water Supply Since 1997. Serving residential, industrial, and commercial customers with pure quality water 24/7.
              </p>
              <div className="flex items-center gap-2 text-gold font-bold bg-white/10 w-fit px-4 py-2 rounded-full">
                <span>⭐ 5.0 Google Rating</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-serif font-bold mb-6 border-b border-white/20 pb-2 inline-block">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.path} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Areas */}
            <div>
              <h4 className="text-xl font-serif font-bold mb-6 border-b border-white/20 pb-2 inline-block">Service Areas in Nashik</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Satpur • Ambad • Nashik Road • Cidco • Gangapur Road • Trimbakeshwar
              </p>
              
              <div className="space-y-4">
                <a href="tel:08552888123" className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>085528 88123<br/><span className="text-xs text-gray-500">Available 24 Hours</span></span>
                </a>
                <a href="https://maps.app.goo.gl/jKBE3rYpdriAzV3h7" target="_blank" rel="noreferrer" className="flex items-start gap-3 text-gray-300 hover:text-white transition-colors">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm">Satpur MIDC Rd, behind ABB Company, Someshwar Colony, Nashik 422007</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© 2024 उदय वॉटर सप्लायर | Nashik, Maharashtra</p>
            <p>Built with ❤️ for Nashik</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/918552888123"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 md:bottom-8 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 animate-pulse-slow group"
        aria-label="WhatsApp Us"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-navy text-white text-xs font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp वर संपर्क करा
        </span>
      </a>

      {/* Mobile Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50">
        <a
          href="tel:08552888123"
          className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-accent to-primary text-white font-bold py-4 shadow-[0_-4px_10px_rgba(0,0,0,0.1)] active:bg-primary-dark"
        >
          <Phone className="w-5 h-5" />
          Call Now: 085528 88123
        </a>
      </div>
    </div>
  );
}
