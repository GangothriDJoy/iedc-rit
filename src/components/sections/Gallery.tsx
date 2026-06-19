"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { galleryData, GalleryItem } from "@/data/gallery";
import { cn } from "@/lib/utils";

const categories = ["All", "Hackathons", "Workshops", "Summits", "Campus Life"] as const;

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = selectedCategory === "All"
    ? galleryData
    : galleryData.filter((img) => img.category === selectedCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredImages]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      <div className="absolute bottom-1/3 right-1/4 h-[400px] w-[400px] rounded-full glow-blob bg-brand-cyan/5" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-3">MEMORIES & LIFE</h2>
          <h3 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">
            IEDC <span className="text-gradient">Moments</span> Captured
          </h3>
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium">
            Take a look at the energy, focus, teamwork, and celebrations of our builders in workshops, summits, and overnight hackathons.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-start md:justify-center items-center overflow-x-auto pb-4 mb-12 gap-2 no-scrollbar">
          <div className="flex bg-white/5 border border-white/5 p-1.5 rounded-full backdrop-blur-md shrink-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={cn(
                    "px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer select-none",
                    isActive
                      ? "bg-gradient-to-r from-brand-cyan to-brand-blue text-white shadow-md"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry Image Column Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setLightboxIndex(index)}
              className="relative overflow-hidden rounded-3xl border border-white/5 bg-brand-card/40 cursor-pointer group break-inside-avoid aspect-video sm:aspect-auto"
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />

              {/* Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-cyan mb-1">
                  {image.category}
                </span>
                <h4 className="text-white font-bold text-base tracking-wide mb-1">{image.alt}</h4>
                <p className="text-zinc-300 text-xs leading-relaxed font-medium truncate">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-brand-dark/95 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none"
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            {/* Left Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Image & Caption Container */}
            <motion.div 
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl w-full flex flex-col items-center gap-4"
            >
              <div className="relative max-h-[70vh] w-full flex items-center justify-center">
                <img
                  src={filteredImages[lightboxIndex].src}
                  alt={filteredImages[lightboxIndex].alt}
                  className="max-h-[70vh] max-w-full rounded-2xl object-contain border border-white/5 shadow-2xl"
                />
              </div>
              {/* Caption Info */}
              <div className="text-center max-w-lg mt-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-cyan mb-1 block">
                  {filteredImages[lightboxIndex].category}
                </span>
                <h3 className="text-white font-bold text-lg tracking-wide mb-2">
                  {filteredImages[lightboxIndex].alt}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                  {filteredImages[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>

            {/* Right Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Index Counter */}
            <div className="absolute bottom-6 text-zinc-500 text-xs font-semibold">
              {lightboxIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
export default Gallery;
