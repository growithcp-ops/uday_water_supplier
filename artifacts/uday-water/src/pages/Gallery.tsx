import React, { useState, useEffect } from 'react';
import { Reveal } from '@/components/Reveal';
import { X } from 'lucide-react';

interface GalleryImage {
  src: string;
  caption: string;
}

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<string>('');

  const openLightbox = (src: string) => {
    setCurrentImage(src);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const images: GalleryImage[] = [
    { src: `${import.meta.env.BASE_URL}images/uday.jpg`, caption: "उदय वॉटर सप्लायर — आमची टीम | Our Team & Tanker" },
    { src: `${import.meta.env.BASE_URL}images/udaytanker.webp`, caption: "Uday Water Supplier — नाशिकच्या रस्त्यावर | On Nashik Roads" },
    { src: `${import.meta.env.BASE_URL}images/udaytanker2.webp`, caption: "Uday Water Supplier — आमचा ताफा | Our Fleet Ready for Delivery" },
    { src: `${import.meta.env.BASE_URL}images/udaybanner.webp`, caption: "Uday Water Supplier — आमचं ऑफिस | Our Office Nashik" },
    { src: `${import.meta.env.BASE_URL}images/gallery-1.png`, caption: "Uday Water Supplier — Residential Delivery Nashik" },
    { src: `${import.meta.env.BASE_URL}images/gallery-2.png`, caption: "Uday Water Supplier — Colony Water Delivery" },
    { src: `${import.meta.env.BASE_URL}images/gallery-3.png`, caption: "Uday Water Supplier — On Nashik Roads" },
    { src: `${import.meta.env.BASE_URL}images/gallery-4.png`, caption: "Uday Water Supplier — MIDC Industrial Supply Nashik" },
    { src: `${import.meta.env.BASE_URL}images/gallery-5.png`, caption: "Uday Water Supplier — आमचा संपूर्ण ताफा | Full Fleet" },
    { src: `${import.meta.env.BASE_URL}images/gallery-6.png`, caption: "Uday Water Supplier — आमचे चालक | Our Drivers" },
    { src: `${import.meta.env.BASE_URL}images/gallery-7.png`, caption: "Uday Water Supplier — Construction Site Water Supply" },
    { src: `${import.meta.env.BASE_URL}images/gallery-8.png`, caption: "Uday Water Supplier — Tank Filling Process" },
    { src: `${import.meta.env.BASE_URL}images/gallery-9.png`, caption: "Uday Water Supplier — Hotel & Commercial Delivery" },
    { src: `${import.meta.env.BASE_URL}images/gallery-10.png`, caption: "Uday Water Supplier — रात्रीची सेवा | Night Emergency Delivery 24/7" },
  ];

  return (
    <div className="w-full min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src={`${import.meta.env.BASE_URL}images/uday.jpg`} 
            alt="Uday Water Supplier Fleet Gallery" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-navy/80"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center hero-text">
          <Reveal>
            <h1 className="text-5xl md:text-6xl font-marathi font-bold mb-4 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">आमचे टँकर</h1>
            <h2 className="text-2xl md:text-3xl font-serif text-yellow-200 drop-shadow-md">Our Fleet & Gallery | उदय वॉटर सप्लायर</h2>
          </Reveal>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 bg-light-bg">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, idx) => (
              <Reveal key={idx} delay={Math.min(idx * 0.04, 0.4)}>
                <div 
                  className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer bg-white"
                  style={{ aspectRatio: '4/3' }}
                  onClick={() => openLightbox(img.src)}
                >
                  <img 
                    src={img.src} 
                    alt={img.caption} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 w-full p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white font-semibold text-sm leading-snug">{img.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-8">
            अधिक माहितीसाठी संपर्क करा | Want to Book a Delivery?
          </h2>
          <a 
            href="tel:08552888123" 
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-white font-bold text-xl shadow-xl hover:shadow-2xl hover:bg-primary-dark hover:-translate-y-1 transition-all"
          >
            📞 Call: 085528 88123
          </a>
        </Reveal>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X className="w-10 h-10" />
          </button>
          <img 
            src={currentImage} 
            alt="Gallery Fullscreen" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()} // Prevent click from closing when clicking image
          />
        </div>
      )}
    </div>
  );
}
